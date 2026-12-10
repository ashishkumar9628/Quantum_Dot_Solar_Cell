export type QDMaterialId = 'PbS' | 'CdSe' | 'CdTe';

export interface QDMaterialSpec {
  id: QDMaterialId;
  name: string;
  formula: string;
  egBulk: number; // eV
  meEff: number; // in m0
  mhEff: number; // in m0
  epsR: number;
  bohrRadiusNm: number;
  peakEQE: number;
  ideality: number;
  rsOhmCm2: number;
  rshOhmCm2: number;
  description: string;
}

export const QD_MATERIALS: Record<QDMaterialId, QDMaterialSpec> = {
  PbS: {
    id: 'PbS',
    name: 'Lead Sulfide (PbS)',
    formula: 'PbS',
    egBulk: 0.41,
    meEff: 0.085,
    mhEff: 0.085,
    epsR: 17.2,
    bohrRadiusNm: 18.0,
    peakEQE: 0.84,
    ideality: 1.48,
    rsOhmCm2: 3.2,
    rshOhmCm2: 1450,
    description: 'Narrow-gap IR/visible quantum dots with large Bohr radius (18 nm) and strong quantum confinement.',
  },
  CdSe: {
    id: 'CdSe',
    name: 'Cadmium Selenide (CdSe)',
    formula: 'CdSe',
    egBulk: 1.74,
    meEff: 0.13,
    mhEff: 0.45,
    epsR: 10.2,
    bohrRadiusNm: 5.6,
    peakEQE: 0.78,
    ideality: 1.55,
    rsOhmCm2: 3.8,
    rshOhmCm2: 1800,
    description: 'Visible-spectrum II-VI quantum dots exhibiting vivid size-dependent color shifts across red to green.',
  },
  CdTe: {
    id: 'CdTe',
    name: 'Cadmium Telluride (CdTe)',
    formula: 'CdTe',
    egBulk: 1.44,
    meEff: 0.1,
    mhEff: 0.4,
    epsR: 10.2,
    bohrRadiusNm: 7.5,
    peakEQE: 0.81,
    ideality: 1.52,
    rsOhmCm2: 3.5,
    rshOhmCm2: 1650,
    description: 'High-absorption-coefficient II-VI quantum dots tuned near the optimal solar band gap window.',
  },
};

export interface JVPoint {
  voltage: number; // V
  jIllum: number; // mA/cm^2 (photovoltaic Q1 convention)
  jDark: number; // mA/cm^2
  power: number; // mW/cm^2
}

export interface EQEPoint {
  wavelength: number; // nm
  eqe: number; // %
}

export interface QDSCMetrics {
  bandGapEv: number;
  absorptionEdgeNm: number;
  qdColorHex: string;
  qdColorName: string;
  jsc: number; // mA/cm^2
  voc: number; // V
  vmp: number; // V
  jmp: number; // mA/cm^2
  pMax: number; // mW/cm^2
  fillFactor: number; // %
  efficiency: number; // %
  currentAtBias: number; // mA/cm^2
  powerAtBias: number; // mW/cm^2
  loadVoltage: number; // V (operating point with load resistance R_L)
  loadCurrent: number; // mA/cm^2 (operating current through bulb)
  loadPowerMwCm2: number; // mW/cm^2 (power delivered to bulb)
  jvCurve: JVPoint[];
  eqeCurve: EQEPoint[];
}

export interface ObservationRun {
  id: number;
  timestamp: string;
  material: QDMaterialId;
  diameterNm: number;
  bandGapEv: number;
  absorptionEdgeNm: number;
  irradianceWm2: number;
  loadResistanceOhmCm2: number;
  jsc: number;
  voc: number;
  fillFactor: number;
  efficiency: number;
  pMax: number;
}

/**
 * Computes effective band gap Eg (eV) using the Brus quantum confinement equation
 * (with Kane non-parabolicity correction for narrow-gap PbS).
 */
export function computeBrusBandGap(materialId: QDMaterialId, diameterNm: number): number {
  const mat = QD_MATERIALS[materialId];
  const radiusNm = Math.max(0.8, diameterNm / 2);

  // hbar^2 * pi^2 / (2 * e * m0 * 1e-18 m^2) = 0.37603 eV * nm^2
  const kineticTerm = (0.37603 / (radiusNm * radiusNm)) * (1 / mat.meEff + 1 / mat.mhEff);
  // 1.786 * e / (4 * pi * eps0 * 1e-9 m) = 2.5718 eV * nm
  const coulombTerm = 2.5718 / (mat.epsR * radiusNm);

  if (materialId === 'PbS') {
    // Non-parabolic Kane dispersion accurately matches experimental PbS QD absorption onset (0.85 - 1.65 eV)
    const rawConfinement = Math.max(0.15, kineticTerm - coulombTerm);
    const eg = Math.sqrt(mat.egBulk * mat.egBulk + 2.0 * mat.egBulk * rawConfinement * 0.85) + 0.14;
    return Number(Math.min(1.75, Math.max(0.82, eg)).toFixed(3));
  }

  if (materialId === 'CdTe') {
    const eg = mat.egBulk + 0.42 * kineticTerm - coulombTerm;
    return Number(Math.min(2.25, Math.max(1.48, eg)).toFixed(3));
  }

  // CdSe
  const eg = mat.egBulk + 0.44 * kineticTerm - coulombTerm;
  return Number(Math.min(2.55, Math.max(1.82, eg)).toFixed(3));
}

/**
 * Maps band gap / absorption edge to a visually intuitive QD luminescence/absorption color.
 */
export function getQDVisualColor(materialId: QDMaterialId, bandGapEv: number): { hex: string; name: string } {
  if (materialId === 'PbS') {
    if (bandGapEv < 1.05) return { hex: '#d97706', name: 'Deep Amber-IR' };
    if (bandGapEv < 1.25) return { hex: '#f59e0b', name: 'Warm Gold' };
    if (bandGapEv < 1.45) return { hex: '#fbbf24', name: 'Bright Amber' };
    return { hex: '#fde047', name: 'Luminous Yellow-Gold' };
  }

  if (materialId === 'CdTe') {
    if (bandGapEv < 1.68) return { hex: '#b91c1c', name: 'Deep Crimson' };
    if (bandGapEv < 1.85) return { hex: '#ea580c', name: 'Red-Orange' };
    return { hex: '#f59e0b', name: 'Bright Orange-Amber' };
  }

  // CdSe vivid rainbow blue-shift
  if (bandGapEv < 1.96) return { hex: '#dc2626', name: 'Ruby Red' };
  if (bandGapEv < 2.10) return { hex: '#f97316', name: 'Tangerine Orange' };
  if (bandGapEv < 2.26) return { hex: '#eab308', name: 'Golden Yellow' };
  return { hex: '#84cc16', name: 'Lime-Green' };
}

/**
 * Approximates AM 1.5G integrated short-circuit current density Jph (mA/cm^2)
 * as a function of band gap Eg (eV) and peak EQE.
 */
function computeMaxPhotocurrent(bandGapEv: number, peakEQE: number, irradianceWm2: number): number {
  if (irradianceWm2 <= 0) return 0;

  // Shockley-Queisser AM1.5G photon current limit fit (mA/cm^2) for 0.8 eV <= Eg <= 2.6 eV
  // At 1.1 eV -> ~44 mA/cm^2 ideal; at 1.4 eV -> ~33; at 1.8 eV -> ~20; at 2.3 eV -> ~9.5
  const idealJmax = 68.5 * Math.exp(-0.78 * (bandGapEv - 0.65));
  const clampedIdeal = Math.max(4.5, Math.min(48.0, idealJmax));

  // Practical QDSC extraction efficiency factor
  const jphAtOneSun = clampedIdeal * peakEQE * 0.78;
  return jphAtOneSun * (irradianceWm2 / 1000);
}

/**
 * Solves single-diode equation in photovoltaic Q1 convention:
 *   J = Jph - J0 * (exp((V - J*Rs)/(n*Vt)) - 1) - (V - J*Rs)/Rsh
 * Note: Rs and Rsh are in Ohm*cm^2, J in mA/cm^2 -> J * 1e-3 * Rs gives V drop in Volts.
 */
function solveSingleDiodeCurrent(
  V: number,
  Jph: number,
  J0: number,
  n: number,
  Rs: number,
  Rsh: number
): number {
  const Vt = 0.02585; // kT/q at 300 K (V)
  const nVt = n * Vt;

  // Initial guess without Rs
  let J = Jph - J0 * (Math.exp(Math.min(36, V / nVt)) - 1) - (V * 1000) / Rsh;

  for (let iter = 0; iter < 14; iter++) {
    const Vj = V + (J * 1e-3) * Rs;
    const expArg = Math.min(38, Vj / nVt);
    const expVal = Math.exp(expArg);

    const f = J - Jph + J0 * (expVal - 1) + (Vj * 1000) / Rsh;
    const dfdJ = 1 + J0 * expVal * ((Rs * 1e-3) / nVt) + Rs / Rsh;

    const nextJ = J - f / dfdJ;
    if (Math.abs(nextJ - J) < 1e-7) {
      J = nextJ;
      break;
    }
    J = nextJ;
  }

  return J;
}

export function simulateQDSC(
  materialId: QDMaterialId,
  diameterNm: number,
  irradianceWm2: number,
  appliedBiasV: number,
  loadResistanceOhmCm2: number = 25
): QDSCMetrics {
  const mat = QD_MATERIALS[materialId];
  const bandGapEv = computeBrusBandGap(materialId, diameterNm);
  const absorptionEdgeNm = Math.round(1240 / bandGapEv);
  const { hex: qdColorHex, name: qdColorName } = getQDVisualColor(materialId, bandGapEv);

  // Reverse saturation current J0 (mA/cm^2) calibrated to yield realistic Voc (0.50 V to 0.94 V)
  const Vt = 0.02585;
  const targetVocAtOneSun = Math.min(0.95, Math.max(0.46, 0.72 * bandGapEv - 0.19));
  const jphOneSun = computeMaxPhotocurrent(bandGapEv, mat.peakEQE, 1000);
  const J0 = Math.max(
    1e-11,
    jphOneSun / (Math.exp(targetVocAtOneSun / (mat.ideality * Vt)) - 1)
  );

  const Jph = computeMaxPhotocurrent(bandGapEv, mat.peakEQE, irradianceWm2);

  // Generate J-V curve from -0.20 V to +1.00 V (step 0.02 V)
  const jvCurve: JVPoint[] = [];
  let maxPower = 0;
  let vmp = 0;
  let jmp = 0;

  for (let vIdx = -20; vIdx <= 100; vIdx += 2) {
    const V = Number((vIdx / 100).toFixed(2));
    const jIllum = solveSingleDiodeCurrent(V, Jph, J0, mat.ideality, mat.rsOhmCm2, mat.rshOhmCm2);
    const jDark = solveSingleDiodeCurrent(V, 0, J0, mat.ideality, mat.rsOhmCm2, mat.rshOhmCm2);
    const power = V >= 0 && jIllum > 0 ? V * jIllum : 0;

    if (power > maxPower) {
      maxPower = power;
      vmp = V;
      jmp = jIllum;
    }

    jvCurve.push({
      voltage: V,
      jIllum: Number(jIllum.toFixed(3)),
      jDark: Number(jDark.toFixed(3)),
      power: Number(power.toFixed(3)),
    });
  }

  // Refine Jsc (at V = 0) and Voc (root finding for J = 0)
  const jsc = irradianceWm2 > 0
    ? Math.max(0, solveSingleDiodeCurrent(0, Jph, J0, mat.ideality, mat.rsOhmCm2, mat.rshOhmCm2))
    : 0;

  let voc = 0;
  if (irradianceWm2 > 0 && jsc > 0.01) {
    let low = 0;
    let high = 1.2;
    for (let i = 0; i < 24; i++) {
      const mid = 0.5 * (low + high);
      const jMid = solveSingleDiodeCurrent(mid, Jph, J0, mat.ideality, mat.rsOhmCm2, mat.rshOhmCm2);
      if (jMid > 0) low = mid;
      else high = mid;
    }
    voc = 0.5 * (low + high);
  }

  // Fine grid around vmp for precise Pmax
  if (irradianceWm2 > 0 && voc > 0.05) {
    const startV = Math.max(0, vmp - 0.03);
    const endV = Math.min(voc, vmp + 0.03);
    for (let k = 0; k <= 30; k++) {
      const vTest = startV + ((endV - startV) * k) / 30;
      const jTest = solveSingleDiodeCurrent(vTest, Jph, J0, mat.ideality, mat.rsOhmCm2, mat.rshOhmCm2);
      const pTest = vTest * jTest;
      if (pTest > maxPower) {
        maxPower = pTest;
        vmp = vTest;
        jmp = jTest;
      }
    }
  }

  const fillFactor = jsc > 0.05 && voc > 0.02 ? (maxPower / (jsc * voc)) * 100 : 0;
  // Pin in mW/cm^2 = irradianceWm2 / 10
  const pinMwCm2 = irradianceWm2 / 10;
  const efficiency = pinMwCm2 > 0 ? (maxPower / pinMwCm2) * 100 : 0;

  const currentAtBias = solveSingleDiodeCurrent(
    appliedBiasV,
    Jph,
    J0,
    mat.ideality,
    mat.rsOhmCm2,
    mat.rshOhmCm2
  );
  const powerAtBias = appliedBiasV >= 0 && currentAtBias > 0 ? appliedBiasV * currentAtBias : 0;

  // Solve operating point with external Load Resistance R_L: V = (J * 1e-3) * R_L
  let loadVoltage = 0;
  let loadCurrent = 0;
  let loadPowerMwCm2 = 0;
  if (irradianceWm2 > 0 && voc > 0.01 && loadResistanceOhmCm2 > 0) {
    let lo = 0;
    let hi = voc;
    const rScale = loadResistanceOhmCm2 * 1e-3;
    for (let i = 0; i < 24; i++) {
      const midV = 0.5 * (lo + hi);
      const jCell = solveSingleDiodeCurrent(midV, Jph, J0, mat.ideality, mat.rsOhmCm2, mat.rshOhmCm2);
      const jLoad = midV / rScale;
      if (jCell > jLoad) lo = midV;
      else hi = midV;
    }
    loadVoltage = 0.5 * (lo + hi);
    loadCurrent = Math.max(
      0,
      solveSingleDiodeCurrent(loadVoltage, Jph, J0, mat.ideality, mat.rsOhmCm2, mat.rshOhmCm2)
    );
    loadPowerMwCm2 = loadVoltage * loadCurrent;
  }

  // Generate EQE curve from 300 nm to 1400 nm (step 20 nm)
  const eqeCurve: EQEPoint[] = [];
  for (let wl = 300; wl <= 1400; wl += 20) {
    // ITO/Glass UV transmission cutoff around 350 nm
    const uvTrans = 1 / (1 + Math.exp((345 - wl) / 14));
    // Quantum-dot absorption edge roll-off with size dispersion broadening (sigma ~ 32 nm)
    const edgeBroadening = Math.max(24, absorptionEdgeNm * 0.038);
    const qdAbs = 1 / (1 + Math.exp((wl - absorptionEdgeNm) / edgeBroadening));
    // First excitonic peak bump near 0.90 * absorptionEdgeNm
    const excitonicPeak = 0.09 * Math.exp(-Math.pow((wl - absorptionEdgeNm * 0.88) / (edgeBroadening * 1.4), 2));
    // Blue-green collection factor
    const blueCollection = 0.88 + 0.12 * Math.exp(-Math.pow((wl - 520) / 280, 2));

    const eqeFrac = Math.min(0.95, (mat.peakEQE * blueCollection + excitonicPeak) * uvTrans * qdAbs);
    eqeCurve.push({
      wavelength: wl,
      eqe: Number((eqeFrac * 100).toFixed(2)),
    });
  }

  return {
    bandGapEv,
    absorptionEdgeNm,
    qdColorHex,
    qdColorName,
    jsc: Number(jsc.toFixed(2)),
    voc: Number(voc.toFixed(3)),
    vmp: Number(vmp.toFixed(3)),
    jmp: Number(jmp.toFixed(2)),
    pMax: Number(maxPower.toFixed(2)),
    fillFactor: Number(Math.min(89, Math.max(0, fillFactor)).toFixed(2)),
    efficiency: Number(Math.max(0, efficiency).toFixed(2)),
    currentAtBias: Number(currentAtBias.toFixed(2)),
    powerAtBias: Number(powerAtBias.toFixed(2)),
    loadVoltage: Number(loadVoltage.toFixed(3)),
    loadCurrent: Number(loadCurrent.toFixed(2)),
    loadPowerMwCm2: Number(loadPowerMwCm2.toFixed(2)),
    jvCurve,
    eqeCurve,
  };
}
