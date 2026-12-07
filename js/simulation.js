/**
 * Quantum Dot Solar Cell (QDSSC) Physics & Simulation Engine
 * Characterization of Quantum Dot Solar Cell
 * 
 * Implements single-diode equivalent circuit model with temperature and irradiance scaling,
 * maximum power point tracking (MPPT), load line intersection, and theoretical metrics.
 */

class SolarCellSimulation {
    constructor() {
        // Physical Constants
        this.q = 1.60217663e-19;       // Elementary charge (Coulombs)
        this.kB = 1.380649e-23;        // Boltzmann constant (J/K)
        
        // Solar Cell Architecture Constants (Illustrative Colloidal PbS/CdSe QD Solar Cell)
        this.cellArea = 1.0;           // Active area in cm² (1.0 cm² = 1e-4 m²)
        this.Isc0 = 24.5;              // Short-circuit current at STC (mA)
        this.Voc0 = 0.76;              // Open-circuit voltage at STC (V)
        this.G0 = 1000.0;              // Standard irradiance (W/m², 1 Sun)
        this.T0 = 298.15;              // Standard temperature (25 °C in Kelvin)
        this.diodeIdeality = 1.45;     // Ideality factor n
        this.Rs = 0.85;                // Series resistance (Ohms)
        this.Rsh = 2400.0;             // Shunt resistance (Ohms)
        this.alphaI = 0.00045;         // Current temperature coefficient (1/K)
        this.betaV = -0.0022;          // Voltage temperature coefficient (V/K)
        this.bandgap = 1.35;           // Tunable QD optical bandgap (eV)
        
        // Dynamic Experiment State
        this.isActive = false;         // Illumination active status
        this.irradiance = 1000.0;      // Incident light intensity G (W/m²)
        this.temperatureC = 25.0;      // Temperature in °C
        this.loadResistance = 25.0;    // External load resistance R_L (Ohms)
        
        // Computed Live State
        this.state = {
            irradiance: 0,
            temperatureC: 25,
            temperatureK: 298.15,
            Voc: 0,
            Isc: 0,
            Vop: 0,
            Iop: 0,
            Pop: 0,
            Vmpp: 0,
            Impp: 0,
            Pmpp: 0,
            FF: 0,
            efficiency: 0,
            opticalPowerIn: 0,
            idealLoad: 25.0
        };
        
        // History of recorded observations
        this.observationHistory = [];
        
        this.recalculate();
    }
    
    setIllumination(active) {
        this.isActive = active;
        this.recalculate();
    }
    
    setIrradiance(G) {
        this.irradiance = Math.max(50, Math.min(1500, parseFloat(G)));
        this.recalculate();
    }
    
    setTemperature(tempC) {
        this.temperatureC = Math.max(10, Math.min(85, parseFloat(tempC)));
        this.recalculate();
    }
    
    setLoadResistance(R) {
        this.loadResistance = Math.max(0.5, Math.min(150, parseFloat(R)));
        this.recalculate();
    }
    
    reset() {
        this.isActive = false;
        this.irradiance = 1000.0;
        this.temperatureC = 25.0;
        this.loadResistance = 25.0;
        this.recalculate();
    }
    
    /**
     * Solves the single-diode equation for current I given voltage V
     * I = Iph - I0 * (exp((V + I*Rs) / (n*Vt)) - 1) - (V + I*Rs)/Rsh
     */
    solveCurrent(V, Iph, I0, nVt) {
        if (V >= this.state.Voc && this.state.Voc > 0) return 0;
        // Newton-Raphson iteration for implicit I
        let I = Iph * (1 - V / Math.max(0.01, this.state.Voc));
        if (I < 0) I = 0;
        
        for (let iter = 0; iter < 12; iter++) {
            const expArg = Math.min(60, Math.max(-20, (V + (I / 1000) * this.Rs) / nVt));
            const expVal = Math.exp(expArg);
            const f = (Iph - I) - I0 * (expVal - 1) - (V + (I / 1000) * this.Rs) * 1000 / this.Rsh;
            const df = -1 - I0 * (this.Rs / 1000 / nVt) * expVal - (this.Rs / this.Rsh);
            
            const delta = f / df;
            I -= delta;
            if (Math.abs(delta) < 1e-5) break;
        }
        return Math.max(0, I);
    }
    
    recalculate() {
        const TK = this.temperatureC + 273.15;
        this.state.temperatureC = this.temperatureC;
        this.state.temperatureK = TK;
        
        if (!this.isActive) {
            // Dormant state before sun is activated
            this.state.irradiance = 0;
            this.state.opticalPowerIn = 0;
            this.state.Voc = 0;
            this.state.Isc = 0;
            this.state.Vop = 0;
            this.state.Iop = 0;
            this.state.Pop = 0;
            this.state.Vmpp = 0;
            this.state.Impp = 0;
            this.state.Pmpp = 0;
            this.state.FF = 0;
            this.state.efficiency = 0;
            this.state.idealLoad = 25.0;
            return this.state;
        }
        
        this.state.irradiance = this.irradiance;
        // Optical input power Pin in mW (1 cm² area = 1e-4 m²)
        // Pin = G (W/m²) * 1e-4 m² * 1000 mW/W = G * 0.1 mW
        const Pin_mW = this.irradiance * 0.1;
        this.state.opticalPowerIn = Pin_mW;
        
        // Thermal voltage Vt = kB * T / q
        const Vt = (this.kB * TK) / this.q;
        const nVt = this.diodeIdeality * Vt;
        
        // Photogenerated short-circuit current Isc with temperature & irradiance scaling
        const irradianceRatio = this.irradiance / this.G0;
        const deltaT = TK - this.T0;
        const Isc = this.Isc0 * irradianceRatio * (1 + this.alphaI * deltaT);
        this.state.Isc = Math.max(0.1, Isc);
        
        // Open-circuit voltage Voc with thermal logarithmic & linear coefficient
        const Voc = Math.max(0.1, this.Voc0 + nVt * Math.log(Math.max(0.001, irradianceRatio)) + this.betaV * deltaT);
        this.state.Voc = Voc;
        
        // Diode reverse saturation current I0(T)
        const I0 = (this.state.Isc) / Math.max(1, (Math.exp(Math.min(50, Voc / nVt)) - 1));
        
        // Scan voltage points to determine I-V curve, MPP, and Fill Factor
        const steps = 120;
        let maxP = 0;
        let Vmpp = 0;
        let Impp = 0;
        
        for (let i = 0; i <= steps; i++) {
            const v = (i / steps) * Voc;
            const cur = this.solveCurrent(v, this.state.Isc, I0, nVt);
            const p = v * cur; // mW
            if (p > maxP) {
                maxP = p;
                Vmpp = v;
                Impp = cur;
            }
        }
        
        this.state.Vmpp = Vmpp;
        this.state.Impp = Impp;
        this.state.Pmpp = maxP;
        this.state.idealLoad = Impp > 0 ? (Vmpp / (Impp / 1000)) : 25.0;
        
        // Fill Factor FF = Pmax / (Voc * Isc)
        const theoreticalMax = (this.state.Voc * this.state.Isc);
        this.state.FF = theoreticalMax > 0 ? Math.min(0.88, Math.max(0.4, maxP / theoreticalMax)) : 0;
        
        // Conversion Efficiency eta = Pmax / Pin * 100%
        this.state.efficiency = Pin_mW > 0 ? (maxP / Pin_mW) * 100 : 0;
        
        // Find operating point for connected load RL (Vop = Iop * RL)
        // Binary search for V such that solveCurrent(V) = V / (RL / 1000)
        let vLow = 0;
        let vHigh = Voc;
        let vMid = 0;
        const RL = this.loadResistance; // Ohms
        
        for (let iter = 0; iter < 24; iter++) {
            vMid = (vLow + vHigh) / 2;
            const cellCurrent = this.solveCurrent(vMid, this.state.Isc, I0, nVt); // mA
            const loadCurrent = (vMid / RL) * 1000; // mA
            
            if (cellCurrent > loadCurrent) {
                vLow = vMid;
            } else {
                vHigh = vMid;
            }
        }
        
        this.state.Vop = vMid;
        this.state.Iop = this.solveCurrent(vMid, this.state.Isc, I0, nVt);
        this.state.Pop = this.state.Vop * this.state.Iop; // mW
        
        return this.state;
    }
    
    /**
     * Generates data points for I-V and P-V curves
     */
    getIVCurveData(numPoints = 80) {
        if (!this.isActive) {
            return {
                voltages: [0, 0.8],
                currents: [0, 0],
                powers: [0, 0],
                loadLine: [{ x: 0, y: 0 }, { x: 0.8, y: 0 }],
                operatingPoint: { x: 0, y: 0, p: 0 },
                mppPoint: { x: 0, y: 0, p: 0 }
            };
        }
        
        const TK = this.temperatureC + 273.15;
        const Vt = (this.kB * TK) / this.q;
        const nVt = this.diodeIdeality * Vt;
        const I0 = this.state.Isc / Math.max(1, (Math.exp(Math.min(50, this.state.Voc / nVt)) - 1));
        
        const voltages = [];
        const currents = [];
        const powers = [];
        const maxV = this.state.Voc * 1.04;
        
        for (let i = 0; i <= numPoints; i++) {
            const v = (i / numPoints) * maxV;
            let c = 0;
            if (v <= this.state.Voc) {
                c = this.solveCurrent(v, this.state.Isc, I0, nVt);
            }
            voltages.push(parseFloat(v.toFixed(3)));
            currents.push(parseFloat(c.toFixed(2)));
            powers.push(parseFloat((v * c).toFixed(2)));
        }
        
        // Load line points: I_load = (V / RL) * 1000
        const loadLine = [
            { x: 0, y: 0 },
            { 
                x: parseFloat(this.state.Voc.toFixed(3)), 
                y: parseFloat(((this.state.Voc / this.loadResistance) * 1000).toFixed(2)) 
            }
        ];
        
        return {
            voltages,
            currents,
            powers,
            loadLine,
            operatingPoint: {
                x: parseFloat(this.state.Vop.toFixed(3)),
                y: parseFloat(this.state.Iop.toFixed(2)),
                p: parseFloat(this.state.Pop.toFixed(2))
            },
            mppPoint: {
                x: parseFloat(this.state.Vmpp.toFixed(3)),
                y: parseFloat(this.state.Impp.toFixed(2)),
                p: parseFloat(this.state.Pmpp.toFixed(2))
            }
        };
    }
    
    /**
     * Generates data points for Light Intensity vs Output Power curve
     */
    getIntensityCurveData() {
        const intensities = [100, 250, 500, 750, 1000, 1250, 1500];
        const powers = [];
        const currents = [];
        
        const savedG = this.irradiance;
        const savedActive = this.isActive;
        this.isActive = true;
        
        for (const G of intensities) {
            this.irradiance = G;
            this.recalculate();
            powers.push(parseFloat(this.state.Pmpp.toFixed(2)));
            currents.push(parseFloat(this.state.Isc.toFixed(2)));
        }
        
        this.irradiance = savedG;
        this.isActive = savedActive;
        this.recalculate();
        
        return {
            intensities,
            powers,
            currents,
            currentG: this.isActive ? this.irradiance : 0,
            currentP: this.isActive ? this.state.Pmpp : 0
        };
    }
    
    /**
     * Generates data points for Temperature vs Performance curve
     */
    getTemperatureCurveData() {
        const temps = [15, 25, 35, 45, 55, 65, 75];
        const powers = [];
        const vocs = [];
        const efficiencies = [];
        
        const savedT = this.temperatureC;
        const savedActive = this.isActive;
        this.isActive = true;
        
        for (const t of temps) {
            this.temperatureC = t;
            this.recalculate();
            powers.push(parseFloat(this.state.Pmpp.toFixed(2)));
            vocs.push(parseFloat(this.state.Voc.toFixed(3)));
            efficiencies.push(parseFloat(this.state.efficiency.toFixed(2)));
        }
        
        this.temperatureC = savedT;
        this.isActive = savedActive;
        this.recalculate();
        
        return {
            temps,
            powers,
            vocs,
            efficiencies,
            currentT: this.temperatureC,
            currentVoc: this.isActive ? this.state.Voc : 0,
            currentP: this.isActive ? this.state.Pmpp : 0
        };
    }
    
    /**
     * Logs the current active reading into the observation table
     */
    recordObservation() {
        if (!this.isActive) return null;
        
        const reading = {
            id: this.observationHistory.length + 1,
            timestamp: new Date().toLocaleTimeString(),
            irradiance: Math.round(this.state.irradiance),
            temperature: Math.round(this.state.temperatureC),
            loadResistance: this.loadResistance.toFixed(1),
            Voc: this.state.Voc.toFixed(3),
            Isc: this.state.Isc.toFixed(2),
            Vop: this.state.Vop.toFixed(3),
            Iop: this.state.Iop.toFixed(2),
            Pop: this.state.Pop.toFixed(2),
            Pmpp: this.state.Pmpp.toFixed(2),
            FF: this.state.FF.toFixed(3),
            efficiency: this.state.efficiency.toFixed(2)
        };
        
        this.observationHistory.push(reading);
        return reading;
    }
    
    clearObservations() {
        this.observationHistory = [];
    }
    
    exportObservationsCSV() {
        if (this.observationHistory.length === 0) return null;
        
        const headers = ["Reading #", "Time", "Irradiance (W/m2)", "Temperature (C)", "Load Resistance (Ohm)", "Voc (V)", "Isc (mA)", "Voltage V (V)", "Current I (mA)", "Power P (mW)", "MPP Pmax (mW)", "Fill Factor FF", "Efficiency eta (%)"];
        const rows = this.observationHistory.map(r => [
            r.id,
            `"${r.timestamp}"`,
            r.irradiance,
            r.temperature,
            r.loadResistance,
            r.Voc,
            r.Isc,
            r.Vop,
            r.Iop,
            r.Pop,
            r.Pmpp,
            r.FF,
            r.efficiency
        ]);
        
        const csvContent = [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
        return csvContent;
    }
}

// Export for usage in browser or module
if (typeof window !== "undefined") {
    window.SolarCellSimulation = SolarCellSimulation;
}
