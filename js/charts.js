/**
 * Quantum Dot Solar Cell — Scientific Characterization Dashboard
 * Chart.js Integration for I-V, P-V, Irradiance vs Power, and Temperature vs Performance
 */

class SolarCellCharts {
    constructor(simulation) {
        this.simulation = simulation;
        this.charts = {
            iv: null,
            pv: null,
            intensity: null,
            temperature: null
        };
        
        // Theme color palette (Laboratory / Scientific Dark Theme)
        this.colors = {
            primary: '#38bdf8',       // Light Blue (I-V curve)
            accent: '#f59e0b',        // Amber (P-V curve)
            success: '#10b981',       // Green (Intensity)
            danger: '#ef4444',        // Red (Temperature)
            purple: '#a855f7',        // Purple (Load line)
            grid: 'rgba(255, 255, 255, 0.08)',
            text: '#94a3b8',
            highlight: '#ffffff'
        };
        
        this.init();
    }
    
    init() {
        if (typeof Chart === 'undefined') {
            console.warn("Chart.js not loaded yet. Retrying in 200ms...");
            setTimeout(() => this.init(), 200);
            return;
        }
        
        // Chart.js global defaults for sleek scientific styling
        Chart.defaults.color = this.colors.text;
        Chart.defaults.borderColor = this.colors.grid;
        Chart.defaults.font.family = "'Inter', system-ui, -apple-system, sans-serif";
        Chart.defaults.font.size = 11;
        
        this.initIVChart();
        this.initPVChart();
        this.initIntensityChart();
        this.initTemperatureChart();
        
        this.update();
    }
    
    initIVChart() {
        const ctx = document.getElementById('chart-iv');
        if (!ctx) return;
        
        this.charts.iv = new Chart(ctx, {
            type: 'line',
            data: {
                labels: [],
                datasets: [
                    {
                        label: 'I–V Characteristic Curve',
                        data: [],
                        borderColor: this.colors.primary,
                        backgroundColor: 'rgba(56, 189, 248, 0.12)',
                        borderWidth: 2.5,
                        fill: true,
                        tension: 0.1,
                        pointRadius: 0
                    },
                    {
                        label: 'Load Line (I = V / RL)',
                        data: [],
                        borderColor: this.colors.purple,
                        borderWidth: 1.5,
                        borderDash: [5, 5],
                        fill: false,
                        pointRadius: 0
                    },
                    {
                        label: 'Operating Point',
                        data: [],
                        backgroundColor: '#ffffff',
                        borderColor: this.colors.primary,
                        borderWidth: 3,
                        pointRadius: 6,
                        pointHoverRadius: 8,
                        showLine: false
                    },
                    {
                        label: 'Maximum Power Point (MPP)',
                        data: [],
                        backgroundColor: this.colors.accent,
                        borderColor: '#ffffff',
                        borderWidth: 2,
                        pointRadius: 6,
                        pointHoverRadius: 8,
                        pointStyle: 'rectRot',
                        showLine: false
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    mode: 'nearest',
                    intersect: false
                },
                plugins: {
                    legend: {
                        position: 'top',
                        labels: { boxWidth: 12, boxHeight: 12, padding: 8 }
                    },
                    tooltip: {
                        callbacks: {
                            label: (context) => {
                                const pt = context.raw;
                                if (typeof pt === 'object' && pt !== null) {
                                    return `${context.dataset.label}: V = ${pt.x} V, I = ${pt.y} mA`;
                                }
                                return `${context.dataset.label}: ${context.parsed.y} mA`;
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        type: 'linear',
                        title: { display: true, text: 'Voltage V (Volts)', color: '#cbd5e1' },
                        min: 0,
                        max: 0.85
                    },
                    y: {
                        title: { display: true, text: 'Current I (mA)', color: '#cbd5e1' },
                        min: 0,
                        suggestedMax: 30
                    }
                }
            }
        });
    }
    
    initPVChart() {
        const ctx = document.getElementById('chart-pv');
        if (!ctx) return;
        
        this.charts.pv = new Chart(ctx, {
            type: 'line',
            data: {
                labels: [],
                datasets: [
                    {
                        label: 'P–V Power Curve (P = V × I)',
                        data: [],
                        borderColor: this.colors.accent,
                        backgroundColor: 'rgba(245, 158, 11, 0.15)',
                        borderWidth: 2.5,
                        fill: true,
                        tension: 0.2,
                        pointRadius: 0
                    },
                    {
                        label: 'Operating Power',
                        data: [],
                        backgroundColor: '#ffffff',
                        borderColor: this.colors.accent,
                        borderWidth: 3,
                        pointRadius: 6,
                        showLine: false
                    },
                    {
                        label: 'Peak MPP (Pmax)',
                        data: [],
                        backgroundColor: this.colors.success,
                        borderColor: '#ffffff',
                        borderWidth: 2,
                        pointRadius: 6,
                        pointStyle: 'triangle',
                        showLine: false
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: { boxWidth: 12, boxHeight: 12, padding: 8 }
                    },
                    tooltip: {
                        callbacks: {
                            label: (context) => {
                                const pt = context.raw;
                                if (typeof pt === 'object' && pt !== null) {
                                    return `${context.dataset.label}: V = ${pt.x} V, P = ${pt.y} mW`;
                                }
                                return `${context.dataset.label}: ${context.parsed.y} mW`;
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        type: 'linear',
                        title: { display: true, text: 'Voltage V (Volts)', color: '#cbd5e1' },
                        min: 0,
                        max: 0.85
                    },
                    y: {
                        title: { display: true, text: 'Power P (mW)', color: '#cbd5e1' },
                        min: 0,
                        suggestedMax: 20
                    }
                }
            }
        });
    }
    
    initIntensityChart() {
        const ctx = document.getElementById('chart-intensity');
        if (!ctx) return;
        
        this.charts.intensity = new Chart(ctx, {
            type: 'line',
            data: {
                labels: [],
                datasets: [
                    {
                        label: 'Maximum Power Pmax (mW)',
                        data: [],
                        borderColor: this.colors.success,
                        backgroundColor: 'rgba(16, 185, 129, 0.15)',
                        borderWidth: 2.5,
                        fill: true,
                        tension: 0.2,
                        pointRadius: 4,
                        yAxisID: 'y'
                    },
                    {
                        label: 'Current Operating Irradiance',
                        data: [],
                        backgroundColor: '#ffffff',
                        borderColor: this.colors.success,
                        borderWidth: 3,
                        pointRadius: 7,
                        showLine: false,
                        yAxisID: 'y'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: { boxWidth: 12, boxHeight: 12, padding: 8 }
                    }
                },
                scales: {
                    x: {
                        type: 'linear',
                        title: { display: true, text: 'Incident Light Intensity G (W/m²)', color: '#cbd5e1' },
                        min: 0,
                        max: 1600
                    },
                    y: {
                        title: { display: true, text: 'Output Power Pmax (mW)', color: '#cbd5e1' },
                        min: 0,
                        suggestedMax: 25
                    }
                }
            }
        });
    }
    
    initTemperatureChart() {
        const ctx = document.getElementById('chart-temp');
        if (!ctx) return;
        
        this.charts.temperature = new Chart(ctx, {
            type: 'line',
            data: {
                labels: [],
                datasets: [
                    {
                        label: 'Open-Circuit Voltage Voc (V)',
                        data: [],
                        borderColor: this.colors.danger,
                        borderWidth: 2.5,
                        fill: false,
                        tension: 0.2,
                        pointRadius: 4,
                        yAxisID: 'y'
                    },
                    {
                        label: 'Max Power Pmax (mW)',
                        data: [],
                        borderColor: this.colors.accent,
                        borderWidth: 2,
                        borderDash: [4, 4],
                        fill: false,
                        tension: 0.2,
                        pointRadius: 4,
                        yAxisID: 'y1'
                    },
                    {
                        label: 'Current Temp Voc',
                        data: [],
                        backgroundColor: '#ffffff',
                        borderColor: this.colors.danger,
                        borderWidth: 3,
                        pointRadius: 7,
                        showLine: false,
                        yAxisID: 'y'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: { boxWidth: 12, boxHeight: 12, padding: 8 }
                    }
                },
                scales: {
                    x: {
                        type: 'linear',
                        title: { display: true, text: 'Cell Temperature T (°C)', color: '#cbd5e1' },
                        min: 10,
                        max: 80
                    },
                    y: {
                        type: 'linear',
                        display: true,
                        position: 'left',
                        title: { display: true, text: 'Voc (Volts)', color: '#ef4444' },
                        suggestedMin: 0.6,
                        suggestedMax: 0.85
                    },
                    y1: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        title: { display: true, text: 'Pmax (mW)', color: '#f59e0b' },
                        grid: { drawOnChartArea: false },
                        suggestedMin: 5,
                        suggestedMax: 20
                    }
                }
            }
        });
    }
    
    update() {
        if (!this.charts.iv || !this.charts.pv) return;
        
        const ivData = this.simulation.getIVCurveData();
        
        // 1. Update I-V Chart
        const ivPoints = ivData.voltages.map((v, i) => ({ x: v, y: ivData.currents[i] }));
        this.charts.iv.data.datasets[0].data = ivPoints;
        this.charts.iv.data.datasets[1].data = ivData.loadLine;
        this.charts.iv.data.datasets[2].data = this.simulation.isActive ? [{ x: ivData.operatingPoint.x, y: ivData.operatingPoint.y }] : [];
        this.charts.iv.data.datasets[3].data = this.simulation.isActive ? [{ x: ivData.mppPoint.x, y: ivData.mppPoint.y }] : [];
        
        this.charts.iv.options.scales.x.max = Math.max(0.85, (this.simulation.state.Voc * 1.15) || 0.85);
        this.charts.iv.options.scales.y.suggestedMax = Math.max(25, (this.simulation.state.Isc * 1.15) || 25);
        this.charts.iv.update('none');
        
        // 2. Update P-V Chart
        const pvPoints = ivData.voltages.map((v, i) => ({ x: v, y: ivData.powers[i] }));
        this.charts.pv.data.datasets[0].data = pvPoints;
        this.charts.pv.data.datasets[1].data = this.simulation.isActive ? [{ x: ivData.operatingPoint.x, y: ivData.operatingPoint.p }] : [];
        this.charts.pv.data.datasets[2].data = this.simulation.isActive ? [{ x: ivData.mppPoint.x, y: ivData.mppPoint.p }] : [];
        
        this.charts.pv.options.scales.x.max = Math.max(0.85, (this.simulation.state.Voc * 1.15) || 0.85);
        this.charts.pv.options.scales.y.suggestedMax = Math.max(18, (this.simulation.state.Pmpp * 1.2) || 18);
        this.charts.pv.update('none');
        
        // 3. Update Intensity vs Output Power Chart
        if (this.charts.intensity) {
            const intData = this.simulation.getIntensityCurveData();
            const intPoints = intData.intensities.map((g, i) => ({ x: g, y: intData.powers[i] }));
            this.charts.intensity.data.datasets[0].data = intPoints;
            this.charts.intensity.data.datasets[1].data = this.simulation.isActive ? [{ x: intData.currentG, y: intData.currentP }] : [];
            this.charts.intensity.update('none');
        }
        
        // 4. Update Temperature vs Performance Chart
        if (this.charts.temperature) {
            const tempData = this.simulation.getTemperatureCurveData();
            const vocPoints = tempData.temps.map((t, i) => ({ x: t, y: tempData.vocs[i] }));
            const pPoints = tempData.temps.map((t, i) => ({ x: t, y: tempData.powers[i] }));
            
            this.charts.temperature.data.datasets[0].data = vocPoints;
            this.charts.temperature.data.datasets[1].data = pPoints;
            this.charts.temperature.data.datasets[2].data = this.simulation.isActive ? [{ x: tempData.currentT, y: tempData.currentVoc }] : [];
            this.charts.temperature.update('none');
        }
    }
}

// Export for browser
if (typeof window !== "undefined") {
    window.SolarCellCharts = SolarCellCharts;
}
