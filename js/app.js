/**
 * Quantum Dot Solar Cell — Main Application Controller
 * Coordinates UI, 3D Scene, Physics Engine, Scientific Charts, Procedure Steps, and Telemetry
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Simulation Physics Engine
    const simulation = new SolarCellSimulation();
    
    // 2. Initialize Charts Dashboard
    const charts = new SolarCellCharts(simulation);
    
    // 3. Initialize 3D Scene
    const scene3d = new LabScene3D(
        'webgl-container',
        simulation,
        (layerDef) => displayLayerDetails(layerDef),
        () => toggleSunIllumination()
    );
    
    // UI Elements
    const elements = {
        // Status Badges
        statusPill: document.getElementById('status-pill'),
        statusText: document.getElementById('status-text'),
        sunInstruction: document.getElementById('sun-instruction'),
        
        // Control Sliders & Badges
        sliderIrradiance: document.getElementById('slider-irradiance'),
        valIrradiance: document.getElementById('val-irradiance'),
        sliderTemperature: document.getElementById('slider-temperature'),
        valTemperature: document.getElementById('val-temperature'),
        sliderLoad: document.getElementById('slider-load'),
        valLoad: document.getElementById('val-load'),
        
        // Buttons
        btnStartPause: document.getElementById('btn-start-pause'),
        btnReset: document.getElementById('btn-reset'),
        btnExplode: document.getElementById('btn-explode'),
        btnAutoMpp: document.getElementById('btn-auto-mpp'),
        btnRecordReading: document.getElementById('btn-record-reading'),
        btnClearTable: document.getElementById('btn-clear-table'),
        btnExportCsv: document.getElementById('btn-export-csv'),
        btnFullscreen: document.getElementById('btn-fullscreen'),
        btnVr: document.getElementById('btn-vr'),
        
        // Visual Toggles
        toggleRays: document.getElementById('toggle-rays'),
        toggleCarriers: document.getElementById('toggle-carriers'),
        toggleFlow: document.getElementById('toggle-flow'),
        toggleLabels: document.getElementById('toggle-labels'),
        
        // Telemetry Displays
        telemetry: {
            irradiance: document.getElementById('telem-irradiance'),
            voc: document.getElementById('telem-voc'),
            isc: document.getElementById('telem-isc'),
            vop: document.getElementById('telem-vop'),
            iop: document.getElementById('telem-iop'),
            pop: document.getElementById('telem-pop'),
            pmpp: document.getElementById('telem-pmpp'),
            ff: document.getElementById('telem-ff'),
            efficiency: document.getElementById('telem-efficiency'),
            temp: document.getElementById('telem-temp'),
            bulbStatus: document.getElementById('telem-bulb-status')
        },
        
        // Layer Inspector
        layerCard: {
            title: document.getElementById('layer-title'),
            badge: document.getElementById('layer-badge'),
            material: document.getElementById('layer-material'),
            thickness: document.getElementById('layer-thickness'),
            bandgap: document.getElementById('layer-bandgap'),
            role: document.getElementById('layer-role'),
            function: document.getElementById('layer-function')
        },
        
        // Procedure Step Elements
        stepCurrent: document.getElementById('step-current-num'),
        stepTitle: document.getElementById('step-title'),
        stepDesc: document.getElementById('step-desc'),
        stepProgressBar: document.getElementById('step-progress-bar'),
        btnPrevStep: document.getElementById('btn-prev-step'),
        btnNextStep: document.getElementById('btn-next-step'),
        
        // Table
        tableBody: document.getElementById('observation-table-body'),
        tableEmptyRow: document.getElementById('table-empty-row')
    };
    
    // Procedure Steps Definition
    const procedureSteps = [
        {
            num: 1,
            title: "Inspect Layered Structure",
            desc: "Examine the five distinct parallel layers of the Quantum Dot Solar Cell (ITO contact, ZnO electron transport layer, PbS/CdSe QD active layer, hole transport layer, and gold back contact). Notice that the Sun is currently dormant, and the bulb is off."
        },
        {
            num: 2,
            title: "Activate Sunlight Illumination",
            desc: "Touch or click the 3D Sun positioned above the solar cell, or press the 'Start Simulation' button. Watch the Sun ignite with warm solar radiance."
        },
        {
            num: 3,
            title: "Observe Incident Photons",
            desc: "Watch the animated sunlight photon rays stream from the Sun, strike the top transparent ITO contact, and penetrate down into the active quantum dot absorber layer."
        },
        {
            num: 4,
            title: "Exciton Photogeneration",
            desc: "Inside the quantum dot matrix, incoming photons excite electrons across the quantum-confined bandgap, producing electron-hole pairs (excitons)."
        },
        {
            num: 5,
            title: "Charge Separation & Transport",
            desc: "Notice how the blue electron particles migrate upward through the ZnO layer to the top ITO contact, while red hole particles migrate downward through the HTL to the bottom gold contact."
        },
        {
            num: 6,
            title: "External Circuit & Bulb Glow",
            desc: "Follow the two connecting wires: electrons flow through the external circuit, exciting the incandescent bulb filament and causing the bulb to illuminate with visible warm light."
        },
        {
            num: 7,
            title: "Tune Load Resistance for MPP",
            desc: "Use the Load Resistance slider or click 'Tune to MPP' to find the optimal load resistance where the product P = V × I reaches its maximum power point (MPP) and the bulb burns brightest."
        },
        {
            num: 8,
            title: "Analyze Irradiance & Temperature",
            desc: "Vary the Incident Light Intensity slider to observe how current scales proportionally, then raise the temperature to witness open-circuit voltage degradation caused by thermal bandgap effects."
        },
        {
            num: 9,
            title: "Inspect in Exploded View",
            desc: "Click 'Explode Layers' to separate the five layers vertically. Click on individual layers to inspect their chemical materials, optical bandgaps, and transport functions."
        },
        {
            num: 10,
            title: "Record Data & Export Report",
            desc: "Click 'Record Reading' across various conditions to log data into the Observation Table, inspect the I-V and P-V characteristic curves, and export your findings as CSV for your laboratory report."
        }
    ];
    
    let currentStepIndex = 0;
    
    // Procedure Navigation
    function updateProcedureStep(index) {
        currentStepIndex = Math.max(0, Math.min(procedureSteps.length - 1, index));
        const step = procedureSteps[currentStepIndex];
        
        elements.stepCurrent.textContent = step.num;
        elements.stepTitle.textContent = step.title;
        elements.stepDesc.textContent = step.desc;
        
        const pct = ((currentStepIndex + 1) / procedureSteps.length) * 100;
        elements.stepProgressBar.style.width = `${pct}%`;
        
        elements.btnPrevStep.disabled = (currentStepIndex === 0);
        elements.btnNextStep.disabled = (currentStepIndex === procedureSteps.length - 1);
    }
    
    elements.btnPrevStep.addEventListener('click', () => updateProcedureStep(currentStepIndex - 1));
    elements.btnNextStep.addEventListener('click', () => updateProcedureStep(currentStepIndex + 1));
    
    // Toggle Sun Illumination Action
    function toggleSunIllumination() {
        const nextState = !simulation.isActive;
        simulation.setIllumination(nextState);
        
        updateUI();
        
        if (nextState) {
            elements.sunInstruction.style.display = 'none';
            if (currentStepIndex < 2) updateProcedureStep(2);
        } else {
            elements.sunInstruction.style.display = 'block';
        }
    }
    
    // Start / Pause Button
    elements.btnStartPause.addEventListener('click', () => {
        toggleSunIllumination();
    });
    
    // Reset Experiment Button
    elements.btnReset.addEventListener('click', () => {
        simulation.reset();
        scene3d.setExploded(false);
        elements.btnExplode.innerHTML = '<i class="icon-expand"></i> Explode Layers';
        elements.sliderIrradiance.value = 1000;
        elements.sliderTemperature.value = 25;
        elements.sliderLoad.value = 25;
        elements.sunInstruction.style.display = 'block';
        updateProcedureStep(0);
        updateUI();
    });
    
    // Exploded View Button
    elements.btnExplode.addEventListener('click', () => {
        const nextExploded = !scene3d.isExploded;
        scene3d.setExploded(nextExploded);
        elements.btnExplode.innerHTML = nextExploded ? 
            '<i class="icon-contract"></i> Assemble Layers' : 
            '<i class="icon-expand"></i> Explode Layers';
        
        if (nextExploded && currentStepIndex === 7) {
            updateProcedureStep(8);
        }
    });
    
    // Auto-Tune to Maximum Power Point (MPP)
    elements.btnAutoMpp.addEventListener('click', () => {
        if (!simulation.isActive) {
            toggleSunIllumination();
        }
        const idealR = simulation.state.idealLoad || 25.0;
        simulation.setLoadResistance(idealR);
        elements.sliderLoad.value = idealR.toFixed(1);
        elements.valLoad.textContent = `${idealR.toFixed(1)} Ω`;
        updateUI();
    });
    
    // Sliders Event Listeners
    elements.sliderIrradiance.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        elements.valIrradiance.textContent = `${val} W/m²`;
        simulation.setIrradiance(val);
        updateUI();
        if (currentStepIndex === 6 || currentStepIndex === 7) updateProcedureStep(7);
    });
    
    elements.sliderTemperature.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        elements.valTemperature.textContent = `${val} °C`;
        simulation.setTemperature(val);
        updateUI();
        if (currentStepIndex === 6 || currentStepIndex === 7) updateProcedureStep(7);
    });
    
    elements.sliderLoad.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        elements.valLoad.textContent = `${val.toFixed(1)} Ω`;
        simulation.setLoadResistance(val);
        updateUI();
        if (currentStepIndex === 5) updateProcedureStep(6);
    });
    
    // Preset Buttons
    document.querySelectorAll('.preset-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const preset = btn.dataset.preset;
            if (preset === 'stc') {
                simulation.setIrradiance(1000);
                simulation.setTemperature(25);
                elements.sliderIrradiance.value = 1000;
                elements.sliderTemperature.value = 25;
            } else if (preset === 'low-light') {
                simulation.setIrradiance(300);
                elements.sliderIrradiance.value = 300;
            } else if (preset === 'high-temp') {
                simulation.setTemperature(65);
                elements.sliderTemperature.value = 65;
            } else if (preset === 'high-sun') {
                simulation.setIrradiance(1400);
                elements.sliderIrradiance.value = 1400;
            }
            if (!simulation.isActive) simulation.setIllumination(true);
            updateUI();
        });
    });
    
    // Camera View Preset Buttons
    document.querySelectorAll('.cam-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.cam-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            scene3d.setCameraPreset(btn.dataset.cam);
        });
    });
    
    // Layer Quick Selection Buttons
    document.querySelectorAll('.layer-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const layerIndex = parseInt(btn.dataset.layer, 10);
            scene3d.selectLayer(layerIndex);
        });
    });
    
    // Visual Toggles
    elements.toggleRays.addEventListener('change', (e) => {
        scene3d.showRays = e.target.checked;
    });
    elements.toggleCarriers.addEventListener('change', (e) => {
        scene3d.showCarriers = e.target.checked;
    });
    elements.toggleFlow.addEventListener('change', (e) => {
        scene3d.showWireFlow = e.target.checked;
    });
    elements.toggleLabels.addEventListener('change', (e) => {
        scene3d.showLabels = e.target.checked;
    });
    
    // Fullscreen Mode
    elements.btnFullscreen.addEventListener('click', () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(err => {
                console.warn("Fullscreen request error:", err);
            });
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            }
        }
    });
    
    // WebXR / VR Check
    if (elements.btnVr) {
        if ('xr' in navigator) {
            navigator.xr.isSessionSupported('immersive-vr').then(supported => {
                if (supported) {
                    elements.btnVr.style.display = 'inline-flex';
                    elements.btnVr.addEventListener('click', () => {
                        alert("WebXR Immersive VR mode supported. Entering virtual laboratory...");
                    });
                }
            });
        }
    }
    
    // Layer Inspector Display
    function displayLayerDetails(def) {
        elements.layerCard.title.textContent = def.name;
        elements.layerCard.badge.textContent = `Layer ${def.id} of 5`;
        elements.layerCard.material.textContent = def.material;
        elements.layerCard.thickness.textContent = def.thicknessNm;
        elements.layerCard.bandgap.textContent = def.bandgap;
        elements.layerCard.role.textContent = def.role;
        elements.layerCard.function.textContent = def.function;
        
        // Highlight active layer button
        document.querySelectorAll('.layer-btn').forEach(btn => {
            if (parseInt(btn.dataset.layer, 10) === def.id - 1) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }
    
    // Observation Table Recording
    elements.btnRecordReading.addEventListener('click', () => {
        if (!simulation.isActive) {
            alert("Activate the Sun first to record photovoltaic readings!");
            return;
        }
        
        const reading = simulation.recordObservation();
        if (reading) {
            if (elements.tableEmptyRow) {
                elements.tableEmptyRow.style.display = 'none';
            }
            
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><strong>#${reading.id}</strong></td>
                <td>${reading.irradiance}</td>
                <td>${reading.temperature}</td>
                <td>${reading.loadResistance}</td>
                <td>${reading.Voc}</td>
                <td>${reading.Isc}</td>
                <td><span class="highlight-val">${reading.Vop}</span></td>
                <td><span class="highlight-val">${reading.Iop}</span></td>
                <td><strong>${reading.Pop}</strong></td>
                <td>${reading.Pmpp}</td>
                <td>${reading.FF}</td>
                <td><span class="badge-eff">${reading.efficiency}%</span></td>
            `;
            elements.tableBody.appendChild(tr);
            
            // Animation flash
            tr.classList.add('flash-row');
            setTimeout(() => tr.classList.remove('flash-row'), 1000);
            
            if (currentStepIndex === 8 || currentStepIndex === 9) {
                updateProcedureStep(9);
            }
        }
    });
    
    // Clear Observation Table
    elements.btnClearTable.addEventListener('click', () => {
        if (confirm("Clear all recorded observations from the table?")) {
            simulation.clearObservations();
            elements.tableBody.innerHTML = '';
            if (elements.tableEmptyRow) {
                elements.tableBody.appendChild(elements.tableEmptyRow);
                elements.tableEmptyRow.style.display = '';
            }
        }
    });
    
    // Export CSV
    elements.btnExportCsv.addEventListener('click', () => {
        const csv = simulation.exportObservationsCSV();
        if (!csv) {
            alert("No recorded observations to export. Click 'Record Reading' first!");
            return;
        }
        
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', `QDSSC_Lab_Observations_${Date.now()}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    });
    
    // Update Telemetry & UI Displays
    function updateUI() {
        const s = simulation.state;
        const isActive = simulation.isActive;
        
        // Update Status Badges
        if (isActive) {
            elements.statusPill.className = 'status-pill active';
            elements.statusText.textContent = 'ILLUMINATION ACTIVE • GENERATING POWER';
            elements.btnStartPause.innerHTML = '<i class="icon-pause"></i> Pause Simulation';
            elements.telemetry.bulbStatus.innerHTML = '<span class="bulb-badge on"><i class="icon-bulb"></i> BULB ON</span>';
        } else {
            elements.statusPill.className = 'status-pill dormant';
            elements.statusText.textContent = 'EXPERIMENT NOT STARTED • DORMANT';
            elements.btnStartPause.innerHTML = '<i class="icon-play"></i> Start Simulation';
            elements.telemetry.bulbStatus.innerHTML = '<span class="bulb-badge off">BULB OFF</span>';
        }
        
        // Update Live Telemetry
        elements.telemetry.irradiance.textContent = `${s.irradiance.toFixed(0)} W/m²`;
        elements.telemetry.voc.textContent = `${s.Voc.toFixed(3)} V`;
        elements.telemetry.isc.textContent = `${s.Isc.toFixed(2)} mA`;
        elements.telemetry.vop.textContent = `${s.Vop.toFixed(3)} V`;
        elements.telemetry.iop.textContent = `${s.Iop.toFixed(2)} mA`;
        elements.telemetry.pop.textContent = `${s.Pop.toFixed(2)} mW`;
        elements.telemetry.pmpp.textContent = `${s.Pmpp.toFixed(2)} mW`;
        elements.telemetry.ff.textContent = `${s.FF.toFixed(3)}`;
        elements.telemetry.efficiency.textContent = `${s.efficiency.toFixed(2)} %`;
        elements.telemetry.temp.textContent = `${s.temperatureC.toFixed(0)} °C`;
        
        // Sync Sliders Text
        elements.valIrradiance.textContent = `${simulation.irradiance} W/m²`;
        elements.valTemperature.textContent = `${simulation.temperatureC} °C`;
        elements.valLoad.textContent = `${simulation.loadResistance.toFixed(1)} Ω`;
        
        // Refresh Scientific Charts
        charts.update();
    }
    
    // Initial Setup
    displayLayerDetails(scene3d.layerDefs[2]); // Default highlight to QD Active Layer
    updateProcedureStep(0);
    updateUI();
});
