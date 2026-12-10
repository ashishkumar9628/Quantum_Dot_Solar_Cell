import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Circle,
  Download,
  GripVertical,
  Lightbulb,
  Lock,
  Moon,
  Play,
  PlusCircle,
  Printer,
  RotateCcw,
  Sparkles,
  Sun,
  Trash2,
  X,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ReferenceDot,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { APPARATUS_ITEMS, ApparatusId } from '../data/labContent';
import {
  ObservationRun,
  QD_MATERIALS,
  QDMaterialId,
  simulateQDSC,
} from '../utils/qdscPhysics';
import { CameraPreset, QDSC3DScene } from './QDSC3DScene';
import { MathBlock } from './MathBlock';

interface AlertState {
  message: string;
  missingIds: ApparatusId[];
}

interface SimulationTabProps {
  placedObjects: Set<ApparatusId>;
  setPlacedObjects: React.Dispatch<React.SetStateAction<Set<ApparatusId>>>;
  selectedObjects: Set<ApparatusId>;
  setSelectedObjects: React.Dispatch<React.SetStateAction<Set<ApparatusId>>>;
  material: QDMaterialId;
  setMaterial: React.Dispatch<React.SetStateAction<QDMaterialId>>;
  qdDiameterNm: number;
  setQdDiameterNm: React.Dispatch<React.SetStateAction<number>>;
  irradianceWm2: number;
  setIrradianceWm2: React.Dispatch<React.SetStateAction<number>>;
  loadResistanceOhmCm2: number;
  setLoadResistanceOhmCm2: React.Dispatch<React.SetStateAction<number>>;
  appliedBiasV: number;
  setAppliedBiasV: React.Dispatch<React.SetStateAction<number>>;
  observations: ObservationRun[];
  setObservations: React.Dispatch<React.SetStateAction<ObservationRun[]>>;
  nextRunIdRef: React.MutableRefObject<number>;
}

export const SimulationTab: React.FC<SimulationTabProps> = ({
  placedObjects,
  setPlacedObjects,
  selectedObjects,
  setSelectedObjects,
  material,
  setMaterial,
  qdDiameterNm,
  setQdDiameterNm,
  irradianceWm2,
  setIrradianceWm2,
  loadResistanceOhmCm2,
  setLoadResistanceOhmCm2,
  appliedBiasV,
  setAppliedBiasV,
  observations,
  setObservations,
  nextRunIdRef,
}) => {
  const [alertState, setAlertState] = useState<AlertState | null>(null);
  const [infoToast, setInfoToast] = useState<string | null>(null);
  const [draggingApparatus, setDraggingApparatus] = useState<ApparatusId | null>(null);

  const [isSweeping, setIsSweeping] = useState<boolean>(false);
  const [sweepProgressV, setSweepProgressV] = useState<number | null>(null);
  const [rightChartTab, setRightChartTab] = useState<'pv' | 'eqe'>('pv');
  const [activeCamera, setActiveCamera] = useState<CameraPreset>('default');

  const metrics = useMemo(
    () =>
      simulateQDSC(
        material,
        qdDiameterNm,
        irradianceWm2,
        appliedBiasV,
        loadResistanceOhmCm2
      ),
    [material, qdDiameterNm, irradianceWm2, appliedBiasV, loadResistanceOhmCm2]
  );

  useEffect(() => {
    if (!infoToast) return;
    const t = setTimeout(() => setInfoToast(null), 3200);
    return () => clearTimeout(t);
  }, [infoToast]);

  // Animated Auto J-V Sweep
  useEffect(() => {
    if (!isSweeping) return;
    let currentV = -0.2;
    setSweepProgressV(currentV);
    setAppliedBiasV(currentV);

    const interval = setInterval(() => {
      currentV = Number((currentV + 0.04).toFixed(2));
      if (currentV > 1.0) {
        clearInterval(interval);
        setIsSweeping(false);
        setSweepProgressV(null);
        setAppliedBiasV(Number(metrics.vmp.toFixed(2)) || 0.4);
        setInfoToast(
          irradianceWm2 === 0
            ? 'Dark J–V sweep completed (-0.2 V to +1.0 V).'
            : `Illuminated J–V sweep completed! Pmax = ${metrics.pMax} mW/cm² at Vmp = ${metrics.vmp} V.`
        );
        return;
      }
      setSweepProgressV(currentV);
      setAppliedBiasV(currentV);
    }, 55);

    return () => clearInterval(interval);
  }, [isSweeping]);

  const showAlert = (message: string, missingIds: ApparatusId[]) => {
    setAlertState({ message, missingIds });
  };

  const clearAlertFor = (ids: ApparatusId[]) => {
    setAlertState((prev) => {
      if (!prev) return null;
      const remaining = prev.missingIds.filter((m) => !ids.includes(m));
      return remaining.length === 0 ? null : { ...prev, missingIds: remaining };
    });
  };

  // Place & Select an object (via Drag-and-Drop onto 3D stage or Click)
  const placeAndSelectObject = (id: ApparatusId, source: 'drop' | 'click' = 'click') => {
    const item = APPARATUS_ITEMS.find((a) => a.id === id);
    setPlacedObjects((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
    setSelectedObjects((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
    clearAlertFor([id]);
    if (item) {
      setInfoToast(
        source === 'drop'
          ? `Placed on 3D stage: ${item.fullName}`
          : `Placed & selected: ${item.shortName}`
      );
    }
  };

  const removeObjectFromStage = (id: ApparatusId) => {
    const item = APPARATUS_ITEMS.find((a) => a.id === id);
    setPlacedObjects((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
    setSelectedObjects((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
    if (id === 'solar_simulator' || id === 'qdsc_stack' || id === 'connecting_wires') {
      setIrradianceWm2(0);
    }
    if (item) {
      setInfoToast(`Removed from stage: ${item.shortName}`);
    }
  };

  // Toggle placement from palette card click
  const handleTogglePaletteItem = (id: ApparatusId) => {
    if (placedObjects.has(id)) {
      removeObjectFromStage(id);
    } else {
      placeAndSelectObject(id, 'click');
    }
  };

  // Click an already-placed 3D object in canvas to focus/select it
  const handleSelectFrom3D = (id: ApparatusId) => {
    placeAndSelectObject(id, 'click');
  };

  const handlePlaceMissing = (missingIds: ApparatusId[]) => {
    setPlacedObjects((prev) => {
      const next = new Set(prev);
      missingIds.forEach((id) => next.add(id));
      return next;
    });
    setSelectedObjects((prev) => {
      const next = new Set(prev);
      missingIds.forEach((id) => next.add(id));
      return next;
    });
    setAlertState(null);
    setInfoToast('Required components placed on 3D workspace & unlocked!');
  };

  const handleResetWorkspace = () => {
    setPlacedObjects(new Set());
    setSelectedObjects(new Set());
    setIrradianceWm2(0);
    setAppliedBiasV(0);
    setLoadResistanceOhmCm2(25);
    setAlertState(null);
    setInfoToast('Workspace reset. Drag or click components from the palette to assemble.');
  };

  // Helper to check both placed & selected
  const isReady = (id: ApparatusId) => placedObjects.has(id) && selectedObjects.has(id);

  // Guarded Parameter Handlers
  const handleMaterialChange = (newMat: QDMaterialId) => {
    if (!isReady('qdsc_stack')) {
      showAlert(
        "Alert: Please place/select the '5-Layer Quantum Dot Solar Cell' onto the workspace first to choose QD material and particle size.",
        ['qdsc_stack']
      );
      return;
    }
    setMaterial(newMat);
  };

  const handleDiameterChange = (val: number) => {
    if (!isReady('qdsc_stack')) {
      showAlert(
        "Alert: Please place/select the '5-Layer Quantum Dot Solar Cell' onto the workspace first to adjust QD size & bandgap.",
        ['qdsc_stack']
      );
      return;
    }
    setQdDiameterNm(val);
  };

  const handleIrradianceChange = (val: number) => {
    const missing: ApparatusId[] = [];
    if (!isReady('solar_simulator')) missing.push('solar_simulator');
    if (val > 0 && !isReady('qdsc_stack')) missing.push('qdsc_stack');
    if (val > 0 && !isReady('connecting_wires')) missing.push('connecting_wires');

    if (missing.length > 0) {
      if (val > 0) {
        showAlert(
          "Alert: Place 'Sun / Solar Simulator', '5-Layer QDSC Stack', and 'Connecting Wires' onto the workspace before turning on illumination.",
          missing
        );
      } else {
        showAlert(
          "Alert: Please place the 'Sun / Solar Simulator' first to control solar irradiance.",
          missing
        );
      }
      return;
    }
    setIrradianceWm2(val);
  };

  const handleLoadResistanceChange = (val: number) => {
    const missing: ApparatusId[] = [];
    if (!isReady('connecting_wires')) missing.push('connecting_wires');
    if (!isReady('load_smu')) missing.push('load_smu');

    if (missing.length > 0) {
      showAlert(
        "Alert: Place 'Connecting Wires' and 'Load Bulb & SMU' onto the 3D workspace first to adjust Load Resistance.",
        missing
      );
      return;
    }
    setLoadResistanceOhmCm2(val);
  };

  const handleBiasChange = (val: number) => {
    const missing: ApparatusId[] = [];
    if (!isReady('connecting_wires')) missing.push('connecting_wires');
    if (!isReady('load_smu')) missing.push('load_smu');

    if (missing.length > 0) {
      showAlert(
        "Alert: Place 'Connecting Wires' and 'Load Bulb & SMU' before sweeping bias voltage.",
        missing
      );
      return;
    }
    setAppliedBiasV(val);
  };

  const handleRunAutoSweep = () => {
    const missing: ApparatusId[] = [];
    if (!isReady('qdsc_stack')) missing.push('qdsc_stack');
    if (!isReady('connecting_wires')) missing.push('connecting_wires');
    if (!isReady('load_smu')) missing.push('load_smu');
    if (irradianceWm2 > 0 && !isReady('solar_simulator')) {
      missing.push('solar_simulator');
    }

    if (missing.length > 0) {
      showAlert(
        `Alert: Please place ${missing
          .map((id) => `'${APPARATUS_ITEMS.find((i) => i.id === id)?.shortName}'`)
          .join(', ')} onto the 3D workspace before running the Auto J–V Sweep.`,
        missing
      );
      return;
    }
    setIsSweeping(true);
  };

  const handleSwitchRightChart = (tab: 'pv' | 'eqe') => {
    if (tab === 'eqe' && !isReady('eqe_sensor')) {
      showAlert(
        "Alert: Please place the 'Monochromator / EQE Sensor' onto the 3D workspace first to view the EQE(λ) spectrum.",
        ['eqe_sensor']
      );
      return;
    }
    setRightChartTab(tab);
  };

  const handleRecordReading = () => {
    const required: ApparatusId[] = ['solar_simulator', 'qdsc_stack', 'connecting_wires', 'load_smu'];
    const missing = required.filter((id) => !isReady(id));
    if (missing.length > 0) {
      showAlert(
        `Alert: Place ${missing
          .map((id) => `'${APPARATUS_ITEMS.find((i) => i.id === id)?.shortName}'`)
          .join(', ')} onto the workspace before recording an experimental reading.`,
        missing
      );
      return;
    }

    const newRun: ObservationRun = {
      id: nextRunIdRef.current++,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      material,
      diameterNm: qdDiameterNm,
      bandGapEv: metrics.bandGapEv,
      absorptionEdgeNm: metrics.absorptionEdgeNm,
      irradianceWm2,
      loadResistanceOhmCm2,
      jsc: metrics.jsc,
      voc: metrics.voc,
      fillFactor: metrics.fillFactor,
      efficiency: metrics.efficiency,
      pMax: metrics.pMax,
    };

    setObservations((prev) => [...prev, newRun]);
    setInfoToast(
      `Recorded Run #${newRun.id} (${material}, ${qdDiameterNm.toFixed(1)} nm, ${irradianceWm2} W/m², R_L = ${loadResistanceOhmCm2} Ω·cm²).`
    );
  };

  const handleDeleteRow = (id: number) => {
    setObservations((prev) => prev.filter((r) => r.id !== id));
  };

  const handleExportCSV = () => {
    if (observations.length === 0) return;
    const headers = [
      'Run #',
      'Time',
      'QD Material',
      'QD Size (nm)',
      'Band Gap Eg (eV)',
      'Absorption Edge (nm)',
      'Irradiance (W/m2)',
      'Load Resistance (Ohm*cm2)',
      'Jsc (mA/cm2)',
      'Voc (V)',
      'Pmax (mW/cm2)',
      'FF (%)',
      'Efficiency (%)',
    ];
    const rows = observations.map((r) => [
      r.id,
      r.timestamp,
      r.material,
      r.diameterNm.toFixed(1),
      r.bandGapEv.toFixed(3),
      r.absorptionEdgeNm,
      r.irradianceWm2,
      r.loadResistanceOhmCm2,
      r.jsc.toFixed(2),
      r.voc.toFixed(3),
      r.pMax.toFixed(2),
      r.fillFactor.toFixed(2),
      r.efficiency.toFixed(2),
    ]);
    const csv = [headers.join(','), ...rows.map((row) => row.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `qdsc_observations_${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  const displayedJVCurve = useMemo(() => {
    if (sweepProgressV === null) return metrics.jvCurve;
    return metrics.jvCurve.filter((pt) => pt.voltage <= sweepProgressV + 0.001);
  }, [metrics.jvCurve, sweepProgressV]);

  const cellReady = isReady('qdsc_stack');
  const sunReady = isReady('solar_simulator');
  const wiresReady = isReady('connecting_wires');
  const smuReady = isReady('load_smu');
  const eqeReady = isReady('eqe_sensor');
  const placedCount = placedObjects.size;

  const isBulbLit =
    sunReady && cellReady && wiresReady && smuReady && irradianceWm2 > 0 && metrics.loadPowerMwCm2 > 0.02;

  return (
    <div className="space-y-5">
      {/* =========================================================
          PRINT-ONLY LAB REPORT HEADER
          ========================================================= */}
      <div className="print-only border-b-2 border-slate-800 pb-4 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Virtual Labs &bull; Physical Sciences &bull; Nanoscale &amp; Solar Physics
            </p>
            <h1 className="text-2xl font-bold text-slate-900 mt-1">
              Characterization of Quantum Dot Solar Cell
            </h1>
          </div>
          <div className="text-right text-xs text-slate-600">
            <div>Date: {new Date().toLocaleDateString()}</div>
            <div>Time: {new Date().toLocaleTimeString()}</div>
          </div>
        </div>
        <div className="mt-3 text-xs text-slate-700 leading-relaxed">
          <strong>Aim:</strong> To characterize a 5-layer Quantum Dot Solar Cell (ITO | ZnO/TiO₂ | PbS/CdSe/CdTe | HTL | Au/Ag) by analyzing quantum-confinement band gap tuning, charge carrier transport, dark &amp; illuminated J–V characteristics, and photovoltaic performance parameters (J<sub>sc</sub>, V<sub>oc</sub>, FF, η).
        </div>
        <div className="mt-2 grid grid-cols-3 gap-2 rounded border border-slate-300 bg-slate-50 p-2 text-[11px]">
          <div>
            <strong>Brus Band Gap:</strong> <MathBlock tex="E_g(R) \approx E_{g,\text{bulk}} + \frac{\hbar^2\pi^2}{2R^2}\left(\frac{1}{m_e^*}+\frac{1}{m_h^*}\right) - \frac{1.786e^2}{4\pi\varepsilon_0\varepsilon_r R}" />
          </div>
          <div>
            <strong>Fill Factor:</strong> <MathBlock tex="FF = \frac{J_{mp} V_{mp}}{J_{sc} V_{oc}}" />
          </div>
          <div>
            <strong>Efficiency:</strong> <MathBlock tex="\eta = \frac{J_{sc} V_{oc} FF}{P_{\text{in}}} \times 100\%" />
          </div>
        </div>
      </div>

      {/* =========================================================
          COMPONENT PALETTE (CLICK OR DRAG-AND-DROP ONTO 3D STAGE)
          ========================================================= */}
      <section className="no-print rounded-xl border border-slate-200 bg-slate-50/75 p-3.5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <div>
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <span>Lab Components Palette (Drag &amp; Drop or Click to Place)</span>
              <span className="rounded-full bg-[#1e6b8c]/10 px-2.5 py-0.5 text-xs font-semibold text-[#1e6b8c]">
                {placedCount} / 5 Placed
              </span>
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Drag any component below onto the <strong>3D workspace</strong> or click to place/remove it step-by-step.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                handlePlaceMissing([
                  'solar_simulator',
                  'qdsc_stack',
                  'connecting_wires',
                  'load_smu',
                  'eqe_sensor',
                ])
              }
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#1e6b8c] bg-white px-3 py-1.5 text-xs font-semibold text-[#1e6b8c] transition hover:bg-[#1e6b8c] hover:text-white"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Assemble Full Setup
            </button>
            <button
              type="button"
              onClick={handleResetWorkspace}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Workspace
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
          {APPARATUS_ITEMS.map((item) => {
            const isPlaced = placedObjects.has(item.id);
            const isHighlightedMissing = alertState?.missingIds.includes(item.id);
            return (
              <div
                key={item.id}
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData('text/plain', item.id);
                  e.dataTransfer.effectAllowed = 'copy';
                  setDraggingApparatus(item.id);
                }}
                onDragEnd={() => setDraggingApparatus(null)}
                onClick={() => handleTogglePaletteItem(item.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleTogglePaletteItem(item.id);
                  }
                }}
                title={`${item.role}\nDrag onto 3D workspace or click to ${isPlaced ? 'remove' : 'place'}.`}
                className={`group flex flex-col justify-between rounded-lg border p-2.5 text-left transition cursor-grab active:cursor-grabbing ${
                  isPlaced
                    ? 'border-cyan-500 bg-cyan-50/75 shadow-sm ring-1 ring-cyan-400/50'
                    : isHighlightedMissing
                    ? 'border-amber-500 bg-amber-50 ring-2 ring-amber-400 animate-pulse'
                    : 'border-slate-200 bg-white hover:border-sky-300 hover:bg-sky-50/30'
                }`}
              >
                <div className="flex items-start justify-between gap-1.5">
                  <div className="flex items-start gap-1.5">
                    <GripVertical className="h-4 w-4 shrink-0 text-slate-400 mt-0.5" />
                    <span className="text-xs font-semibold text-slate-900 leading-snug">
                      {item.shortName}
                    </span>
                  </div>
                  {isPlaced ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  ) : (
                    <Circle className="h-4 w-4 shrink-0 text-slate-300 group-hover:text-sky-400" />
                  )}
                </div>
                <div className="mt-2 flex items-center justify-between pl-5">
                  <span
                    className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                      isPlaced
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {isPlaced ? 'Placed' : 'Drag / Click'}
                  </span>
                  <span className="text-[10px] text-slate-400">
                    {isPlaced ? 'Click to remove' : 'Add to stage'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =========================================================
          ALERT BANNER / INFO TOAST
          ========================================================= */}
      {alertState && (
        <div
          role="alert"
          className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border-2 border-amber-500 bg-amber-50 px-4 py-3 text-amber-950 shadow-md"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600 mt-0.5" />
            <div>
              <p className="text-sm font-bold text-amber-900">{alertState.message}</p>
              <p className="text-xs text-amber-800 mt-0.5">
                Drag or click the highlighted component(s) from the palette above onto the 3D workspace.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handlePlaceMissing(alertState.missingIds)}
              className="rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-amber-700 transition"
            >
              Place Required Now
            </button>
            <button
              type="button"
              onClick={() => setAlertState(null)}
              aria-label="Dismiss Alert"
              className="rounded-md p-1 text-amber-700 hover:bg-amber-200/60"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {infoToast && !alertState && (
        <div className="no-print flex items-center justify-between rounded-lg border border-teal-200 bg-teal-50 px-4 py-2 text-xs font-medium text-teal-900">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-teal-600" />
            <span>{infoToast}</span>
          </div>
          <button
            type="button"
            onClick={() => setInfoToast(null)}
            className="text-teal-700 hover:text-teal-950"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* =========================================================
          COMPACT 3D WORKSPACE + SIDE PANEL WITH ALL 3 SLIDERS
          ========================================================= */}
      <div className="no-print grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Left: Compact 3D Simulation Viewport */}
        <div className="lg:col-span-8">
          <QDSC3DScene
            material={material}
            qdDiameterNm={qdDiameterNm}
            qdColorHex={metrics.qdColorHex}
            irradianceWm2={irradianceWm2}
            loadPowerMwCm2={metrics.loadPowerMwCm2}
            loadCurrent={metrics.loadCurrent}
            jsc={metrics.jsc}
            placedObjects={placedObjects}
            selectedObjects={selectedObjects}
            draggingApparatus={draggingApparatus}
            onSelectObject={handleSelectFrom3D}
            onDropApparatus={(id) => placeAndSelectObject(id, 'drop')}
            activeCamera={activeCamera}
            onChangeCamera={setActiveCamera}
          />
        </div>

        {/* Right: Side Panel with ALL 3 Experiment Control Sliders */}
        <aside className="lg:col-span-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-3">
              <h3 className="text-sm font-bold text-slate-900">
                Experiment Controls
              </h3>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                  isBulbLit
                    ? 'bg-amber-100 text-amber-800 border border-amber-300'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                <Lightbulb className={`h-3 w-3 ${isBulbLit ? 'text-amber-500 fill-amber-400' : ''}`} />
                {isBulbLit ? 'Bulb ON' : 'Bulb OFF'}
              </span>
            </div>

            <div className="space-y-3">
              {/* SLIDER 1: Light Intensity / Solar Irradiance */}
              <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-2.5">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-700">
                    1. Light Intensity / Irradiance
                  </span>
                  {!sunReady && (
                    <span className="inline-flex items-center gap-0.5 rounded bg-amber-100 px-1.5 py-0.5 text-[9.5px] font-semibold text-amber-800">
                      <Lock className="h-2.5 w-2.5" /> Place Sun
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-slate-600">Irradiance</span>
                  <span className="font-mono font-semibold text-amber-700">
                    {irradianceWm2} W/m² ({(irradianceWm2 / 1000).toFixed(2)} Sun)
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1000}
                  step={50}
                  value={irradianceWm2}
                  onChange={(e) => handleIrradianceChange(parseInt(e.target.value, 10))}
                  className="vlab-slider w-full"
                />
                <div className="mt-2 flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleIrradianceChange(0)}
                    className={`flex-1 inline-flex items-center justify-center gap-1 rounded-md border py-1 text-[11px] font-semibold transition ${
                      irradianceWm2 === 0
                        ? 'border-slate-800 bg-slate-800 text-white'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <Moon className="h-3 w-3" />
                    Dark (0)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleIrradianceChange(1000)}
                    className={`flex-1 inline-flex items-center justify-center gap-1 rounded-md border py-1 text-[11px] font-semibold transition ${
                      irradianceWm2 === 1000
                        ? 'border-amber-500 bg-amber-500 text-white shadow-sm'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-amber-50'
                    }`}
                  >
                    <Sun className="h-3 w-3" />
                    1 Sun (1000)
                  </button>
                </div>
              </div>

              {/* SLIDER 2: Quantum Dot Size / Bandgap */}
              <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-2.5">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-700">
                    2. Quantum Dot Size / Bandgap
                  </span>
                  {!cellReady && (
                    <span className="inline-flex items-center gap-0.5 rounded bg-amber-100 px-1.5 py-0.5 text-[9.5px] font-semibold text-amber-800">
                      <Lock className="h-2.5 w-2.5" /> Place QDSC
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-3 gap-1.5 mb-2">
                  {(['PbS', 'CdSe', 'CdTe'] as QDMaterialId[]).map((matKey) => {
                    const active = material === matKey;
                    return (
                      <button
                        key={matKey}
                        type="button"
                        onClick={() => handleMaterialChange(matKey)}
                        className={`rounded-md border py-1 text-[11px] font-semibold transition ${
                          active
                            ? 'border-[#1e6b8c] bg-[#1e6b8c] text-white'
                            : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {matKey}
                      </button>
                    );
                  })}
                </div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-slate-600">Diameter / E<sub>g</sub></span>
                  <span className="font-mono font-semibold text-[#1e6b8c]">
                    {qdDiameterNm.toFixed(1)} nm &bull; {metrics.bandGapEv.toFixed(2)} eV
                  </span>
                </div>
                <input
                  type="range"
                  min={2.5}
                  max={6.5}
                  step={0.1}
                  value={qdDiameterNm}
                  onChange={(e) => handleDiameterChange(parseFloat(e.target.value))}
                  className="vlab-slider w-full"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-0.5">
                  <span>2.5 nm (Blue-Shift)</span>
                  <span>{metrics.qdColorName}</span>
                  <span>6.5 nm</span>
                </div>
              </div>

              {/* SLIDER 3: Load Resistance (R_L) */}
              <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-2.5">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-700">
                    3. Load Resistance (R<sub>L</sub>)
                  </span>
                  {!(wiresReady && smuReady) && (
                    <span className="inline-flex items-center gap-0.5 rounded bg-amber-100 px-1.5 py-0.5 text-[9.5px] font-semibold text-amber-800">
                      <Lock className="h-2.5 w-2.5" /> Place Bulb &amp; Wires
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-slate-600">Load R<sub>L</sub></span>
                  <span className="font-mono font-semibold text-indigo-700">
                    {loadResistanceOhmCm2} &Omega;&middot;cm²
                  </span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={200}
                  step={5}
                  value={loadResistanceOhmCm2}
                  onChange={(e) => handleLoadResistanceChange(parseInt(e.target.value, 10))}
                  className="vlab-slider w-full"
                />
                <div className="mt-1 flex items-center justify-between text-[10.5px] text-slate-600">
                  <span>
                    Bulb Power:{' '}
                    <strong className="font-mono text-amber-700">
                      {isBulbLit ? metrics.loadPowerMwCm2.toFixed(2) : '0.00'} mW/cm²
                    </strong>
                  </span>
                  <span className="font-mono text-slate-500">
                    ({isBulbLit ? `${metrics.loadVoltage.toFixed(2)}V, ${metrics.loadCurrent.toFixed(1)}mA` : '0V, 0mA'})
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Sweep & Record Action Buttons inside Side Panel */}
          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              onClick={handleRunAutoSweep}
              disabled={isSweeping}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#1e6b8c] px-2.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#16526b] disabled:opacity-60"
            >
              <Play className="h-3.5 w-3.5" />
              {isSweeping ? 'Sweeping...' : 'Auto J-V Sweep'}
            </button>
            <button
              type="button"
              onClick={handleRecordReading}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#f26522] px-2.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#d95316]"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              Record Reading
            </button>
          </div>
        </aside>
      </div>

      {/* =========================================================
          BELOW-SIMULATION METRICS & APPLIED BIAS BAR
          ========================================================= */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm print-break-inside-avoid">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3 mb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Calculated Photovoltaic Performance Metrics
            </h3>
            <p className="text-xs text-slate-500">
              Active Device: <strong>{QD_MATERIALS[material].name}</strong> &bull; Diameter{' '}
              <strong>{qdDiameterNm.toFixed(1)} nm</strong> &bull; Irradiance{' '}
              <strong>{irradianceWm2} W/m²</strong> &bull; Load{' '}
              <strong>{loadResistanceOhmCm2} &Omega;&middot;cm²</strong>
            </p>
          </div>

          {/* Applied Bias Voltage Probe + Print Button */}
          <div className="no-print flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5">
              <span className="text-[11px] font-semibold text-slate-700">SMU Bias V:</span>
              <input
                type="range"
                min={-0.2}
                max={1.0}
                step={0.02}
                value={appliedBiasV}
                onChange={(e) => handleBiasChange(parseFloat(e.target.value))}
                className="vlab-slider w-24 sm:w-32"
              />
              <span className="font-mono text-xs font-bold text-[#1e6b8c] w-14 text-right">
                {appliedBiasV >= 0 ? `+${appliedBiasV.toFixed(2)}` : appliedBiasV.toFixed(2)} V
              </span>
            </div>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-slate-800"
            >
              <Printer className="h-3.5 w-3.5" />
              Print Experiment &amp; Readings
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <div className="rounded-xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-3">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Band Gap (<span className="normal-case">E<sub>g</sub></span>) &amp;{' '}
              <span className="normal-case">λ<sub>onset</sub></span>
            </div>
            <div className="mt-1 text-xl font-bold font-mono text-[#1e6b8c]">
              {metrics.bandGapEv.toFixed(2)} <span className="text-xs font-normal">eV</span>
            </div>
            <div className="mt-0.5 text-[11px] text-slate-600">
              Edge: <strong className="font-mono">{metrics.absorptionEdgeNm} nm</strong>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-gradient-to-br from-sky-50/50 to-white p-3">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              J<sub>sc</sub>
            </div>
            <div className="mt-1 text-xl font-bold font-mono text-sky-700">
              {metrics.jsc.toFixed(2)}{' '}
              <span className="text-xs font-normal">mA/cm²</span>
            </div>
            <div className="mt-0.5 text-[11px] text-slate-500">At V = 0.00 V</div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-gradient-to-br from-indigo-50/50 to-white p-3">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              V<sub>oc</sub>
            </div>
            <div className="mt-1 text-xl font-bold font-mono text-indigo-700">
              {metrics.voc.toFixed(3)} <span className="text-xs font-normal">V</span>
            </div>
            <div className="mt-0.5 text-[11px] text-slate-500">At J = 0 mA/cm²</div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-gradient-to-br from-amber-50/60 to-white p-3">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              P<sub>max</sub> / Bulb Load
            </div>
            <div className="mt-1 text-xl font-bold font-mono text-amber-700">
              {metrics.pMax.toFixed(2)}{' '}
              <span className="text-xs font-normal">mW/cm²</span>
            </div>
            <div className="mt-0.5 text-[11px] text-slate-600">
              Load: <strong className="font-mono">{metrics.loadPowerMwCm2.toFixed(2)}</strong> mW/cm²
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-gradient-to-br from-teal-50/50 to-white p-3">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Fill Factor (FF)
            </div>
            <div className="mt-1 text-xl font-bold font-mono text-teal-700">
              {metrics.fillFactor.toFixed(1)}{' '}
              <span className="text-xs font-normal">%</span>
            </div>
            <div className="mt-0.5 text-[11px] text-slate-500">J<sub>mp</sub>V<sub>mp</sub> / J<sub>sc</sub>V<sub>oc</sub></div>
          </div>

          <div className="rounded-xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-3">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
              Efficiency (<span className="normal-case">η</span>)
            </div>
            <div className="mt-1 text-xl font-bold font-mono text-emerald-700">
              {metrics.efficiency.toFixed(2)}{' '}
              <span className="text-xs font-normal">%</span>
            </div>
            <div className="mt-0.5 text-[11px] text-emerald-700/80">
              P<sub>max</sub> / P<sub>in</sub> ({(irradianceWm2 / 10).toFixed(0)} mW/cm²)
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================
          LIVE INTERACTIVE GRAPHS (J-V, P-V & EQE)
          ========================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 print-break-inside-avoid">
        {/* Graph 1: J-V / I-V Curve */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Current Density vs. Voltage (J–V Characteristics)
              </h3>
              <p className="text-xs text-slate-500">
                Dark vs. Illuminated curves &bull; Orange dot: P<sub>max</sub> &bull; Green dot: Load R<sub>L</sub> point
              </p>
            </div>
            <span className="rounded bg-sky-50 px-2 py-0.5 text-[11px] font-semibold text-sky-700 border border-sky-200">
              {irradianceWm2} W/m²
            </span>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={displayedJVCurve} margin={{ top: 10, right: 18, left: 4, bottom: 16 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis
                  dataKey="voltage"
                  type="number"
                  domain={[-0.2, 1.0]}
                  tickCount={7}
                  tick={{ fontSize: 11, fill: '#475569' }}
                  label={{
                    value: 'Voltage V (V)',
                    position: 'insideBottom',
                    offset: -10,
                    fontSize: 11,
                    fill: '#334155',
                  }}
                />
                <YAxis
                  domain={[-25, 32]}
                  tick={{ fontSize: 11, fill: '#475569' }}
                  label={{
                    value: 'J (mA/cm²)',
                    angle: -90,
                    position: 'insideLeft',
                    fontSize: 11,
                    fill: '#334155',
                  }}
                />
                <Tooltip
                  formatter={(val: number, name: string) => [`${val.toFixed(2)} mA/cm²`, name]}
                  labelFormatter={(label) => `Bias V = ${label} V`}
                  contentStyle={{ fontSize: '12px', borderRadius: '8px' }}
                />
                <Legend verticalAlign="top" height={28} wrapperStyle={{ fontSize: '11px' }} />
                <ReferenceLine y={0} stroke="#94a3b8" strokeWidth={1.2} />
                <ReferenceLine x={0} stroke="#94a3b8" strokeWidth={1.2} />
                <Line
                  type="monotone"
                  dataKey="jDark"
                  name="Dark J–V (0 Sun)"
                  stroke="#64748b"
                  strokeWidth={2}
                  strokeDasharray="5 4"
                  dot={false}
                  isAnimationActive={false}
                />
                <Line
                  type="monotone"
                  dataKey="jIllum"
                  name={`Illuminated J–V (${irradianceWm2} W/m²)`}
                  stroke="#0284c7"
                  strokeWidth={2.5}
                  dot={false}
                  isAnimationActive={false}
                />
                {irradianceWm2 > 0 && metrics.pMax > 0.05 && (
                  <ReferenceDot
                    x={Number(metrics.vmp.toFixed(2))}
                    y={Number(metrics.jmp.toFixed(2))}
                    r={6}
                    fill="#f26522"
                    stroke="#ffffff"
                    strokeWidth={2}
                  />
                )}
                {irradianceWm2 > 0 && metrics.loadPowerMwCm2 > 0.02 && (
                  <ReferenceDot
                    x={Number(metrics.loadVoltage.toFixed(2))}
                    y={Number(metrics.loadCurrent.toFixed(2))}
                    r={5.5}
                    fill="#10b981"
                    stroke="#ffffff"
                    strokeWidth={2}
                  />
                )}
                <ReferenceDot
                  x={Number(appliedBiasV.toFixed(2))}
                  y={Number(metrics.currentAtBias.toFixed(2))}
                  r={4}
                  fill="#0f172a"
                  stroke="#38bdf8"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Graph 2: Tabbed P-V Curve AND EQE(lambda) Spectrum */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                {rightChartTab === 'pv'
                  ? 'Power Density vs. Voltage (P–V Curve)'
                  : 'External Quantum Efficiency (EQE vs. λ)'}
              </h3>
              <p className="text-xs text-slate-500">
                {rightChartTab === 'pv'
                  ? `Pmax = ${metrics.pMax.toFixed(2)} mW/cm² • Bulb Load = ${metrics.loadPowerMwCm2.toFixed(2)} mW/cm²`
                  : `Optical absorption onset λ ≈ ${metrics.absorptionEdgeNm} nm (Eg = ${metrics.bandGapEv} eV)`}
              </p>
            </div>

            <div className="no-print inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => handleSwitchRightChart('pv')}
                className={`rounded-md px-2.5 py-1 transition ${
                  rightChartTab === 'pv'
                    ? 'bg-white text-[#1e6b8c] shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                P–V Curve
              </button>
              <button
                type="button"
                onClick={() => handleSwitchRightChart('eqe')}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 transition ${
                  rightChartTab === 'eqe'
                    ? 'bg-white text-[#1e6b8c] shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {!eqeReady && <Lock className="h-3 w-3 text-amber-600" />}
                EQE (λ)
              </button>
            </div>
          </div>

          <div className="h-72 w-full">
            {rightChartTab === 'pv' ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={displayedJVCurve} margin={{ top: 10, right: 18, left: 4, bottom: 16 }}>
                  <defs>
                    <linearGradient id="powerGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f26522" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#f26522" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis
                    dataKey="voltage"
                    type="number"
                    domain={[0, 1.0]}
                    tick={{ fontSize: 11, fill: '#475569' }}
                    label={{
                      value: 'Voltage V (V)',
                      position: 'insideBottom',
                      offset: -10,
                      fontSize: 11,
                      fill: '#334155',
                    }}
                  />
                  <YAxis
                    domain={[0, 22]}
                    tick={{ fontSize: 11, fill: '#475569' }}
                    label={{
                      value: 'P (mW/cm²)',
                      angle: -90,
                      position: 'insideLeft',
                      fontSize: 11,
                      fill: '#334155',
                    }}
                  />
                  <Tooltip
                    formatter={(val: number) => [`${val.toFixed(2)} mW/cm²`, 'Power Density']}
                    labelFormatter={(label) => `Bias V = ${label} V`}
                    contentStyle={{ fontSize: '12px', borderRadius: '8px' }}
                  />
                  <Area
                    type="monotone"
                    dataKey="power"
                    name="Power Output (mW/cm²)"
                    stroke="#f26522"
                    strokeWidth={2.5}
                    fill="url(#powerGrad)"
                    isAnimationActive={false}
                  />
                  {irradianceWm2 > 0 && metrics.pMax > 0.05 && (
                    <ReferenceDot
                      x={Number(metrics.vmp.toFixed(2))}
                      y={Number(metrics.pMax.toFixed(2))}
                      r={6}
                      fill="#1e6b8c"
                      stroke="#ffffff"
                      strokeWidth={2}
                    />
                  )}
                  {irradianceWm2 > 0 && metrics.loadPowerMwCm2 > 0.02 && (
                    <ReferenceDot
                      x={Number(metrics.loadVoltage.toFixed(2))}
                      y={Number(metrics.loadPowerMwCm2.toFixed(2))}
                      r={5.5}
                      fill="#10b981"
                      stroke="#ffffff"
                      strokeWidth={2}
                    />
                  )}
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={metrics.eqeCurve} margin={{ top: 24, right: 20, left: 4, bottom: 16 }}>
                  <defs>
                    <linearGradient id="eqeGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis
                    dataKey="wavelength"
                    type="number"
                    domain={[300, 1400]}
                    tickCount={7}
                    tick={{ fontSize: 11, fill: '#475569' }}
                    label={{
                      value: 'Wavelength λ (nm)',
                      position: 'insideBottom',
                      offset: -10,
                      fontSize: 11,
                      fill: '#334155',
                    }}
                  />
                  <YAxis
                    domain={[0, 100]}
                    tick={{ fontSize: 11, fill: '#475569' }}
                    label={{
                      value: 'EQE (%)',
                      angle: -90,
                      position: 'insideLeft',
                      fontSize: 11,
                      fill: '#334155',
                    }}
                  />
                  <Tooltip
                    formatter={(val: number) => [`${val.toFixed(1)}%`, 'EQE']}
                    labelFormatter={(label) => `Wavelength λ = ${label} nm`}
                    contentStyle={{ fontSize: '12px', borderRadius: '8px' }}
                  />
                  <ReferenceLine
                    x={metrics.absorptionEdgeNm}
                    stroke="#f26522"
                    strokeDasharray="4 4"
                    label={{
                      value: `λ₀=${metrics.absorptionEdgeNm} nm`,
                      position: 'insideTopRight',
                      fontSize: 11,
                      fill: '#f26522',
                      fontWeight: 600,
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="eqe"
                    name="EQE (%)"
                    stroke="#059669"
                    strokeWidth={2.5}
                    fill="url(#eqeGrad)"
                    isAnimationActive={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>

      {/* =========================================================
          OBSERVATION / READINGS TABLE
          ========================================================= */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm print-break-inside-avoid">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Observation / Experimental Readings Table
            </h3>
            <p className="text-xs text-slate-500">
              Record readings across different QD sizes, irradiances, and load resistances to compare J<sub>sc</sub>, V<sub>oc</sub>, FF, and η.
            </p>
          </div>

          <div className="no-print flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleExportCSV}
              disabled={observations.length === 0}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-40"
            >
              <Download className="h-3.5 w-3.5" />
              Export CSV
            </button>
            <button
              type="button"
              onClick={() => setObservations([])}
              disabled={observations.length === 0}
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-100 disabled:opacity-40"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear Table
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#1e6b8c] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#16526b]"
            >
              <Printer className="h-3.5 w-3.5" />
              Print Report
            </button>
          </div>
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-200">
          <table className="min-w-full divide-y divide-slate-200 text-xs">
            <thead className="bg-slate-50 text-slate-700">
              <tr>
                <th className="px-3 py-2.5 text-left font-semibold">Run #</th>
                <th className="px-3 py-2.5 text-left font-semibold">QD Material</th>
                <th className="px-3 py-2.5 text-right font-semibold">Size (nm)</th>
                <th className="px-3 py-2.5 text-right font-semibold">E<sub>g</sub> (eV)</th>
                <th className="px-3 py-2.5 text-right font-semibold">Irradiance</th>
                <th className="px-3 py-2.5 text-right font-semibold">R<sub>L</sub> (&Omega;&middot;cm²)</th>
                <th className="px-3 py-2.5 text-right font-semibold">J<sub>sc</sub> (mA/cm²)</th>
                <th className="px-3 py-2.5 text-right font-semibold">V<sub>oc</sub> (V)</th>
                <th className="px-3 py-2.5 text-right font-semibold">FF (%)</th>
                <th className="px-3 py-2.5 text-right font-semibold">η (%)</th>
                <th className="no-print px-3 py-2.5 text-center font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {observations.length === 0 ? (
                <tr>
                  <td colSpan={11} className="px-4 py-8 text-center text-slate-400">
                    No readings recorded yet. Place components on the 3D stage, adjust the sliders, and click{' '}
                    <strong className="text-slate-600">"Record Reading"</strong>.
                  </td>
                </tr>
              ) : (
                observations.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/70">
                    <td className="px-3 py-2 font-mono font-semibold text-slate-800">#{row.id}</td>
                    <td className="px-3 py-2 font-medium text-slate-800">{row.material}</td>
                    <td className="px-3 py-2 text-right font-mono">{row.diameterNm.toFixed(1)}</td>
                    <td className="px-3 py-2 text-right font-mono">{row.bandGapEv.toFixed(3)}</td>
                    <td className="px-3 py-2 text-right font-mono">{row.irradianceWm2} W/m²</td>
                    <td className="px-3 py-2 text-right font-mono">{row.loadResistanceOhmCm2}</td>
                    <td className="px-3 py-2 text-right font-mono text-sky-700 font-semibold">
                      {row.jsc.toFixed(2)}
                    </td>
                    <td className="px-3 py-2 text-right font-mono text-indigo-700 font-semibold">
                      {row.voc.toFixed(3)}
                    </td>
                    <td className="px-3 py-2 text-right font-mono">{row.fillFactor.toFixed(2)}</td>
                    <td className="px-3 py-2 text-right font-mono text-emerald-700 font-bold">
                      {row.efficiency.toFixed(2)}
                    </td>
                    <td className="no-print px-3 py-2 text-center">
                      <button
                        type="button"
                        onClick={() => handleDeleteRow(row.id)}
                        aria-label={`Delete run ${row.id}`}
                        className="rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
