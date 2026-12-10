export type ApparatusId =
  | 'solar_simulator'
  | 'qdsc_stack'
  | 'connecting_wires'
  | 'load_smu'
  | 'eqe_sensor';

export interface ApparatusItem {
  id: ApparatusId;
  shortName: string;
  fullName: string;
  role: string;
  unlocks: string;
}

export const APPARATUS_ITEMS: ApparatusItem[] = [
  {
    id: 'solar_simulator',
    shortName: 'Sun / Solar Simulator',
    fullName: 'Sun / Solar Simulator (AM 1.5G Source)',
    role: 'Provides calibrated 0 to 1000 W/m² AM 1.5G solar irradiation onto the active cell.',
    unlocks: 'Unlocks Solar Irradiance control, Dark/1-Sun presets, and photon ray emission.',
  },
  {
    id: 'qdsc_stack',
    shortName: '5-Layer QDSC Stack',
    fullName: '5-Layer Quantum Dot Solar Cell (QDSC Stack)',
    role: 'Core photovoltaic heterojunction: ITO/FTO | ZnO/TiO₂ ETL | PbS/CdSe/CdTe QD | HTL | Au/Ag.',
    unlocks: 'Unlocks QD Material selection (PbS, CdSe, CdTe) and QD Diameter tuning (2.5–6.5 nm).',
  },
  {
    id: 'connecting_wires',
    shortName: 'Connecting Wires',
    fullName: 'Top & Bottom Connecting Wires',
    role: 'Completes the electrical path from the ITO top contact and Au/Ag back contact to the external circuit.',
    unlocks: 'Unlocks external current flow (I), carrier extraction, and closed-circuit J-V operation.',
  },
  {
    id: 'load_smu',
    shortName: 'Load Bulb & SMU',
    fullName: 'Load Bulb & Source-Measure Unit (SMU)',
    role: 'Applies bias voltage (-0.2 V to +1.0 V), measures current density, and visualizes power output via bulb brightness.',
    unlocks: 'Unlocks Applied Bias Voltage slider, Auto J-V Sweep, and Record Reading.',
  },
  {
    id: 'eqe_sensor',
    shortName: 'Monochromator / EQE Sensor',
    fullName: 'Monochromator / Band-Gap & EQE Sensor',
    role: 'Scans monochromatic wavelengths (300–1400 nm) to measure External Quantum Efficiency and optical onset λ.',
    unlocks: 'Unlocks EQE(λ) spectral curve and optical band-gap onset readout.',
  },
];

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const PRETEST_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question:
      'According to the quantum confinement effect in semiconductor quantum dots, what happens to the effective band gap (E_g) when the nanocrystal diameter is reduced below its Bohr exciton radius?',
    options: [
      'The band gap decreases (red-shift) due to increased carrier density.',
      'The band gap increases (blue-shift) because discrete energy levels move further apart.',
      'The band gap remains strictly equal to the bulk semiconductor band gap.',
      'The semiconductor transforms instantaneously into an insulator with infinite band gap.',
    ],
    correctIndex: 1,
    explanation:
      'When the QD radius R becomes smaller than the Bohr exciton radius a_B, spatial confinement of the electron and hole increases kinetic energy proportional to 1/R², widening the band gap (blue-shift).',
  },
  {
    id: 2,
    question:
      'In the Brus equation, how does the quantum-confinement kinetic energy term scale with the quantum dot radius R?',
    options: [
      'Directly proportional to R',
      'Inversely proportional to R (∝ 1/R)',
      'Inversely proportional to R² (∝ 1/R²)',
      'Exponentially with R',
    ],
    correctIndex: 2,
    explanation:
      'From the particle-in-a-sphere solution in the Brus equation, the confinement kinetic energy scales as ħ²π² / (2R²) · (1/m_e* + 1/m_h*), i.e., inversely with R².',
  },
  {
    id: 3,
    question:
      'In the 5-layer QDSC architecture (L1–L5), what is the primary function of Layer 1 (ITO / FTO)?',
    options: [
      'It absorbs infrared photons and generates excitons.',
      'It acts as a transparent conductive oxide that admits sunlight while collecting electrons.',
      'It blocks electrons and selectively transports holes to the metal contact.',
      'It reflects unabsorbed light back into the quantum dot layer.',
    ],
    correctIndex: 1,
    explanation:
      'Indium Tin Oxide (ITO) or Fluorine-doped Tin Oxide (FTO) is a wide-band-gap transparent conducting oxide (TCO) that transmits incident photons into the cell while serving as the top electron-collecting electrode.',
  },
  {
    id: 4,
    question:
      'Which layer in the QDSC stack is specifically responsible for selective electron extraction and hole blocking?',
    options: [
      'L2: Electron Transport Layer (ZnO / TiO₂)',
      'L3: Quantum Dot Active Layer (PbS / CdSe)',
      'L4: Hole Transport Layer (MoO₃ / Spiro-OMeTAD / EDT-PbS)',
      'L5: Back Metal Contact (Au / Ag)',
    ],
    correctIndex: 0,
    explanation:
      'The n-type Electron Transport Layer (ZnO or TiO₂) aligns its conduction band with the QDs to extract electrons rapidly while its deep valence band blocks holes from reaching the top contact.',
  },
  {
    id: 5,
    question:
      'Why does Layer 4 (HTL: MoO₃ / Spiro-OMeTAD / EDT-PbS) sit between the QD active layer and the Au/Ag back contact?',
    options: [
      'To maximize optical reflection at the top surface.',
      'To increase the series resistance of the device.',
      'To selectively extract holes toward the metal anode and prevent electron recombination at the back contact.',
      'To convert ultraviolet photons into heat.',
    ],
    correctIndex: 2,
    explanation:
      'The Hole Transport Layer (HTL) establishes an energetic barrier for electrons while providing an ohmic pathway for holes to drift downward to the Au/Ag back contact, suppressing interfacial recombination.',
  },
  {
    id: 6,
    question:
      'How is the optical absorption onset wavelength λ_onset (in nm) related to the effective band gap E_g (in eV)?',
    options: [
      'λ_onset ≈ 1240 × E_g',
      'λ_onset ≈ 1240 / E_g',
      'λ_onset ≈ E_g / 1240',
      'λ_onset ≈ √(1240 × E_g)',
    ],
    correctIndex: 1,
    explanation:
      'Using E = hc/λ with hc ≈ 1240 eV·nm, the longest wavelength photon capable of exciting an electron across the band gap is λ_onset (nm) ≈ 1240 / E_g (eV).',
  },
  {
    id: 7,
    question:
      'In a dark J–V measurement (Irradiance = 0 W/m²), a well-fabricated Quantum Dot Solar Cell behaves primarily like:',
    options: [
      'A linear ohmic resistor passing identical current in both forward and reverse bias.',
      'An ideal constant-current source.',
      'A rectifying p-n / p-i-n diode with minimal reverse leakage and exponential forward turn-on.',
      'An open circuit with zero current at all applied voltages.',
    ],
    correctIndex: 2,
    explanation:
      'In the dark (J_ph = 0), the solar cell follows the Shockley diode equation J(V) = J₀[exp(qV/nkT) - 1] + V/R_sh, exhibiting strong rectification.',
  },
  {
    id: 8,
    question:
      'Which statement correctly defines the Open-Circuit Voltage (V_oc) of a solar cell under illumination?',
    options: [
      'The voltage measured when the solar cell terminals are shorted together (V = 0).',
      'The maximum voltage at which net external current density J equals zero.',
      'The applied bias voltage that produces maximum power output.',
      'The breakdown voltage under reverse bias in the dark.',
    ],
    correctIndex: 1,
    explanation:
      'Open-circuit voltage V_oc is the potential across the illuminated device when no external current flows (J = 0), where photogenerated current balances forward recombination current.',
  },
  {
    id: 9,
    question:
      'What physical phenomenon in Quantum Dots allows a single high-energy photon (hν ≥ 2 E_g) to generate two or more electron-hole pairs?',
    options: [
      'Thermionic emission',
      'Multiple Exciton Generation (MEG)',
      'Franz-Keldysh tunneling',
      'Piezoelectric polarization',
    ],
    correctIndex: 1,
    explanation:
      'Multiple Exciton Generation (MEG) occurs via impact ionization when excess photon energy (hν ≥ 2E_g) creates additional excitons instead of dissipating purely as lattice heat (phonons).',
  },
  {
    id: 10,
    question:
      'What does the Short-Circuit Current Density (J_sc) represent on an illuminated J–V curve?',
    options: [
      'The current density flowing through the device at zero applied voltage (V = 0).',
      'The dark saturation current density J₀.',
      'The ratio of maximum power to incident solar irradiance.',
      'The minimum current density recorded at V = V_oc.',
    ],
    correctIndex: 0,
    explanation:
      'Short-circuit current density J_sc is the photogenerated current per unit active area extracted when the cell terminals are shorted (V = 0 V).',
  },
];

export const POSTTEST_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question:
      'A PbS Quantum Dot Solar Cell under 1 Sun illumination (1000 W/m² = 100 mW/cm²) exhibits J_sc = 24.0 mA/cm², V_oc = 0.65 V, and maximum power point (J_mp = 20.0 mA/cm², V_mp = 0.52 V). What is its Fill Factor (FF)?',
    options: ['58.5%', '66.7%', '72.0%', '80.0%'],
    correctIndex: 1,
    explanation:
      'FF = (J_mp × V_mp) / (J_sc × V_oc) = (20.0 × 0.52) / (24.0 × 0.65) = 10.4 / 15.6 = 0.6667 = 66.7%.',
  },
  {
    id: 2,
    question:
      'Using the same QDSC parameters from Question 1 (P_max = 10.4 mW/cm² at P_in = 100 mW/cm²), what is the Power Conversion Efficiency (η)?',
    options: ['6.67%', '10.4%', '15.6%', '20.0%'],
    correctIndex: 1,
    explanation:
      'η = (P_max / P_in) × 100% = (10.4 mW/cm² / 100 mW/cm²) × 100% = 10.4%.',
  },
  {
    id: 3,
    question:
      'When you decrease the diameter of CdSe quantum dots in the simulation from 6.0 nm to 3.0 nm, how do E_g, V_oc, and J_sc typically change under 1 Sun illumination?',
    options: [
      'E_g increases, V_oc increases, and J_sc decreases.',
      'E_g decreases, V_oc decreases, and J_sc increases.',
      'E_g increases, V_oc decreases, and J_sc increases.',
      'E_g, V_oc, and J_sc all increase simultaneously without limit.',
    ],
    correctIndex: 0,
    explanation:
      'Smaller QD diameter strengthens quantum confinement, increasing E_g. A larger band gap permits a higher quasi-Fermi level splitting (higher V_oc) but cuts off longer-wavelength photons, reducing J_sc.',
  },
  {
    id: 4,
    question:
      'A QDSC active layer is tuned to have an effective band gap of E_g = 1.24 eV. At approximately what wavelength does its EQE spectrum drop sharply toward zero?',
    options: ['620 nm', '850 nm', '1000 nm', '1240 nm'],
    correctIndex: 2,
    explanation:
      'λ_onset ≈ 1240 / E_g = 1240 / 1.24 = 1000 nm. Photons with λ > 1000 nm lack sufficient energy to bridge the 1.24 eV band gap.',
  },
  {
    id: 5,
    question:
      'If parasitic series resistance (R_s) in the ITO/wire contacts increases significantly while shunt resistance (R_sh) remains high, which J–V curve distortion is most prominent?',
    options: [
      'V_oc drops by half while J_sc doubles.',
      'The slope of the J–V curve near V_oc flattens, lowering the Fill Factor (FF).',
      'The EQE spectrum shifts toward the ultraviolet.',
      'Reverse bias dark leakage becomes infinite.',
    ],
    correctIndex: 1,
    explanation:
      'Series resistance causes an ohmic voltage drop J·R_s, reducing the slope |dJ/dV| near V_oc and rounding the knee of the J–V curve, which directly degrades FF.',
  },
  {
    id: 6,
    question:
      'A poor-quality QD film develops pinholes allowing partial electrical shorts between ETL and HTL, drastically lowering the shunt resistance (R_sh). What happens to the J–V curve?',
    options: [
      'A steep downward slope appears near V = 0 (J_sc region), reducing FF and V_oc.',
      'The band gap E_g increases by 0.5 eV.',
      'Fill Factor increases above 90%.',
      'Only the EQE above 1200 nm is affected.',
    ],
    correctIndex: 0,
    explanation:
      'Low shunt resistance provides an alternate leakage current path V/R_sh across the junction, creating a noticeable slope in the flat plateau near V = 0 and lowering both FF and V_oc.',
  },
  {
    id: 7,
    question:
      'Comparing two QDSC materials at the same 4.0 nm dot diameter: PbS has E_g ≈ 1.15 eV whereas CdSe has E_g ≈ 2.05 eV. Why does PbS achieve a significantly higher J_sc under AM 1.5G?',
    options: [
      'PbS absorbs both visible and near-infrared photons up to ~1078 nm, whereas CdSe only harvests photons shorter than ~605 nm.',
      'CdSe has zero absorption coefficient in the visible range.',
      'PbS has a much larger series resistance than CdSe.',
      'AM 1.5G solar spectrum contains no photons below 600 nm.',
    ],
    correctIndex: 0,
    explanation:
      'A narrower band gap (1.15 eV) captures a much wider fraction of the AM 1.5G solar photon flux (including red and NIR photons), yielding substantially higher J_sc.',
  },
  {
    id: 8,
    question:
      'If solar irradiance is reduced from 1000 W/m² (1 Sun) to 500 W/m² (0.5 Sun), how does J_sc respond ideally (neglecting severe trapping)?',
    options: [
      'J_sc remains completely unchanged.',
      'J_sc drops to roughly half of its 1-Sun value because photogeneration scales linearly with photon flux.',
      'J_sc drops by a factor of 4.',
      'J_sc increases due to reduced heating.',
    ],
    correctIndex: 1,
    explanation:
      'Photogenerated current J_ph is directly proportional to incident photon flux, so halving irradiance from 1000 to 500 W/m² halves J_sc (while V_oc decreases only logarithmically).',
  },
  {
    id: 9,
    question:
      'On an EQE vs. Wavelength plot, why does the EQE typically roll off below ~360 nm even though UV photons have energy hν >> E_g?',
    options: [
      'Quantum dots cannot absorb ultraviolet light.',
      'Parasitic optical absorption in the glass substrate and ITO/FTO + ZnO/TiO₂ front layers prevents UV photons from reaching the QD active layer.',
      'UV photons induce reverse bias breakdown.',
      'The Au back contact absorbs UV light before it enters the top contact.',
    ],
    correctIndex: 1,
    explanation:
      'The glass/ITO/TiO₂ front stack absorbs photons above its own band gap (~3.2–3.7 eV, λ < 360 nm), causing a short-wavelength EQE drop before photons reach the QD absorber.',
  },
  {
    id: 10,
    question:
      'A QDSC yields J_sc = 18.0 mA/cm², V_oc = 0.78 V, and FF = 70.0% at 1000 W/m² irradiance. Calculate its maximum power output P_max and efficiency η.',
    options: [
      'P_max = 9.83 mW/cm², η = 9.83%',
      'P_max = 14.04 mW/cm², η = 14.04%',
      'P_max = 7.80 mW/cm², η = 7.80%',
      'P_max = 11.20 mW/cm², η = 11.20%',
    ],
    correctIndex: 0,
    explanation:
      'P_max = J_sc × V_oc × FF = 18.0 × 0.78 × 0.70 = 9.828 mW/cm². Since P_in = 100 mW/cm² (1000 W/m²), η = (9.828 / 100) × 100% = 9.83%.',
  },
];

export const PROCEDURE_STEPS = [
  {
    step: 1,
    title: 'Enter the 3D Simulation Workspace',
    detail:
      'Navigate to the Simulation tab. Optionally toggle the "Full Screen 3D" button in the top-left of the dark 3D viewport for an expanded view, and use the camera presets (Default 3D View, Solar Cell, Bulb & Wires, Top Down) or mouse drag/scroll to inspect the apparatus.',
  },
  {
    step: 2,
    title: 'Select & Configure the 5-Layer Quantum Dot Solar Cell',
    detail:
      'Click the 5-Layer QDSC Stack directly in the 3D scene (or in the Lab Objects / Apparatus Selection toolbar) until its badge reads "Selected". Choose a QD material (PbS, CdSe, or CdTe) and adjust the Quantum Dot Diameter slider (2.5 nm to 6.5 nm). Observe the QD spheres changing size and luminescence color inside Layer 3 while Eg and λ_onset update.',
  },
  {
    step: 3,
    title: 'Select Connecting Wires & Load Bulb / SMU',
    detail:
      'Click the Top & Bottom Connecting Wires and the Load Bulb & Source-Measure Unit (SMU) in the 3D scene or Apparatus toolbar. Confirm both show a cyan/gold selection outline and "Selected" status so the closed external circuit and bias sweep instrumentation are ready.',
  },
  {
    step: 4,
    title: 'Select Solar Simulator & Run Dark J–V Sweep (0 Sun)',
    detail:
      'Select the Sun / Solar Simulator and the Monochromator / EQE Sensor. Keep Solar Irradiance at 0 W/m² (Dark). Click "Run Auto J-V Sweep" to trace the dark diode rectification curve in the J–V graph below the viewport.',
  },
  {
    step: 5,
    title: 'Turn On Illumination (1 Sun, AM 1.5G) & Observe Carrier Dynamics',
    detail:
      'Click "1 Sun (AM 1.5G)" or drag Solar Irradiance to 1000 W/m². Observe golden photon particles streaming from the Sun onto the QDSC, blue electrons (e⁻) drifting upward to ITO, red holes (h⁺) drifting downward to Au/Ag, orange/yellow external current (I) flowing through the wires, and the load bulb glowing brightly.',
  },
  {
    step: 6,
    title: 'Analyze J–V, P–V & EQE(λ) Curves and Record Reading',
    detail:
      'Click "Run Auto J-V Sweep" under illumination (and test Applied Bias Voltage from -0.2 V to +1.0 V). Inspect the calculated J_sc, V_oc, P_max, FF, and η metric cards along with the J–V, P–V, and EQE(λ) plots. Click "Record Reading" to log the run into the Observation Table.',
  },
  {
    step: 7,
    title: 'Compare Multiple QD Diameters & Print Lab Report',
    detail:
      'Repeat the characterization for at least two more QD diameters (e.g., 3.0 nm, 4.5 nm, and 6.0 nm) and compare how band gap tuning shifts J_sc, V_oc, η, and the EQE blue-shift. Export CSV or click "Print Experiment & Readings" to generate a clean printable laboratory report.',
  },
];

export interface ReferenceItem {
  citation: string;
  note: string;
  url?: string;
  linkLabel?: string;
}

export interface ReferenceCategory {
  category: string;
  items: ReferenceItem[];
}

export const REFERENCES_LIST: ReferenceCategory[] = [
  {
    category: 'Foundational Quantum Confinement & QDSC Papers',
    items: [
      {
        citation:
          'Brus, L. E. (1984). "Electron–electron and electron–hole interactions in small semiconductor crystallites: The size dependence of the lowest excited electronic state." Journal of Chemical Physics, 80(9), 4403–4409.',
        note: 'Original derivation of the size-dependent quantum confinement (Brus) equation.',
        url: 'https://doi.org/10.1063/1.447218',
        linkLabel: 'AIP Journal of Chemical Physics — Official DOI (10.1063/1.447218)',
      },
      {
        citation:
          'Nozik, A. J. (2002). "Quantum dot solar cells." Physica E: Low-dimensional Systems and Nanostructures, 14(1–2), 115–120.',
        note: 'Seminal overview of carrier multiplication (MEG) and quantum dot photovoltaic concepts.',
        url: 'https://www.osti.gov/biblio/15000032',
        linkLabel: 'OSTI / NREL Open-Access Preprint (OSTI ID: 15000032)',
      },
      {
        citation:
          'Carey, G. H., Abdelhady, A. L., Ning, Z., Thon, S. M., Bakr, O. M., & Sargent, E. H. (2015). "Colloidal Quantum Dot Solar Cells." Chemical Reviews, 115(23), 12732–12763.',
        note: 'Comprehensive review of PbS/CdSe colloidal QDSC device architectures, ligand exchange, and ETL/HTL engineering.',
        url: 'https://doi.org/10.1021/acs.chemrev.5b00063',
        linkLabel: 'ACS Chemical Reviews — Official DOI (10.1021/acs.chemrev.5b00063)',
      },
      {
        citation:
          'Kamat, P. V. (2008). "Quantum Dot Solar Cells. Semiconductor Nanocrystals as Light Harvesters." Journal of Physical Chemistry C, 112(48), 18737–18753.',
        note: 'Detailed analysis of exciton dissociation, charge injection into TiO₂/ZnO, and interfacial recombination.',
        url: 'https://doi.org/10.1021/jp806791s',
        linkLabel: 'ACS J. Phys. Chem. C — Official DOI (10.1021/jp806791s)',
      },
      {
        citation:
          'Salama, H. (2022). "Quantum Dot Solar Cells." arXiv preprint arXiv:2211.06898.',
        note: 'Open-access overview of quantum dot superlattices, intermediate-band solar cells, and band-alignment strategies.',
        url: 'https://arxiv.org/abs/2211.06898',
        linkLabel: 'arXiv Open-Access Preprint (arXiv:2211.06898)',
      },
    ],
  },
  {
    category: 'Textbooks & Characterization Standards',
    items: [
      {
        citation:
          'Nelson, J. (2003). The Physics of Solar Cells. Imperial College Press, London.',
        note: 'Standard reference for single-diode J–V modeling, series/shunt resistance losses, and photovoltaic metrics. (Print / Library Textbook Reference)',
        url: 'https://www.worldscientific.com/worldscibooks/10.1142/p276',
        linkLabel: 'World Scientific / Imperial College Press Official Companion Page',
      },
      {
        citation:
          'Würfel, P., & Würfel, U. (2016). Physics of Solar Cells: From Basic Principles to Advanced Concepts (3rd ed.). Wiley-VCH.',
        note: 'Thermodynamic limits, Shockley–Queisser efficiency, and quasi-Fermi level splitting. (Print / Library Textbook Reference)',
      },
      {
        citation:
          'National Renewable Energy Laboratory (NREL). Best Research-Cell Efficiency Chart & Standard AM 1.5G (IEC 60904-3) Photovoltaic Testing Protocols.',
        note: 'Industry standard spectral irradiance (1000 W/m²) and J–V / EQE characterization guidelines.',
        url: 'https://www.nrel.gov/pv/cell-efficiency.html',
        linkLabel: 'NREL Best Research-Cell Efficiency Chart (Free Online)',
      },
      {
        citation:
          'National Renewable Energy Laboratory (NREL). Reference Air Mass 1.5 Spectra (ASTM G-173-03 / IEC 60904-3).',
        note: 'Standardized terrestrial AM 1.5G and AM 1.5D spectral irradiance datasets for solar cell calibration.',
        url: 'https://www.nrel.gov/grid/solar-resource/spectra-am1.5.html',
        linkLabel: 'NREL AM 1.5 Reference Spectra (Free Dataset)',
      },
    ],
  },
  {
    category: 'Open-Access Online Courses & Virtual Labs',
    items: [
      {
        citation:
          'NPTEL (IIT Kanpur & IIT Roorkee). Solar Photovoltaics: Principles, Technologies & Materials / Fundamentals, Technology and Applications.',
        note: 'Free IIT video lectures and notes covering p–n junctions, dark/illuminated J–V characterization, and third-generation PV.',
        url: 'https://archive.nptel.ac.in/courses/',
        linkLabel: 'NPTEL Course Archive (Free Video Lectures & Notes)',
      },
      {
        citation:
          'Buonassisi, T. (2013). MIT OpenCourseWare 2.627: Fundamentals of Photovoltaics. Massachusetts Institute of Technology.',
        note: 'Open-access MIT lecture notes on carrier excitation, separation, loss mechanisms, and emerging photovoltaic architectures.',
        url: 'https://ocw.mit.edu/courses/2-627-fundamentals-of-photovoltaics-fall-2013/',
        linkLabel: 'MIT OpenCourseWare — 2.627 Fundamentals of Photovoltaics',
      },
      {
        citation:
          'Honsberg, C. B., & Bowden, S. G. PVEducation (PVCDROM): Photovoltaic Devices, Band Gap, J–V Curves & Quantum Efficiency.',
        note: 'Interactive open-access online textbook explaining solar cell physics, IQE/EQE, and series/shunt resistance.',
        url: 'https://www.pveducation.org/',
        linkLabel: 'PVEducation.org — Free Interactive Photovoltaics Resource',
      },
      {
        citation:
          'Virtual Labs (An MoE, Govt. of India Initiative). Physical Sciences — Energy Band Gap & Solar Cell Characteristics.',
        note: 'Official Indian Ministry of Education Virtual Labs portal hosting semiconductor and photovoltaic experiments.',
        url: 'https://vlab.co.in/',
        linkLabel: 'Virtual Labs Official Portal (vlab.co.in)',
      },
    ],
  },
];
