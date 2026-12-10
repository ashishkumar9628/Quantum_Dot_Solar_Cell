(function () {
  'use strict';

  /* ========================================================================
     1. SVG ICONS & HTML ESCAPE / MATH HELPERS
     ======================================================================== */
  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function tex(latex, display) {
    if (window.katex && typeof window.katex.renderToString === 'function') {
      try {
        var html = window.katex.renderToString(latex, {
          displayMode: Boolean(display),
          throwOnError: false,
          strict: false,
        });
        return display ? '<div class="math-display-box">' + html + '</div>' : html;
      } catch (e) {
        return '<code>' + esc(latex) + '</code>';
      }
    }
    return display
      ? '<div class="math-display-box"><code>' + esc(latex) + '</code></div>'
      : '<code>' + esc(latex) + '</code>';
  }

  function svgIcon(name, cls) {
    var c = cls || 'icon-16';
    var paths = {
      menu: '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>',
      x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
      target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
      layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
      check: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
      circle: '<circle cx="12" cy="12" r="10"/>',
      arrowRight: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
      alert: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
      sparkles: '<path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"/>',
      reset: '<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',
      grip: '<circle cx="9" cy="5" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="19" r="1"/>',
      lock: '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
      sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
      moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
      play: '<polygon points="5 3 19 12 5 21 5 3"/>',
      plus: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>',
      printer: '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
      download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
      trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
      bulb: '<path d="M9 18h6"/><path d="M10 22h4"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/>',
      book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
      extLink: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
      award: '<circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>',
      help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
      clipboard: '<rect x="8" y="2" width="8" height="4" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>',
      star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
      maximize: '<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/>',
      minimize: '<polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/>',
      move: '<polyline points="5 9 2 12 5 15"/><polyline points="9 5 12 2 15 5"/><polyline points="15 19 12 22 9 19"/><polyline points="19 9 22 12 19 15"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="12" y1="2" x2="12" y2="22"/>',
      pointer: '<path d="M14 4.1 12 6"/><path d="m5.1 8-2.9-.8"/><path d="m6 12-1.9 2"/><path d="M7.2 2.2 8 5.1"/><path d="M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z"/>',
      xCircle: '<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>',
      heart: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    };
    var extra = name === 'starFilled' ? 'fill="#facc15" stroke="#f59e0b"' : 'fill="none" stroke="currentColor"';
    var key = name === 'starFilled' ? 'star' : name;
    return (
      '<svg viewBox="0 0 24 24" class="' +
      c +
      '" ' +
      extra +
      ' stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      (paths[key] || '') +
      '</svg>'
    );
  }

  /* ========================================================================
     2. LAB CONTENT & DATA
     ======================================================================== */
  var LAB_TABS = [
    { id: 'aim', label: 'Aim' },
    { id: 'theory', label: 'Theory' },
    { id: 'pretest', label: 'Pretest' },
    { id: 'procedure', label: 'Procedure' },
    { id: 'simulation', label: 'Simulation' },
    { id: 'posttest', label: 'Posttest' },
    { id: 'references', label: 'References' },
    { id: 'feedback', label: 'Feedback' },
  ];

  var APPARATUS_ITEMS = [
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
      unlocks: 'Unlocks Load Resistance & Bias Voltage sliders, Auto J-V Sweep, and Record Reading.',
    },
    {
      id: 'eqe_sensor',
      shortName: 'Monochromator / EQE Sensor',
      fullName: 'Monochromator / Band-Gap & EQE Sensor',
      role: 'Scans monochromatic wavelengths (300–1400 nm) to measure External Quantum Efficiency and optical onset λ.',
      unlocks: 'Unlocks EQE(λ) spectral curve and optical band-gap onset readout.',
    },
  ];

  var PRETEST_QUESTIONS = [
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

  var POSTTEST_QUESTIONS = [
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

  var PROCEDURE_STEPS = [
    {
      step: 1,
      title: 'Enter the Empty 3D Lab Stage & Assemble Components',
      detail:
        'Navigate to the Simulation tab. Drag and drop (or click) each component from the Lab Components Palette onto the 3D workspace: Sun / Solar Simulator, 5-Layer QDSC Stack, Connecting Wires, Load Bulb & SMU, and Monochromator / EQE Sensor.',
    },
    {
      step: 2,
      title: 'Configure the 5-Layer Quantum Dot Solar Cell',
      detail:
        'Using the Quantum Dot Size / Bandgap control in the side panel, choose a QD material (PbS, CdSe, or CdTe) and tune the diameter (2.5 nm to 6.5 nm). Watch the quantum dot spheres inside Layer 3 update size and luminescence color dynamically.',
    },
    {
      step: 3,
      title: 'Verify Circuit & Run Dark J–V Sweep (0 Sun)',
      detail:
        'Ensure Connecting Wires and Load Bulb & SMU are placed on the stage. Keep Light Intensity at 0 W/m² (Dark) and click "Auto J-V Sweep" to trace the dark diode rectification curve in the J–V graph below.',
    },
    {
      step: 4,
      title: 'Turn On Illumination (1 Sun, AM 1.5G) & Observe Bright Bulb Glow',
      detail:
        'Click "1 Sun (1000)" or drag the Light Intensity slider to 1000 W/m². Observe golden photon particles hitting the cell, blue electrons (e⁻) drifting upward to ITO, red holes (h⁺) drifting downward to Au/Ag, orange external current (I) flowing through the wires, and the 3D Load Bulb glowing brightly.',
    },
    {
      step: 5,
      title: 'Vary Load Resistance (R_L) for Impedance Matching',
      detail:
        'Adjust the Load Resistance slider (5 to 200 Ω·cm²) in the side panel and watch how operating power P_load and the 3D bulb brightness peak near the Maximum Power Point (MPP).',
    },
    {
      step: 6,
      title: 'Inspect J–V, P–V & EQE(λ) Plots and Record Reading',
      detail:
        'Run "Auto J-V Sweep", switch the right chart tab to EQE(λ) to observe the optical onset wavelength λ₀, and click "Record Reading" to log the run into the Observation Table.',
    },
    {
      step: 7,
      title: 'Compare Multiple QD Sizes & Print Lab Report',
      detail:
        'Repeat for at least two more QD diameters (e.g., 3.0 nm, 4.5 nm, 6.0 nm), compare trends in the Observation Table, export CSV, or click "Print Experiment & Readings".',
    },
  ];

  var REFERENCES_LIST = [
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

  /* ========================================================================
     3. QDSC PHYSICS ENGINE
     ======================================================================== */
  var QD_MATERIALS = {
    PbS: {
      id: 'PbS',
      name: 'Lead Sulfide (PbS)',
      egBulk: 0.41,
      meEff: 0.085,
      mhEff: 0.085,
      epsR: 17.2,
      peakEQE: 0.84,
      ideality: 1.48,
      rsOhmCm2: 3.2,
      rshOhmCm2: 1450,
    },
    CdSe: {
      id: 'CdSe',
      name: 'Cadmium Selenide (CdSe)',
      egBulk: 1.74,
      meEff: 0.13,
      mhEff: 0.45,
      epsR: 10.2,
      peakEQE: 0.78,
      ideality: 1.55,
      rsOhmCm2: 3.8,
      rshOhmCm2: 1800,
    },
    CdTe: {
      id: 'CdTe',
      name: 'Cadmium Telluride (CdTe)',
      egBulk: 1.44,
      meEff: 0.1,
      mhEff: 0.4,
      epsR: 10.2,
      peakEQE: 0.81,
      ideality: 1.52,
      rsOhmCm2: 3.5,
      rshOhmCm2: 1650,
    },
  };

  function computeBrusBandGap(materialId, diameterNm) {
    var mat = QD_MATERIALS[materialId];
    var radiusNm = Math.max(0.8, diameterNm / 2);
    var kineticTerm = (0.37603 / (radiusNm * radiusNm)) * (1 / mat.meEff + 1 / mat.mhEff);
    var coulombTerm = 2.5718 / (mat.epsR * radiusNm);

    if (materialId === 'PbS') {
      var rawConf = Math.max(0.15, kineticTerm - coulombTerm);
      var eg = Math.sqrt(mat.egBulk * mat.egBulk + 2.0 * mat.egBulk * rawConf * 0.85) + 0.14;
      return Number(Math.min(1.75, Math.max(0.82, eg)).toFixed(3));
    }
    if (materialId === 'CdTe') {
      var egTe = mat.egBulk + 0.42 * kineticTerm - coulombTerm;
      return Number(Math.min(2.25, Math.max(1.48, egTe)).toFixed(3));
    }
    var egSe = mat.egBulk + 0.44 * kineticTerm - coulombTerm;
    return Number(Math.min(2.55, Math.max(1.82, egSe)).toFixed(3));
  }

  function getQDVisualColor(materialId, bandGapEv) {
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
    if (bandGapEv < 1.96) return { hex: '#dc2626', name: 'Ruby Red' };
    if (bandGapEv < 2.1) return { hex: '#f97316', name: 'Tangerine Orange' };
    if (bandGapEv < 2.26) return { hex: '#eab308', name: 'Golden Yellow' };
    return { hex: '#84cc16', name: 'Lime-Green' };
  }

  function computeMaxPhotocurrent(bandGapEv, peakEQE, irradianceWm2) {
    if (irradianceWm2 <= 0) return 0;
    var idealJmax = 68.5 * Math.exp(-0.78 * (bandGapEv - 0.65));
    var clampedIdeal = Math.max(4.5, Math.min(48.0, idealJmax));
    var jphOneSun = clampedIdeal * peakEQE * 0.78;
    return jphOneSun * (irradianceWm2 / 1000);
  }

  function solveSingleDiodeCurrent(V, Jph, J0, n, Rs, Rsh) {
    var Vt = 0.02585;
    var nVt = n * Vt;
    var J = Jph - J0 * (Math.exp(Math.min(36, V / nVt)) - 1) - (V * 1000) / Rsh;

    for (var iter = 0; iter < 14; iter++) {
      var Vj = V + J * 1e-3 * Rs;
      var expVal = Math.exp(Math.min(38, Vj / nVt));
      var f = J - Jph + J0 * (expVal - 1) + (Vj * 1000) / Rsh;
      var dfdJ = 1 + J0 * expVal * ((Rs * 1e-3) / nVt) + Rs / Rsh;
      var nextJ = J - f / dfdJ;
      if (Math.abs(nextJ - J) < 1e-7) {
        J = nextJ;
        break;
      }
      J = nextJ;
    }
    return J;
  }

  function simulateQDSC(materialId, diameterNm, irradianceWm2, appliedBiasV, loadResistanceOhmCm2) {
    var mat = QD_MATERIALS[materialId];
    var bandGapEv = computeBrusBandGap(materialId, diameterNm);
    var absorptionEdgeNm = Math.round(1240 / bandGapEv);
    var colorObj = getQDVisualColor(materialId, bandGapEv);

    var Vt = 0.02585;
    var targetVocAtOneSun = Math.min(0.95, Math.max(0.46, 0.72 * bandGapEv - 0.19));
    var jphOneSun = computeMaxPhotocurrent(bandGapEv, mat.peakEQE, 1000);
    var J0 = Math.max(1e-11, jphOneSun / (Math.exp(targetVocAtOneSun / (mat.ideality * Vt)) - 1));
    var Jph = computeMaxPhotocurrent(bandGapEv, mat.peakEQE, irradianceWm2);

    var jvCurve = [];
    var maxPower = 0;
    var vmp = 0;
    var jmp = 0;

    for (var vIdx = -20; vIdx <= 100; vIdx += 2) {
      var V = Number((vIdx / 100).toFixed(2));
      var jIllum = solveSingleDiodeCurrent(V, Jph, J0, mat.ideality, mat.rsOhmCm2, mat.rshOhmCm2);
      var jDark = solveSingleDiodeCurrent(V, 0, J0, mat.ideality, mat.rsOhmCm2, mat.rshOhmCm2);
      var power = V >= 0 && jIllum > 0 ? V * jIllum : 0;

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

    var jsc =
      irradianceWm2 > 0
        ? Math.max(0, solveSingleDiodeCurrent(0, Jph, J0, mat.ideality, mat.rsOhmCm2, mat.rshOhmCm2))
        : 0;

    var voc = 0;
    if (irradianceWm2 > 0 && jsc > 0.01) {
      var low = 0;
      var high = 1.2;
      for (var i = 0; i < 24; i++) {
        var mid = 0.5 * (low + high);
        var jMid = solveSingleDiodeCurrent(mid, Jph, J0, mat.ideality, mat.rsOhmCm2, mat.rshOhmCm2);
        if (jMid > 0) low = mid;
        else high = mid;
      }
      voc = 0.5 * (low + high);
    }

    if (irradianceWm2 > 0 && voc > 0.05) {
      var startV = Math.max(0, vmp - 0.03);
      var endV = Math.min(voc, vmp + 0.03);
      for (var k = 0; k <= 30; k++) {
        var vTest = startV + ((endV - startV) * k) / 30;
        var jTest = solveSingleDiodeCurrent(vTest, Jph, J0, mat.ideality, mat.rsOhmCm2, mat.rshOhmCm2);
        var pTest = vTest * jTest;
        if (pTest > maxPower) {
          maxPower = pTest;
          vmp = vTest;
          jmp = jTest;
        }
      }
    }

    var fillFactor = jsc > 0.05 && voc > 0.02 ? (maxPower / (jsc * voc)) * 100 : 0;
    var pinMwCm2 = irradianceWm2 / 10;
    var efficiency = pinMwCm2 > 0 ? (maxPower / pinMwCm2) * 100 : 0;

    var currentAtBias = solveSingleDiodeCurrent(
      appliedBiasV,
      Jph,
      J0,
      mat.ideality,
      mat.rsOhmCm2,
      mat.rshOhmCm2
    );
    var powerAtBias = appliedBiasV >= 0 && currentAtBias > 0 ? appliedBiasV * currentAtBias : 0;

    var loadVoltage = 0;
    var loadCurrent = 0;
    var loadPowerMwCm2 = 0;
    if (irradianceWm2 > 0 && voc > 0.01 && loadResistanceOhmCm2 > 0) {
      var lo = 0;
      var hi = voc;
      var rScale = loadResistanceOhmCm2 * 1e-3;
      for (var step = 0; step < 24; step++) {
        var midV = 0.5 * (lo + hi);
        var jCell = solveSingleDiodeCurrent(midV, Jph, J0, mat.ideality, mat.rsOhmCm2, mat.rshOhmCm2);
        var jLoad = midV / rScale;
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

    var eqeCurve = [];
    for (var wl = 300; wl <= 1400; wl += 20) {
      var uvTrans = 1 / (1 + Math.exp((345 - wl) / 14));
      var edgeBroadening = Math.max(24, absorptionEdgeNm * 0.038);
      var qdAbs = 1 / (1 + Math.exp((wl - absorptionEdgeNm) / edgeBroadening));
      var excitonicPeak =
        0.09 * Math.exp(-Math.pow((wl - absorptionEdgeNm * 0.88) / (edgeBroadening * 1.4), 2));
      var blueCollection = 0.88 + 0.12 * Math.exp(-Math.pow((wl - 520) / 280, 2));
      var eqeFrac = Math.min(0.95, (mat.peakEQE * blueCollection + excitonicPeak) * uvTrans * qdAbs);
      eqeCurve.push({
        wavelength: wl,
        eqe: Number((eqeFrac * 100).toFixed(2)),
      });
    }

    return {
      bandGapEv: bandGapEv,
      absorptionEdgeNm: absorptionEdgeNm,
      qdColorHex: colorObj.hex,
      qdColorName: colorObj.name,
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
      jvCurve: jvCurve,
      eqeCurve: eqeCurve,
    };
  }

  /* ========================================================================
     4. APPLICATION STATE
     ======================================================================== */
  var state = {
    activeTab: 'simulation',
    sidebarOpen: true,
    placedObjects: new Set(),
    selectedObjects: new Set(),
    draggingApparatus: null,
    material: 'PbS',
    qdDiameterNm: 4.2,
    irradianceWm2: 0,
    loadResistanceOhmCm2: 25,
    appliedBiasV: 0.0,
    isSweeping: false,
    sweepProgressV: null,
    rightChartTab: 'pv',
    activeCamera: 'default',
    showSunlightRays: true,
    showCarriers: true,
    showWireCurrent: true,
    show3DLabels: true,
    alertState: null,
    infoToast: null,
    observations: [],
    nextRunId: 1,
    quizState: {
      pretest: { selected: {}, checked: {}, submittedAll: false },
      posttest: { selected: {}, checked: {}, submittedAll: false },
    },
    feedback: {
      name: '',
      roll: '',
      uiRating: 5,
      vizRating: 5,
      easeRating: 5,
      comments: '',
      receipt: null,
    },
  };

  var toastTimer = null;
  var sweepTimer = null;
  var threeSceneController = null;

  function getMetrics() {
    return simulateQDSC(
      state.material,
      state.qdDiameterNm,
      state.irradianceWm2,
      state.appliedBiasV,
      state.loadResistanceOhmCm2
    );
  }

  function isReady(id) {
    return state.placedObjects.has(id) && state.selectedObjects.has(id);
  }

  /* ========================================================================
     5. PORTAL NAVIGATION & STATIC TAB RENDERERS
     ======================================================================== */
  function renderSidebar() {
    var nav = document.getElementById('sidebar-nav');
    var labelEl = document.getElementById('active-module-label');
    if (!nav) return;
    nav.innerHTML = LAB_TABS.map(function (t) {
      var active = state.activeTab === t.id;
      return (
        '<button type="button" class="sidebar-tab-btn ' +
        (active ? 'active' : '') +
        '" data-tab="' +
        t.id +
        '">' +
        esc(t.label) +
        '</button>'
      );
    }).join('');

    nav.querySelectorAll('.sidebar-tab-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchTab(btn.getAttribute('data-tab'));
      });
    });

    var activeObj = LAB_TABS.find(function (t) {
      return t.id === state.activeTab;
    });
    if (labelEl && activeObj) {
      labelEl.innerHTML = 'Experiment Module &bull; ' + esc(activeObj.label);
    }
  }

  function switchTab(tabId) {
    state.activeTab = tabId;
    renderSidebar();
    LAB_TABS.forEach(function (t) {
      var panel = document.getElementById('tab-' + t.id);
      if (panel) {
        if (t.id === tabId) panel.classList.remove('hidden');
        else panel.classList.add('hidden');
      }
    });
    if (tabId === 'simulation' && threeSceneController) {
      setTimeout(function () {
        threeSceneController.resize();
      }, 20);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderAimTab() {
    var container = document.getElementById('tab-aim');
    if (!container) return;
    var objectives = [
      'Assemble and select each 3D component of the QDSC characterization setup (Solar Simulator, 5-Layer QDSC stack, Connecting Wires, Load Bulb/SMU, and EQE Sensor).',
      'Observe how quantum dot diameter (2.5–6.5 nm) shifts the effective band gap (Eg) and optical absorption edge (λ).',
      'Visualize photon absorption, exciton dissociation, electron drift to the ITO top contact, hole drift to the metal back contact, and external current flow through the load bulb.',
      'Plot dark and illuminated J–V, P–V, and EQE(λ) curves and compute Jsc, Voc, FF, and power conversion efficiency (η).',
      'Record multiple experimental trials across QD sizes and print the complete laboratory report with observation readings.',
    ];

    container.innerHTML =
      '<div class="content-wrap">' +
      '  <div class="card">' +
      '    <div class="card-title-row">' +
      svgIcon('target', 'icon-20') +
      '      <h2>Aim of the Experiment</h2>' +
      '    </div>' +
      '    <p style="font-size:15px;color:#334155;margin:0;">To characterize a <strong>5-layer Quantum Dot Solar Cell (QDSC)</strong> in a 3D virtual environment by analyzing quantum-confinement band gap tuning, charge carrier transport (<em>e</em><sup>&minus;</sup> and <em>h</em><sup>+</sup>), dark and illuminated <em>J&ndash;V</em> characteristics, and photovoltaic performance parameters (<em>J<sub>sc</sub></em>, <em>V<sub>oc</sub></em>, <em>FF</em>, and <em>&eta;</em>).</p>' +
      '  </div>' +
      '  <div class="card">' +
      '    <div class="card-title-row" style="color:#f26522;">' +
      svgIcon('layers', 'icon-20') +
      '      <h3>Learning Objectives</h3>' +
      '    </div>' +
      '    <ul style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:12px;">' +
      objectives
        .map(function (obj) {
          return (
            '<li style="display:flex;align-items:flex-start;gap:10px;font-size:14px;color:#334155;">' +
            '<span style="color:#059669;margin-top:2px;">' +
            svgIcon('check', 'icon-18') +
            '</span>' +
            '<span>' +
            esc(obj) +
            '</span></li>'
          );
        })
        .join('') +
      '    </ul>' +
      '  </div>' +
      '  <div style="display:flex;flex-wrap:wrap;gap:12px;">' +
      '    <button type="button" class="btn btn-outline-teal" id="aim-go-theory">Read Theory ' +
      svgIcon('arrowRight', 'icon-16') +
      '</button>' +
      '    <button type="button" class="btn btn-primary" id="aim-go-sim">Launch 3D Simulation ' +
      svgIcon('arrowRight', 'icon-16') +
      '</button>' +
      '  </div>' +
      '</div>';

    document.getElementById('aim-go-theory').addEventListener('click', function () {
      switchTab('theory');
    });
    document.getElementById('aim-go-sim').addEventListener('click', function () {
      switchTab('simulation');
    });
  }

  function renderTheoryTab() {
    var container = document.getElementById('tab-theory');
    if (!container) return;

    var layers = [
      {
        cls: 'l1',
        code: 'L1',
        name: 'Top Transparent Conductive Oxide (ITO / FTO)',
        desc: 'Indium Tin Oxide (ITO) or Fluorine-doped Tin Oxide (FTO) is a wide-band-gap (Eg > 3.5 eV) degenerate semiconductor that transmits visible and near-infrared sunlight into the cell while collecting extracted electrons into the external circuit.',
      },
      {
        cls: 'l2',
        code: 'L2',
        name: 'Electron Transport Layer (ETL: ZnO or TiO₂)',
        desc: 'An n-type metal oxide semiconductor whose conduction band aligns favorably with the quantum dot LUMO/conduction state for rapid electron extraction, while its deep valence band blocks holes from reaching the top electrode.',
      },
      {
        cls: 'l3',
        code: 'L3',
        name: 'Quantum Dot Active Layer (PbS, CdSe, or CdTe QDs)',
        desc: 'Closely packed colloidal semiconductor nanocrystals (2.5–6.5 nm diameter) acting as the primary light-harvesting absorber. Quantum confinement enables continuous tuning of the band gap and absorption edge without changing chemical composition.',
      },
      {
        cls: 'l4',
        code: 'L4',
        name: 'Hole Transport Layer (HTL: MoO₃ / Spiro-OMeTAD / EDT-PbS)',
        desc: 'A p-type or high-work-function interfacial buffer that selectively extracts photogenerated holes toward the metal back electrode while creating an energetic barrier to block electrons and suppress interfacial recombination.',
      },
      {
        cls: 'l5',
        code: 'L5',
        name: 'Back Metal Contact (Au or Ag)',
        desc: 'A high-conductivity noble metal electrode (Gold or Silver) forming an ohmic hole-collecting back contact and reflecting unabsorbed photons back through the QD film for a second optical pass.',
      },
    ];

    container.innerHTML =
      '<div class="content-wrap">' +
      '  <section class="card">' +
      '    <h2 style="font-size:17px;color:#1e6b8c;margin:0 0 10px;">1. Device Architecture of a Quantum Dot Solar Cell</h2>' +
      '    <p style="font-size:14px;margin:0 0 14px;">A colloidal Quantum Dot Solar Cell (QDSC) typically adopts an inverted <em>n&ndash;i&ndash;p</em> or <em>p&ndash;i&ndash;n</em> planar heterojunction stack. Light enters from the top transparent conducting glass, generates bound electron&ndash;hole pairs (excitons) within the quantum dot absorber, and separates them via band-aligned carrier-selective transport layers:</p>' +
      layers
        .map(function (l) {
          return (
            '<div class="layer-card ' +
            l.cls +
            '"><div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;"><span class="layer-badge">' +
            l.code +
            '</span><strong style="font-size:14px;color:#0f172a;">' +
            esc(l.name) +
            '</strong></div><p style="margin:0;font-size:13px;color:#334155;">' +
            esc(l.desc) +
            '</p></div>'
          );
        })
        .join('') +
      '  </section>' +
      '  <section class="card">' +
      '    <h2 style="font-size:17px;color:#1e6b8c;margin:0 0 10px;">2. Quantum Confinement &amp; Size-Tunable Band Gap (Brus Equation)</h2>' +
      '    <p style="font-size:14px;margin:0 0 8px;">When the physical radius ' +
      tex('R') +
      ' of a semiconductor nanocrystal becomes smaller than its bulk Bohr exciton radius ' +
      tex('a_B') +
      ' (e.g., ' +
      tex('a_B \\approx 18\\text{ nm}') +
      ' for PbS and ' +
      tex('5.6\\text{ nm}') +
      ' for CdSe), the wavefunctions of the photogenerated electron and hole become spatially confined in all three dimensions. This breaks continuous energy bands into discrete, atom-like energy levels and widens the effective band gap ' +
      tex('E_g(R)') +
      ' as particle diameter shrinks (a <strong>blue-shift</strong> in optical absorption).</p>' +
      '    <p style="font-size:14px;margin:8px 0;">In the effective mass approximation, Louis Brus formulated the size-dependent band gap as:</p>' +
      tex(
        'E_g(R) = E_{g,\\text{bulk}} + \\frac{\\hbar^2 \\pi^2}{2 R^2}\\left(\\frac{1}{m_e^*} + \\frac{1}{m_h^*}\\right) - \\frac{1.786 e^2}{4\\pi \\varepsilon_0 \\varepsilon_r R}',
        true
      ) +
      '    <p style="font-size:14px;margin:0;">where ' +
      tex('E_{g,\\text{bulk}}') +
      ' is the bulk semiconductor band gap, ' +
      tex('m_e^*') +
      ' and ' +
      tex('m_h^*') +
      ' are the effective masses of electrons and holes, ' +
      tex('\\varepsilon_r') +
      ' is the relative permittivity, and the third term accounts for the attractive Coulomb interaction. The corresponding optical absorption cutoff wavelength is:</p>' +
      tex(
        '\\lambda_{\\text{onset}}(\\text{nm}) \\approx \\frac{hc}{E_g(\\text{eV})} \\approx \\frac{1240}{E_g(\\text{eV})}',
        true
      ) +
      '  </section>' +
      '  <section class="card">' +
      '    <h2 style="font-size:17px;color:#1e6b8c;margin:0 0 10px;">3. Carrier Generation, Transport &amp; Multiple Exciton Generation (MEG)</h2>' +
      '    <p style="font-size:14px;margin:0 0 10px;">When incident photons with energy ' +
      tex('h\\nu \\ge E_g(R)') +
      ' enter the QD active layer (L3), photons are absorbed to form electron&ndash;hole pairs. Driven by the built-in electric field across the ' +
      tex('\\text{ETL}/\\text{QD}/\\text{HTL}') +
      ' depletion region:</p>' +
      '    <ul style="padding-left:22px;margin:0;display:flex;flex-direction:column;gap:6px;font-size:14px;">' +
      '      <li><strong>Electrons (' +
      tex('e^-') +
      '):</strong> Inject into the ' +
      tex('\\text{ZnO/TiO}_2') +
      ' ETL (L2) and drift upward to the ITO/FTO top contact (L1).</li>' +
      '      <li><strong>Holes (' +
      tex('h^+') +
      '):</strong> Drift downward through the HTL (L4) to the ' +
      tex('\\text{Au/Ag}') +
      ' back contact (L5).</li>' +
      '      <li><strong>External Current (' +
      tex('I') +
      '):</strong> Flows through the external load bulb and SMU, delivering electrical power ' +
      tex('P = J \\cdot V') +
      '.</li>' +
      '      <li><strong>Multiple Exciton Generation (MEG):</strong> Because phonon cooling is slowed in discrete QD states (&ldquo;phonon bottleneck&rdquo;), a single high-energy UV/blue photon with ' +
      tex('h\\nu \\ge 2 E_g') +
      ' can generate two or more electron&ndash;hole pairs via impact ionization, offering a pathway to surpass the conventional Shockley&ndash;Queisser efficiency limit.</li>' +
      '    </ul>' +
      '  </section>' +
      '  <section class="card">' +
      '    <h2 style="font-size:17px;color:#1e6b8c;margin:0 0 10px;">4. Dark and Illuminated J&ndash;V Characteristics</h2>' +
      '    <p style="font-size:14px;margin:0;">The current density&ndash;voltage (' +
      tex('J\\text{--}V') +
      ') response of a practical QDSC is modeled by the single-diode equivalent circuit equation incorporating parasitic series resistance (' +
      tex('R_s') +
      ') and shunt resistance (' +
      tex('R_{sh}') +
      '):</p>' +
      tex(
        'J(V) = J_0\\left[\\exp\\left(\\frac{q(V + J R_s)}{n k_B T}\\right) - 1\\right] + \\frac{V + J R_s}{R_{sh}} - J_{ph}',
        true
      ) +
      '    <p style="font-size:14px;margin:0;">In the dark (' +
      tex('J_{ph} = 0') +
      '), the cell behaves as a rectifying diode with reverse saturation current density ' +
      tex('J_0') +
      ' and ideality factor ' +
      tex('n') +
      '. Under AM 1.5G illumination (' +
      tex('P_{\\text{in}} = 1000\\text{ W/m}^2 = 100\\text{ mW/cm}^2') +
      '), the photogenerated current ' +
      tex('J_{ph}') +
      ' shifts the curve into the power-producing quadrant.</p>' +
      '  </section>' +
      '  <section class="card">' +
      '    <h2 style="font-size:17px;color:#1e6b8c;margin:0 0 12px;">5. Photovoltaic Performance Parameters</h2>' +
      '    <div class="theory-grid-2">' +
      '      <div class="theory-subcard"><strong style="display:block;margin-bottom:4px;">Short-Circuit Current Density (J<sub>sc</sub>)</strong><p style="margin:0;font-size:12.5px;">Current density extracted at zero applied voltage (' +
      tex('V = 0') +
      '). Smaller-band-gap QDs absorb deeper into the infrared, yielding higher ' +
      tex('J_{sc}') +
      '.</p></div>' +
      '      <div class="theory-subcard"><strong style="display:block;margin-bottom:4px;">Open-Circuit Voltage (V<sub>oc</sub>)</strong><p style="margin:0;font-size:12.5px;">Potential across the cell when net current ' +
      tex('J = 0') +
      '. Scales proportionally with effective band gap ' +
      tex('E_g') +
      ' and quasi-Fermi level splitting.</p></div>' +
      '      <div class="theory-subcard"><strong style="display:block;margin-bottom:4px;">Fill Factor (FF)</strong><p style="margin:0 0 4px;font-size:12.5px;">Measures the &ldquo;squareness&rdquo; of the ' +
      tex('J\\text{--}V') +
      ' curve at the maximum power point ' +
      tex('(V_{mp}, J_{mp})') +
      ':</p>' +
      tex('FF = \\frac{J_{mp} V_{mp}}{J_{sc} V_{oc}}', true) +
      '</div>' +
      '      <div class="theory-subcard"><strong style="display:block;margin-bottom:4px;">Power Conversion Efficiency (&eta;)</strong><p style="margin:0 0 4px;font-size:12.5px;">Ratio of maximum electrical power output to incident solar irradiance ' +
      tex('P_{\\text{in}}') +
      ':</p>' +
      tex('\\eta = \\frac{J_{sc} \\cdot V_{oc} \\cdot FF}{P_{\\text{in}}} \\times 100\\%', true) +
      '</div>' +
      '    </div>' +
      '  </section>' +
      '  <section class="card">' +
      '    <h2 style="font-size:17px;color:#1e6b8c;margin:0 0 10px;">6. External Quantum Efficiency (EQE)</h2>' +
      '    <p style="font-size:14px;margin:0;">External Quantum Efficiency ' +
      tex('\\text{EQE}(\\lambda)') +
      ' quantifies the spectral sensitivity of the solar cell as the ratio of charge carriers collected at the electrodes to the number of incident photons at wavelength ' +
      tex('\\lambda') +
      ':</p>' +
      tex(
        '\\text{EQE}(\\lambda) = \\frac{\\text{Collected Electrons/sec}}{\\text{Incident Photons/sec}} = \\frac{J_{sc}(\\lambda)/q}{P_{\\text{in}}(\\lambda)/(hc/\\lambda)}',
        true
      ) +
      '    <p style="font-size:14px;margin:0;">Observing the long-wavelength drop-off in ' +
      tex('\\text{EQE}(\\lambda)') +
      ' directly verifies the quantum-confinement blue-shift as QD diameter decreases from ' +
      tex('6.5\\text{ nm}') +
      ' to ' +
      tex('2.5\\text{ nm}') +
      '.</p>' +
      '  </section>' +
      '</div>';
  }

  function renderQuizTab(tabKey) {
    var container = document.getElementById('tab-' + tabKey);
    if (!container) return;
    var isPre = tabKey === 'pretest';
    var questions = isPre ? PRETEST_QUESTIONS : POSTTEST_QUESTIONS;
    var qState = state.quizState[tabKey];

    var title = isPre
      ? 'Pretest — Quantum Confinement & QDSC Fundamentals'
      : 'Posttest — Quantitative J–V & EQE Analysis';
    var subtitle = isPre
      ? 'Evaluate your conceptual readiness before running the 3D Quantum Dot Solar Cell simulation (10 Questions).'
      : 'Test your analytical understanding of Fill Factor, Efficiency, Band-Gap Tuning, and EQE spectra (10 Questions).';
    var resetLabel = isPre ? 'Reset Pretest' : 'Reset Posttest';

    var answeredCount = Object.keys(qState.selected).length;
    var correctCount = questions.reduce(function (acc, q) {
      var isChecked = qState.submittedAll || qState.checked[q.id];
      if (isChecked && qState.selected[q.id] === q.correctIndex) return acc + 1;
      return acc;
    }, 0);

    var html =
      '<div class="content-wrap">' +
      '  <div class="quiz-sticky-bar">' +
      '    <div>' +
      '      <h2 style="margin:0;font-size:17px;color:#0f172a;">' +
      esc(title) +
      '</h2>' +
      '      <p style="margin:2px 0 0;font-size:12px;color:#64748b;">' +
      esc(subtitle) +
      '</p>' +
      '    </div>' +
      '    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;">' +
      '      <div style="display:inline-flex;align-items:center;gap:6px;border:1px solid rgba(30,107,140,0.3);background:#f0fdfa;border-radius:8px;padding:6px 12px;font-size:12px;">' +
      '        <span style="color:#1e6b8c;">' +
      svgIcon('award', 'icon-16') +
      '</span>' +
      '        <span>Score: <strong class="font-mono" style="font-size:13.5px;color:#1e6b8c;">' +
      correctCount +
      ' / ' +
      questions.length +
      '</strong></span>' +
      '      </div>' +
      '      <button type="button" class="btn btn-primary btn-sm" data-quiz-checkall="' +
      tabKey +
      '">Check All Answers (' +
      answeredCount +
      '/' +
      questions.length +
      ')</button>' +
      '      <button type="button" class="btn btn-outline btn-sm" data-quiz-reset="' +
      tabKey +
      '">' +
      svgIcon('reset', 'icon-14') +
      ' ' +
      esc(resetLabel) +
      '</button>' +
      '    </div>' +
      '  </div>';

    questions.forEach(function (q, qIdx) {
      var chosen = qState.selected[q.id];
      var isChecked = Boolean(qState.submittedAll || qState.checked[q.id]);
      var isCorrect = chosen === q.correctIndex;

      html +=
        '<div class="card" style="padding:18px 20px;">' +
        '  <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:12px;">' +
        '    <p style="margin:0;font-size:14px;font-weight:600;color:#0f172a;">' +
        '      <span style="display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:50%;background:rgba(30,107,140,0.12);color:#1e6b8c;font-size:12px;font-weight:700;margin-right:8px;">' +
        (qIdx + 1) +
        '</span>' +
        esc(q.question) +
        '    </p>' +
        (!isChecked && chosen !== undefined
          ? '<button type="button" class="btn btn-outline-teal btn-sm" data-quiz-check="' +
            tabKey +
            '" data-qid="' +
            q.id +
            '">Check Answer</button>'
          : '') +
        '  </div>' +
        '  <div style="display:flex;flex-direction:column;gap:8px;">';

      q.options.forEach(function (opt, optIdx) {
        var isSel = chosen === optIdx;
        var isRight = optIdx === q.correctIndex;
        var optCls = 'quiz-option';
        if (isChecked) {
          if (isRight) optCls += ' correct';
          else if (isSel && !isRight) optCls += ' wrong';
        } else if (isSel) {
          optCls += ' selected';
        }

        html +=
          '<label class="' +
          optCls +
          '">' +
          '<input type="radio" name="quiz-' +
          tabKey +
          '-' +
          q.id +
          '" value="' +
          optIdx +
          '" ' +
          (isSel ? 'checked' : '') +
          ' data-quiz-opt="' +
          tabKey +
          '" data-qid="' +
          q.id +
          '" style="margin-top:3px;accent-color:#1e6b8c;" />' +
          '<span style="flex:1;">' +
          esc(opt) +
          '</span>' +
          (isChecked && isRight
            ? '<span style="color:#059669;">' + svgIcon('check', 'icon-16') + '</span>'
            : '') +
          (isChecked && isSel && !isRight
            ? '<span style="color:#dc2626;">' + svgIcon('xCircle', 'icon-16') + '</span>'
            : '') +
          '</label>';
      });

      html += '</div>';

      if (isChecked) {
        var expCls = chosen === undefined ? 'unans' : isCorrect ? 'ok' : 'bad';
        var heading =
          chosen === undefined
            ? 'Unanswered — Correct Option: ' + String.fromCharCode(65 + q.correctIndex)
            : isCorrect
            ? 'Correct!'
            : 'Incorrect — Correct Option: ' + String.fromCharCode(65 + q.correctIndex);

        html +=
          '<div class="quiz-explain ' +
          expCls +
          '">' +
          '<div style="display:flex;align-items:center;gap:6px;font-weight:700;margin-bottom:2px;">' +
          svgIcon('help', 'icon-14') +
          '<span>' +
          esc(heading) +
          '</span></div>' +
          '<p style="margin:0;">' +
          esc(q.explanation) +
          '</p></div>';
      }

      html += '</div>';
    });

    html += '</div>';
    container.innerHTML = html;

    container.querySelectorAll('input[data-quiz-opt]').forEach(function (inp) {
      inp.addEventListener('change', function () {
        var qid = parseInt(inp.getAttribute('data-qid'), 10);
        qState.selected[qid] = parseInt(inp.value, 10);
        renderQuizTab(tabKey);
      });
    });

    container.querySelectorAll('button[data-quiz-check]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var qid = parseInt(btn.getAttribute('data-qid'), 10);
        qState.checked[qid] = true;
        renderQuizTab(tabKey);
      });
    });

    var checkAllBtn = container.querySelector('button[data-quiz-checkall]');
    if (checkAllBtn) {
      checkAllBtn.addEventListener('click', function () {
        questions.forEach(function (q) {
          qState.checked[q.id] = true;
        });
        qState.submittedAll = true;
        renderQuizTab(tabKey);
      });
    }

    var resetBtn = container.querySelector('button[data-quiz-reset]');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        qState.selected = {};
        qState.checked = {};
        qState.submittedAll = false;
        renderQuizTab(tabKey);
      });
    }
  }

  function renderProcedureTab() {
    var container = document.getElementById('tab-procedure');
    if (!container) return;

    container.innerHTML =
      '<div class="content-wrap">' +
      '  <div class="card">' +
      '    <div class="card-title-row">' +
      svgIcon('clipboard', 'icon-20') +
      '      <h2>Step-by-Step Experimental Procedure</h2>' +
      '    </div>' +
      '    <p style="font-size:13.5px;color:#475569;margin:0 0 18px;">Follow the 7 sequential steps below inside the 3D Virtual Lab Simulation to assemble the apparatus, verify dark and illuminated J&ndash;V behavior, observe quantum-confinement blue-shifts, and print your experimental report.</p>' +
      '    <div style="display:flex;flex-direction:column;gap:12px;">' +
      PROCEDURE_STEPS.map(function (item) {
        return (
          '<div class="step-card">' +
          '<div class="step-num">' +
          item.step +
          '</div>' +
          '<div><h3 style="margin:0;font-size:14px;color:#0f172a;">' +
          esc(item.title) +
          '</h3><p style="margin:4px 0 0;font-size:13px;color:#334155;">' +
          esc(item.detail) +
          '</p></div></div>'
        );
      }).join('') +
      '    </div>' +
      '  </div>' +
      '  <div style="display:flex;justify-content:flex-end;">' +
      '    <button type="button" class="btn btn-orange" id="proc-go-sim">Proceed to 3D Simulation ' +
      svgIcon('arrowRight', 'icon-16') +
      '</button>' +
      '  </div>' +
      '</div>';

    document.getElementById('proc-go-sim').addEventListener('click', function () {
      switchTab('simulation');
    });
  }

  function renderReferencesTab() {
    var container = document.getElementById('tab-references');
    if (!container) return;

    var html =
      '<div class="content-wrap">' +
      '  <div class="card">' +
      '    <div class="card-title-row">' +
      svgIcon('book', 'icon-20') +
      '      <h2>Academic References &amp; Further Reading</h2>' +
      '    </div>';

    REFERENCES_LIST.forEach(function (group) {
      html += '<div style="margin-top:18px;"><h3 class="ref-cat-title">' + esc(group.category) + '</h3>';
      group.items.forEach(function (ref) {
        html +=
          '<div class="ref-item">' +
          '  <p style="margin:0;font-size:13.5px;font-weight:500;color:#0f172a;">' +
          esc(ref.citation) +
          '</p>' +
          '  <p style="margin:4px 0 0;font-size:12px;color:#475569;">' +
          esc(ref.note) +
          '</p>' +
          (ref.url
            ? '<a class="ref-link" href="' +
              esc(ref.url) +
              '" target="_blank" rel="noopener noreferrer"><span>' +
              esc(ref.linkLabel || ref.url) +
              '</span> ' +
              svgIcon('extLink', 'icon-14') +
              '</a>'
            : '<p style="margin:6px 0 0;font-size:12px;font-style:italic;color:#94a3b8;">Print / Library reference (free online link not available)</p>') +
          '</div>';
      });
      html += '</div>';
    });

    html += '</div></div>';
    container.innerHTML = html;
  }

  function renderFeedbackTab() {
    var container = document.getElementById('tab-feedback');
    if (!container) return;
    var fb = state.feedback;

    if (fb.receipt) {
      container.innerHTML =
        '<div class="content-wrap" style="max-width:740px;">' +
        '  <div class="card">' +
        '    <div class="card-title-row">' +
        svgIcon('heart', 'icon-20') +
        '      <h2>Virtual Labs Student Feedback</h2>' +
        '    </div>' +
        '    <div style="border:1px solid #6ee7b7;background:#ecfdf5;border-radius:12px;padding:20px;">' +
        '      <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px;">' +
        '        <span style="color:#059669;">' +
        svgIcon('check', 'icon-20') +
        '</span>' +
        '        <div><strong style="font-size:15px;color:#064e3b;">Feedback Submitted Successfully!</strong><div style="font-size:12px;color:#047857;">Thank you for evaluating this Virtual Labs experiment module.</div></div>' +
        '      </div>' +
        '      <div class="theory-grid-2" style="background:#fff;border:1px solid #a7f3d0;border-radius:8px;padding:12px;font-size:12px;margin-bottom:14px;">' +
        '        <div><span style="color:#64748b;">Receipt ID:</span><div class="font-mono" style="font-weight:700;">' +
        esc(fb.receipt.id) +
        '</div></div>' +
        '        <div><span style="color:#64748b;">Timestamp:</span><div>' +
        esc(fb.receipt.submittedAt) +
        '</div></div>' +
        '        <div><span style="color:#64748b;">Student Name:</span><div>' +
        esc(fb.receipt.name) +
        '</div></div>' +
        '        <div><span style="color:#64748b;">Roll Number:</span><div>' +
        esc(fb.receipt.roll) +
        '</div></div>' +
        '        <div><span style="color:#64748b;">Average Rating:</span><div class="font-mono" style="font-weight:700;color:#d97706;">' +
        esc(fb.receipt.avgRating) +
        ' / 5.0</div></div>' +
        '      </div>' +
        '      <button type="button" class="btn btn-primary btn-sm" id="fb-another">Submit Another Response</button>' +
        '    </div>' +
        '  </div>' +
        '</div>';

      document.getElementById('fb-another').addEventListener('click', function () {
        fb.receipt = null;
        fb.name = '';
        fb.roll = '';
        fb.comments = '';
        fb.uiRating = 5;
        fb.vizRating = 5;
        fb.easeRating = 5;
        renderFeedbackTab();
      });
      return;
    }

    function starRowHtml(label, key, val) {
      var stars = '';
      for (var s = 1; s <= 5; s++) {
        stars +=
          '<button type="button" class="star-btn ' +
          (s <= val ? 'lit' : '') +
          '" data-star-key="' +
          key +
          '" data-star-val="' +
          s +
          '" aria-label="Rate ' +
          s +
          ' stars">' +
          svgIcon(s <= val ? 'starFilled' : 'star', 'icon-20') +
          '</button>';
      }
      return (
        '<div class="star-row">' +
        '<span style="font-size:13.5px;font-weight:500;">' +
        esc(label) +
        '</span>' +
        '<div style="display:flex;align-items:center;gap:4px;">' +
        stars +
        '<span class="font-mono" style="margin-left:8px;font-size:12px;font-weight:700;color:#475569;">' +
        val +
        '/5</span></div></div>'
      );
    }

    container.innerHTML =
      '<div class="content-wrap" style="max-width:740px;">' +
      '  <div class="card">' +
      '    <div class="card-title-row">' +
      svgIcon('heart', 'icon-20') +
      '      <h2>Virtual Labs Student Feedback</h2>' +
      '    </div>' +
      '    <p style="font-size:13.5px;color:#475569;margin:0 0 16px;">Help us improve the <strong>Characterization of Quantum Dot Solar Cell</strong> virtual laboratory by sharing your experience.</p>' +
      '    <form id="feedback-form" style="display:flex;flex-direction:column;gap:14px;">' +
      '      <div class="theory-grid-2">' +
      '        <div><label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px;">Student Name (Optional)</label><input id="fb-name" class="input-field" type="text" value="' +
      esc(fb.name) +
      '" placeholder="e.g., Aarav Sharma" /></div>' +
      '        <div><label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px;">Roll Number / ID (Optional)</label><input id="fb-roll" class="input-field" type="text" value="' +
      esc(fb.roll) +
      '" placeholder="e.g., 24PHY1042" /></div>' +
      '      </div>' +
      starRowHtml('UI Clarity & Layout', 'uiRating', fb.uiRating) +
      starRowHtml('3D Visualization & Carrier Animation', 'vizRating', fb.vizRating) +
      starRowHtml('Ease of Use & Experiment Workflow', 'easeRating', fb.easeRating) +
      '      <div><label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px;">Comments / Suggestions</label><textarea id="fb-comments" rows="4" class="input-field" placeholder="Share what worked well or what could be improved...">' +
      esc(fb.comments) +
      '</textarea></div>' +
      '      <div><button type="submit" class="btn btn-orange">Submit Feedback</button></div>' +
      '    </form>' +
      '  </div>' +
      '</div>';

    container.querySelectorAll('button[data-star-key]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-star-key');
        var val = parseInt(btn.getAttribute('data-star-val'), 10);
        fb.name = document.getElementById('fb-name').value;
        fb.roll = document.getElementById('fb-roll').value;
        fb.comments = document.getElementById('fb-comments').value;
        fb[key] = val;
        renderFeedbackTab();
      });
    });

    document.getElementById('feedback-form').addEventListener('submit', function (e) {
      e.preventDefault();
      fb.name = document.getElementById('fb-name').value;
      fb.roll = document.getElementById('fb-roll').value;
      fb.comments = document.getElementById('fb-comments').value;
      var avg = ((fb.uiRating + fb.vizRating + fb.easeRating) / 3).toFixed(1);
      fb.receipt = {
        id: 'VL-QDSC-' + Math.floor(100000 + Math.random() * 900000),
        submittedAt: new Date().toLocaleString(),
        name: fb.name.trim() || 'Anonymous Learner',
        roll: fb.roll.trim() || 'N/A',
        avgRating: avg,
      };
      renderFeedbackTab();
    });
  }

  /* ========================================================================
     6. INTERACTIVE SVG CHART RENDERERS (J-V, P-V, EQE)
     ======================================================================== */
  function renderJVChart(metrics) {
    var wrap = document.getElementById('jv-chart-wrap');
    if (!wrap) return;
    var W = Math.max(320, wrap.clientWidth || 520);
    var H = 285;
    var pad = { top: 26, right: 20, bottom: 38, left: 48 };
    var cw = W - pad.left - pad.right;
    var ch = H - pad.top - pad.bottom;

    var xMin = -0.2, xMax = 1.0;
    var yMin = -25, yMax = 32;

    function sx(v) {
      return pad.left + ((v - xMin) / (xMax - xMin)) * cw;
    }
    function sy(j) {
      var clamped = Math.max(yMin, Math.min(yMax, j));
      return pad.top + ((yMax - clamped) / (yMax - yMin)) * ch;
    }

    var curvePts =
      state.sweepProgressV === null
        ? metrics.jvCurve
        : metrics.jvCurve.filter(function (p) {
            return p.voltage <= state.sweepProgressV + 0.001;
          });

    var darkPath = '';
    var illumPath = '';
    curvePts.forEach(function (pt, idx) {
      var cmd = idx === 0 ? 'M' : 'L';
      darkPath += cmd + sx(pt.voltage).toFixed(1) + ',' + sy(pt.jDark).toFixed(1) + ' ';
      illumPath += cmd + sx(pt.voltage).toFixed(1) + ',' + sy(pt.jIllum).toFixed(1) + ' ';
    });

    var gridHtml = '';
    [-0.2, 0, 0.2, 0.4, 0.6, 0.8, 1.0].forEach(function (xv) {
      var gx = sx(xv);
      gridHtml +=
        '<line x1="' + gx + '" y1="' + pad.top + '" x2="' + gx + '" y2="' + (H - pad.bottom) + '" stroke="' + (xv === 0 ? '#94a3b8' : '#e2e8f0') + '" stroke-dasharray="' + (xv === 0 ? '' : '3 3') + '" />' +
        '<text x="' + gx + '" y="' + (H - pad.bottom + 14) + '" text-anchor="middle" font-size="10.5" fill="#475569">' + xv.toFixed(1) + '</text>';
    });
    [-20, -10, 0, 10, 20, 30].forEach(function (yv) {
      var gy = sy(yv);
      gridHtml +=
        '<line x1="' + pad.left + '" y1="' + gy + '" x2="' + (W - pad.right) + '" y2="' + gy + '" stroke="' + (yv === 0 ? '#94a3b8' : '#e2e8f0') + '" stroke-dasharray="' + (yv === 0 ? '' : '3 3') + '" />' +
        '<text x="' + (pad.left - 6) + '" y="' + (gy + 3.5) + '" text-anchor="end" font-size="10.5" fill="#475569">' + yv + '</text>';
    });

    var dotsHtml = '';
    if (state.irradianceWm2 > 0 && metrics.pMax > 0.05) {
      dotsHtml +=
        '<circle cx="' + sx(metrics.vmp) + '" cy="' + sy(metrics.jmp) + '" r="6" fill="#f26522" stroke="#fff" stroke-width="2" />';
    }
    if (state.irradianceWm2 > 0 && metrics.loadPowerMwCm2 > 0.02) {
      dotsHtml +=
        '<circle cx="' + sx(metrics.loadVoltage) + '" cy="' + sy(metrics.loadCurrent) + '" r="5.5" fill="#10b981" stroke="#fff" stroke-width="2" />';
    }
    dotsHtml +=
      '<circle cx="' + sx(state.appliedBiasV) + '" cy="' + sy(metrics.currentAtBias) + '" r="4.2" fill="#0f172a" stroke="#38bdf8" stroke-width="2" />';

    var legendHtml =
      '<g transform="translate(' + (pad.left + 8) + ',12)">' +
      '<line x1="0" y1="0" x2="18" y2="0" stroke="#64748b" stroke-width="2" stroke-dasharray="4 3" />' +
      '<text x="23" y="3.5" font-size="10.5" fill="#475569">Dark J–V</text>' +
      '<line x1="88" y1="0" x2="106" y2="0" stroke="#0284c7" stroke-width="2.5" />' +
      '<text x="111" y="3.5" font-size="10.5" fill="#0284c7" font-weight="600">Illuminated (' + state.irradianceWm2 + ' W/m²)</text>' +
      '</g>';

    wrap.innerHTML =
      '<svg class="chart-svg" viewBox="0 0 ' + W + ' ' + H + '">' +
      gridHtml +
      legendHtml +
      '<path d="' + darkPath + '" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="5 4" />' +
      '<path d="' + illumPath + '" fill="none" stroke="#0284c7" stroke-width="2.5" />' +
      dotsHtml +
      '<text x="' + (pad.left + cw / 2) + '" y="' + (H - 5) + '" text-anchor="middle" font-size="11" fill="#334155">Voltage V (V)</text>' +
      '<text x="14" y="' + (pad.top + ch / 2) + '" text-anchor="middle" font-size="11" fill="#334155" transform="rotate(-90 14 ' + (pad.top + ch / 2) + ')">J (mA/cm²)</text>' +
      '<line id="jv-crosshair" x1="0" y1="' + pad.top + '" x2="0" y2="' + (H - pad.bottom) + '" stroke="#94a3b8" stroke-dasharray="3 3" visibility="hidden" />' +
      '</svg>' +
      '<div id="jv-tooltip" class="chart-tooltip hidden"></div>';

    attachChartHover(wrap, 'jv-crosshair', 'jv-tooltip', pad, cw, xMin, xMax, function (hoverX) {
      var nearest = curvePts.reduce(function (best, pt) {
        return Math.abs(pt.voltage - hoverX) < Math.abs(best.voltage - hoverX) ? pt : best;
      }, curvePts[0]);
      if (!nearest) return null;
      return {
        x: sx(nearest.voltage),
        html:
          '<strong>Bias V = ' + nearest.voltage.toFixed(2) + ' V</strong><br/>' +
          'Illum J: ' + nearest.jIllum.toFixed(2) + ' mA/cm²<br/>' +
          'Dark J: ' + nearest.jDark.toFixed(2) + ' mA/cm²',
      };
    });
  }

  function renderRightChart(metrics) {
    var wrap = document.getElementById('right-chart-wrap');
    if (!wrap) return;
    var W = Math.max(320, wrap.clientWidth || 520);
    var H = 285;
    var pad = { top: 24, right: 20, bottom: 38, left: 48 };
    var cw = W - pad.left - pad.right;
    var ch = H - pad.top - pad.bottom;

    if (state.rightChartTab === 'pv') {
      var xMin = 0, xMax = 1.0, yMin = 0, yMax = 22;
      function sx(v) { return pad.left + ((v - xMin) / (xMax - xMin)) * cw; }
      function sy(p) { return pad.top + ((yMax - Math.max(yMin, Math.min(yMax, p))) / (yMax - yMin)) * ch; }

      var pts = (state.sweepProgressV === null
        ? metrics.jvCurve
        : metrics.jvCurve.filter(function (p) { return p.voltage <= state.sweepProgressV + 0.001; })
      ).filter(function (p) { return p.voltage >= 0; });

      var lineD = '';
      pts.forEach(function (pt, idx) {
        lineD += (idx === 0 ? 'M' : 'L') + sx(pt.voltage).toFixed(1) + ',' + sy(pt.power).toFixed(1) + ' ';
      });
      var areaD =
        pts.length > 0
          ? lineD + 'L' + sx(pts[pts.length - 1].voltage).toFixed(1) + ',' + sy(0).toFixed(1) + ' L' + sx(pts[0].voltage).toFixed(1) + ',' + sy(0).toFixed(1) + ' Z'
          : '';

      var gridHtml = '';
      [0, 0.2, 0.4, 0.6, 0.8, 1.0].forEach(function (xv) {
        var gx = sx(xv);
        gridHtml +=
          '<line x1="' + gx + '" y1="' + pad.top + '" x2="' + gx + '" y2="' + (H - pad.bottom) + '" stroke="#e2e8f0" stroke-dasharray="3 3" />' +
          '<text x="' + gx + '" y="' + (H - pad.bottom + 14) + '" text-anchor="middle" font-size="10.5" fill="#475569">' + xv.toFixed(1) + '</text>';
      });
      [0, 5, 10, 15, 20].forEach(function (yv) {
        var gy = sy(yv);
        gridHtml +=
          '<line x1="' + pad.left + '" y1="' + gy + '" x2="' + (W - pad.right) + '" y2="' + gy + '" stroke="#e2e8f0" stroke-dasharray="3 3" />' +
          '<text x="' + (pad.left - 6) + '" y="' + (gy + 3.5) + '" text-anchor="end" font-size="10.5" fill="#475569">' + yv + '</text>';
      });

      var dots = '';
      if (state.irradianceWm2 > 0 && metrics.pMax > 0.05) {
        dots += '<circle cx="' + sx(metrics.vmp) + '" cy="' + sy(metrics.pMax) + '" r="6" fill="#1e6b8c" stroke="#fff" stroke-width="2" />';
      }
      if (state.irradianceWm2 > 0 && metrics.loadPowerMwCm2 > 0.02) {
        dots += '<circle cx="' + sx(metrics.loadVoltage) + '" cy="' + sy(metrics.loadPowerMwCm2) + '" r="5.5" fill="#10b981" stroke="#fff" stroke-width="2" />';
      }

      wrap.innerHTML =
        '<svg class="chart-svg" viewBox="0 0 ' + W + ' ' + H + '">' +
        '<defs><linearGradient id="pvAreaGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stop-color="#f26522" stop-opacity="0.35"/><stop offset="95%" stop-color="#f26522" stop-opacity="0.02"/></linearGradient></defs>' +
        gridHtml +
        '<path d="' + areaD + '" fill="url(#pvAreaGrad)" />' +
        '<path d="' + lineD + '" fill="none" stroke="#f26522" stroke-width="2.5" />' +
        dots +
        '<text x="' + (pad.left + cw / 2) + '" y="' + (H - 5) + '" text-anchor="middle" font-size="11" fill="#334155">Voltage V (V)</text>' +
        '<text x="14" y="' + (pad.top + ch / 2) + '" text-anchor="middle" font-size="11" fill="#334155" transform="rotate(-90 14 ' + (pad.top + ch / 2) + ')">P (mW/cm²)</text>' +
        '<line id="right-crosshair" x1="0" y1="' + pad.top + '" x2="0" y2="' + (H - pad.bottom) + '" stroke="#94a3b8" stroke-dasharray="3 3" visibility="hidden" />' +
        '</svg><div id="right-tooltip" class="chart-tooltip hidden"></div>';

      attachChartHover(wrap, 'right-crosshair', 'right-tooltip', pad, cw, xMin, xMax, function (hoverX) {
        var nearest = pts.reduce(function (best, pt) {
          return Math.abs(pt.voltage - hoverX) < Math.abs(best.voltage - hoverX) ? pt : best;
        }, pts[0]);
        if (!nearest) return null;
        return {
          x: sx(nearest.voltage),
          html: '<strong>Bias V = ' + nearest.voltage.toFixed(2) + ' V</strong><br/>Power: ' + nearest.power.toFixed(2) + ' mW/cm²',
        };
      });
    } else {
      var wlMin = 300, wlMax = 1400, eqeMin = 0, eqeMax = 100;
      function sxE(w) { return pad.left + ((w - wlMin) / (wlMax - wlMin)) * cw; }
      function syE(e) { return pad.top + ((eqeMax - Math.max(eqeMin, Math.min(eqeMax, e))) / (eqeMax - eqeMin)) * ch; }

      var eqePts = metrics.eqeCurve;
      var lineE = '';
      eqePts.forEach(function (pt, idx) {
        lineE += (idx === 0 ? 'M' : 'L') + sxE(pt.wavelength).toFixed(1) + ',' + syE(pt.eqe).toFixed(1) + ' ';
      });
      var areaE =
        eqePts.length > 0
          ? lineE + 'L' + sxE(eqePts[eqePts.length - 1].wavelength).toFixed(1) + ',' + syE(0).toFixed(1) + ' L' + sxE(eqePts[0].wavelength).toFixed(1) + ',' + syE(0).toFixed(1) + ' Z'
          : '';

      var gridE = '';
      [300, 500, 700, 900, 1100, 1300].forEach(function (wv) {
        var gx = sxE(wv);
        gridE +=
          '<line x1="' + gx + '" y1="' + pad.top + '" x2="' + gx + '" y2="' + (H - pad.bottom) + '" stroke="#e2e8f0" stroke-dasharray="3 3" />' +
          '<text x="' + gx + '" y="' + (H - pad.bottom + 14) + '" text-anchor="middle" font-size="10.5" fill="#475569">' + wv + '</text>';
      });
      [0, 25, 50, 75, 100].forEach(function (ev) {
        var gy = syE(ev);
        gridE +=
          '<line x1="' + pad.left + '" y1="' + gy + '" x2="' + (W - pad.right) + '" y2="' + gy + '" stroke="#e2e8f0" stroke-dasharray="3 3" />' +
          '<text x="' + (pad.left - 6) + '" y="' + (gy + 3.5) + '" text-anchor="end" font-size="10.5" fill="#475569">' + ev + '</text>';
      });

      var edgeX = sxE(Math.min(1380, Math.max(320, metrics.absorptionEdgeNm)));
      var edgeMarker =
        '<line x1="' + edgeX + '" y1="' + pad.top + '" x2="' + edgeX + '" y2="' + (H - pad.bottom) + '" stroke="#f26522" stroke-width="1.6" stroke-dasharray="4 4" />' +
        '<text x="' + Math.min(W - 85, edgeX + 5) + '" y="' + (pad.top + 13) + '" font-size="11" font-weight="700" fill="#f26522">λ₀=' + metrics.absorptionEdgeNm + ' nm</text>';

      wrap.innerHTML =
        '<svg class="chart-svg" viewBox="0 0 ' + W + ' ' + H + '">' +
        '<defs><linearGradient id="eqeAreaGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stop-color="#10b981" stop-opacity="0.35"/><stop offset="95%" stop-color="#10b981" stop-opacity="0.02"/></linearGradient></defs>' +
        gridE +
        '<path d="' + areaE + '" fill="url(#eqeAreaGrad)" />' +
        '<path d="' + lineE + '" fill="none" stroke="#059669" stroke-width="2.5" />' +
        edgeMarker +
        '<text x="' + (pad.left + cw / 2) + '" y="' + (H - 5) + '" text-anchor="middle" font-size="11" fill="#334155">Wavelength λ (nm)</text>' +
        '<text x="14" y="' + (pad.top + ch / 2) + '" text-anchor="middle" font-size="11" fill="#334155" transform="rotate(-90 14 ' + (pad.top + ch / 2) + ')">EQE (%)</text>' +
        '<line id="right-crosshair" x1="0" y1="' + pad.top + '" x2="0" y2="' + (H - pad.bottom) + '" stroke="#94a3b8" stroke-dasharray="3 3" visibility="hidden" />' +
        '</svg><div id="right-tooltip" class="chart-tooltip hidden"></div>';

      attachChartHover(wrap, 'right-crosshair', 'right-tooltip', pad, cw, wlMin, wlMax, function (hoverX) {
        var nearest = eqePts.reduce(function (best, pt) {
          return Math.abs(pt.wavelength - hoverX) < Math.abs(best.wavelength - hoverX) ? pt : best;
        }, eqePts[0]);
        if (!nearest) return null;
        return {
          x: sxE(nearest.wavelength),
          html: '<strong>λ = ' + nearest.wavelength + ' nm</strong><br/>EQE: ' + nearest.eqe.toFixed(1) + '%',
        };
      });
    }
  }

  function attachChartHover(wrap, crosshairId, tooltipId, pad, cw, xMin, xMax, resolver) {
    var svg = wrap.querySelector('svg');
    var line = document.getElementById(crosshairId);
    var tip = document.getElementById(tooltipId);
    if (!svg || !line || !tip) return;

    svg.addEventListener('mousemove', function (e) {
      var rect = svg.getBoundingClientRect();
      var relX = e.clientX - rect.left;
      var frac = (relX - pad.left) / cw;
      if (frac < 0 || frac > 1) {
        line.setAttribute('visibility', 'hidden');
        tip.classList.add('hidden');
        return;
      }
      var dataX = xMin + frac * (xMax - xMin);
      var info = resolver(dataX);
      if (!info) return;
      line.setAttribute('x1', info.x);
      line.setAttribute('x2', info.x);
      line.setAttribute('visibility', 'visible');
      tip.innerHTML = info.html;
      tip.classList.remove('hidden');
      var tipLeft = Math.min(rect.width - 145, Math.max(8, info.x + 10));
      tip.style.left = tipLeft + 'px';
      tip.style.top = '18px';
    });

    svg.addEventListener('mouseleave', function () {
      line.setAttribute('visibility', 'hidden');
      tip.classList.add('hidden');
    });
  }

  /* ========================================================================
     7. THREE.JS 3D SCENE CONTROLLER (Non-Module Offline WebGL)
     ======================================================================== */
  function initThreeScene(host, viewportEl, callbacks) {
    var THREE = window.THREE;
    var OrbitControls = window.OrbitControls;
    if (!THREE || !OrbitControls) {
      host.innerHTML =
        '<div style="color:#fca5a5;padding:24px;font-size:13px;">WebGL 3D library failed to load from assets/three-vendor.js.</div>';
      return null;
    }

    var CAMERA_PRESETS = {
      default: { pos: [0.2, 2.8, 9.0], target: [-0.2, 1.15, 0] },
      cell: { pos: [1.2, 1.8, 4.4], target: [0.8, 1.15, 0] },
      bulb: { pos: [-3.2, 1.9, 4.6], target: [-2.8, 1.0, -0.2] },
      top: { pos: [0.0, 9.2, 1.2], target: [0.0, 0.8, 0] },
    };

    var width = host.clientWidth || 720;
    var height = host.clientHeight || 435;

    var scene = new THREE.Scene();
    scene.background = new THREE.Color('#070d19');
    scene.fog = new THREE.FogExp2('#070d19', 0.036);

    var camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set.apply(camera.position, CAMERA_PRESETS.default.pos);

    var renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    host.appendChild(renderer.domElement);

    var controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.target.set.apply(controls.target, CAMERA_PRESETS.default.target);
    controls.minDistance = 2.6;
    controls.maxDistance = 15;
    controls.maxPolarAngle = Math.PI / 2 - 0.03;

    var camTransition = {
      active: false,
      targetPos: new THREE.Vector3(0.2, 2.8, 9.0),
      targetLook: new THREE.Vector3(-0.2, 1.15, 0),
    };
    controls.addEventListener('start', function () {
      camTransition.active = false;
    });

    // Studio Lights
    scene.add(new THREE.AmbientLight('#94a3b8', 0.85));
    scene.add(new THREE.HemisphereLight('#bae6fd', '#0f172a', 0.65));

    var sunDirLight = new THREE.DirectionalLight('#fde68a', 0.3);
    sunDirLight.position.set(5.5, 6.0, 2.5);
    scene.add(sunDirLight);

    var rimLight = new THREE.DirectionalLight('#38bdf8', 0.75);
    rimLight.position.set(-5.0, 3.0, -4.0);
    scene.add(rimLight);

    // Technical Grid Floor
    var floorMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(34, 24),
      new THREE.MeshStandardMaterial({ color: '#0b1426', roughness: 0.75, metalness: 0.25 })
    );
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = -0.02;
    scene.add(floorMesh);

    var mainGrid = new THREE.GridHelper(16, 32, '#38bdf8', '#294060');
    var gridMats = Array.isArray(mainGrid.material) ? mainGrid.material : [mainGrid.material];
    gridMats.forEach(function (m) {
      m.transparent = true;
      m.opacity = 0.52;
    });
    scene.add(mainGrid);

    function createTargetPad(x, z, radius, color) {
      var ringMat = new THREE.MeshBasicMaterial({
        color: color,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.28,
      });
      var ring = new THREE.Mesh(new THREE.RingGeometry(radius - 0.05, radius, 40), ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(x, 0.015, z);
      scene.add(ring);
      return { ring: ring, ringMat: ringMat };
    }

    var padCell = createTargetPad(0.75, 0.0, 1.45, '#fbbf24');
    var padBulb = createTargetPad(-3.45, -0.35, 0.85, '#38bdf8');
    var padEqe = createTargetPad(3.45, 0.85, 0.75, '#10b981');

    var interactiveMeshes = [];
    function registerInteractive(obj, id) {
      obj.userData.apparatusId = id;
      obj.traverse(function (child) {
        child.userData.apparatusId = id;
        if (child.isMesh) interactiveMeshes.push(child);
      });
    }

    // 1. Sun / Solar Simulator
    var sunGroup = new THREE.Group();
    sunGroup.position.set(4.8, 3.65, -1.6);
    var sunCoreMat = new THREE.MeshBasicMaterial({ color: '#fef9c3' });
    sunGroup.add(new THREE.Mesh(new THREE.SphereGeometry(0.92, 32, 32), sunCoreMat));
    var sunCoronaMat = new THREE.MeshBasicMaterial({
      color: '#eab308',
      transparent: true,
      opacity: 0.45,
      side: THREE.BackSide,
    });
    sunGroup.add(new THREE.Mesh(new THREE.SphereGeometry(1.18, 32, 32), sunCoronaMat));
    var sunOuterHaloMat = new THREE.MeshBasicMaterial({
      color: '#22d3ee',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0,
    });
    var sunSelectionRing = new THREE.Mesh(new THREE.RingGeometry(1.22, 1.32, 48), sunOuterHaloMat);
    sunGroup.add(sunSelectionRing);
    var sunPointLight = new THREE.PointLight('#fde047', 0.4, 22);
    sunGroup.add(sunPointLight);
    registerInteractive(sunGroup, 'solar_simulator');
    scene.add(sunGroup);

    // 2. 5-Layer QDSC Stack
    var cellCenter = new THREE.Vector3(0.75, 0.0, 0.0);
    var cellGroup = new THREE.Group();
    cellGroup.position.copy(cellCenter);
    var cellBase = new THREE.Mesh(
      new THREE.CylinderGeometry(1.15, 1.32, 0.14, 36),
      new THREE.MeshStandardMaterial({ color: '#1e293b', metalness: 0.7, roughness: 0.35 })
    );
    cellBase.position.y = 0.07;
    cellGroup.add(cellBase);

    var cellW = 2.65;
    var cellD = 1.65;
    var layerSpecs = [
      { id: 'L5', yCenter: 0.35, height: 0.2, color: '#856414', opacity: 0.92, edgeColor: '#facc15', metalness: 0.85 },
      { id: 'L4', yCenter: 0.56, height: 0.22, color: '#6366f1', opacity: 0.55, edgeColor: '#a5b4fc' },
      { id: 'L3', yCenter: 0.85, height: 0.36, color: '#d97706', opacity: 0.34, edgeColor: '#fbbf24' },
      { id: 'L2', yCenter: 1.13, height: 0.2, color: '#2dd4bf', opacity: 0.42, edgeColor: '#5eead4' },
      { id: 'L1', yCenter: 1.33, height: 0.2, color: '#38bdf8', opacity: 0.44, edgeColor: '#bae6fd' },
    ];

    var layerAnchorLocalPts = [];
    layerSpecs
      .slice()
      .reverse()
      .forEach(function (spec) {
        layerAnchorLocalPts.push(new THREE.Vector3(-cellW / 2, spec.yCenter, 0));
      });

    var qdLayerMat = null;
    layerSpecs.forEach(function (spec) {
      var geo = new THREE.BoxGeometry(cellW, spec.height, cellD);
      var mat = new THREE.MeshPhysicalMaterial({
        color: spec.color,
        transparent: spec.opacity < 0.9,
        opacity: spec.opacity,
        roughness: spec.metalness ? 0.25 : 0.15,
        metalness: spec.metalness || 0.1,
        transmission: spec.metalness ? 0 : 0.25,
        depthWrite: spec.opacity >= 0.9,
      });
      if (spec.id === 'L3') qdLayerMat = mat;
      var mesh = new THREE.Mesh(geo, mat);
      mesh.position.y = spec.yCenter;
      cellGroup.add(mesh);

      var lineSeg = new THREE.LineSegments(
        new THREE.EdgesGeometry(geo),
        new THREE.LineBasicMaterial({ color: spec.edgeColor, transparent: true, opacity: 0.68 })
      );
      lineSeg.position.y = spec.yCenter;
      cellGroup.add(lineSeg);
    });

    var qdSpheres = [];
    var qdBaseOffsets = [];
    var qdSphereGeo = new THREE.SphereGeometry(0.055, 16, 16);
    var qdSphereMat = new THREE.MeshStandardMaterial({
      color: '#f59e0b',
      emissive: '#f59e0b',
      emissiveIntensity: 0.85,
      roughness: 0.2,
    });
    for (var i = 0; i < 42; i++) {
      var qm = new THREE.Mesh(qdSphereGeo, qdSphereMat);
      var gx = ((i % 7) - 3) * 0.33 + Math.sin(i * 12.7) * 0.08;
      var gz = ((Math.floor(i / 7) % 3) - 1) * 0.45 + Math.cos(i * 7.3) * 0.12;
      var gy = 0.85 + Math.sin(i * 3.1) * 0.1;
      qm.position.set(gx, gy, gz);
      cellGroup.add(qm);
      qdSpheres.push(qm);
      qdBaseOffsets.push({ x: gx, y: gy, z: gz, phase: i * 0.7 });
    }

    var cellSelectMat = new THREE.LineBasicMaterial({ color: '#22d3ee', transparent: true, opacity: 0 });
    var cellSelectOutline = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(cellW + 0.18, 1.32, cellD + 0.18)),
      cellSelectMat
    );
    cellSelectOutline.position.y = 0.84;
    cellGroup.add(cellSelectOutline);
    registerInteractive(cellGroup, 'qdsc_stack');
    scene.add(cellGroup);

    // 3. Load Bulb & SMU (with Enhanced Unmistakable Bright Glow)
    var bulbGroup = new THREE.Group();
    bulbGroup.position.set(-3.45, 0.0, -0.35);

    var bulbBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.46, 0.65, 0.56, 32),
      new THREE.MeshStandardMaterial({ color: '#64748b', metalness: 0.8, roughness: 0.3 })
    );
    bulbBase.position.y = 0.28;
    bulbGroup.add(bulbBase);

    var neck = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.34, 0.2, 24),
      new THREE.MeshStandardMaterial({ color: '#94a3b8', metalness: 0.85, roughness: 0.25 })
    );
    neck.position.y = 0.62;
    bulbGroup.add(neck);

    var glassMat = new THREE.MeshStandardMaterial({
      color: '#475569',
      emissive: '#000000',
      emissiveIntensity: 0,
      transparent: true,
      opacity: 0.25,
      roughness: 0.15,
      metalness: 0.1,
    });
    var glassBulb = new THREE.Mesh(new THREE.SphereGeometry(0.62, 32, 32), glassMat);
    glassBulb.position.y = 1.24;
    bulbGroup.add(glassBulb);

    var filamentMat = new THREE.MeshStandardMaterial({
      color: '#64748b',
      emissive: '#78350f',
      emissiveIntensity: 0.04,
    });
    var filament = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.036, 12, 24), filamentMat);
    filament.position.y = 1.24;
    bulbGroup.add(filament);

    var bulbGlowMat = new THREE.MeshBasicMaterial({
      color: '#fef9c3',
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    var bulbGlow = new THREE.Mesh(new THREE.SphereGeometry(0.56, 24, 24), bulbGlowMat);
    bulbGlow.position.y = 1.24;
    bulbGroup.add(bulbGlow);

    var bulbOuterBloomMat = new THREE.MeshBasicMaterial({
      color: '#f59e0b',
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.BackSide,
    });
    var bulbOuterBloom = new THREE.Mesh(new THREE.SphereGeometry(1.12, 28, 28), bulbOuterBloomMat);
    bulbOuterBloom.position.y = 1.24;
    bulbGroup.add(bulbOuterBloom);

    var bulbRaysGroup = new THREE.Group();
    bulbRaysGroup.position.y = 1.24;
    var rayGeo = new THREE.ConeGeometry(0.06, 1.35, 8);
    rayGeo.translate(0, 0.95, 0);
    var rayMat = new THREE.MeshBasicMaterial({
      color: '#fde047',
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    for (var r = 0; r < 12; r++) {
      var rayMesh = new THREE.Mesh(rayGeo, rayMat);
      rayMesh.rotation.z = (r / 12) * Math.PI * 2;
      rayMesh.rotation.x = ((r % 3) - 1) * 0.25;
      bulbRaysGroup.add(rayMesh);
    }
    bulbGroup.add(bulbRaysGroup);

    var bulbFloorPoolMat = new THREE.MeshBasicMaterial({
      color: '#fbbf24',
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    var bulbFloorPool = new THREE.Mesh(new THREE.CircleGeometry(2.3, 36), bulbFloorPoolMat);
    bulbFloorPool.rotation.x = -Math.PI / 2;
    bulbFloorPool.position.y = 0.02;
    bulbGroup.add(bulbFloorPool);

    var bulbPointLight = new THREE.PointLight('#fde047', 0, 14, 1.3);
    bulbPointLight.position.y = 1.3;
    bulbGroup.add(bulbPointLight);

    var bulbSelectMat = new THREE.MeshBasicMaterial({
      color: '#22d3ee',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0,
    });
    var bulbSelectRing = new THREE.Mesh(new THREE.RingGeometry(0.72, 0.82, 36), bulbSelectMat);
    bulbSelectRing.rotation.x = -Math.PI / 2;
    bulbSelectRing.position.y = 0.04;
    bulbGroup.add(bulbSelectRing);
    registerInteractive(bulbGroup, 'load_smu');
    scene.add(bulbGroup);

    // 4. Monochromator / EQE Sensor
    var eqeGroup = new THREE.Group();
    eqeGroup.position.set(3.45, 0.0, 0.85);
    var eqeBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.56, 0.72),
      new THREE.MeshStandardMaterial({ color: '#1e293b', metalness: 0.65, roughness: 0.35 })
    );
    eqeBody.position.y = 0.28;
    eqeGroup.add(eqeBody);

    var lensBarrel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.17, 0.42, 20),
      new THREE.MeshStandardMaterial({ color: '#475569', metalness: 0.8, roughness: 0.25 })
    );
    lensBarrel.rotation.z = Math.PI / 2.6;
    lensBarrel.rotation.y = -0.35;
    lensBarrel.position.set(-0.48, 0.44, -0.18);
    eqeGroup.add(lensBarrel);

    var lensTip = new THREE.Mesh(
      new THREE.CircleGeometry(0.12, 20),
      new THREE.MeshBasicMaterial({ color: '#38bdf8' })
    );
    lensTip.position.set(-0.67, 0.52, -0.25);
    lensTip.lookAt(cellCenter.x, 0.85, cellCenter.z);
    eqeGroup.add(lensTip);

    var eqeSelectMat = new THREE.LineBasicMaterial({ color: '#22d3ee', transparent: true, opacity: 0 });
    var eqeSelectBox = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(1.12, 0.72, 0.88)),
      eqeSelectMat
    );
    eqeSelectBox.position.y = 0.32;
    eqeGroup.add(eqeSelectBox);
    registerInteractive(eqeGroup, 'eqe_sensor');
    scene.add(eqeGroup);

    // 5. Top & Bottom Connecting Wires
    var wiresGroup = new THREE.Group();
    var topWireCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(cellCenter.x - cellW / 2 + 0.05, 1.38, 0.1),
      new THREE.Vector3(-1.05, 1.85, 0.05),
      new THREE.Vector3(-2.15, 1.45, -0.15),
      new THREE.Vector3(-2.95, 0.56, -0.35),
    ]);
    var bottomWireCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.9, 0.16, -0.32),
      new THREE.Vector3(-2.0, 0.08, 0.12),
      new THREE.Vector3(-1.1, 0.1, 0.22),
      new THREE.Vector3(cellCenter.x - cellW / 2 + 0.05, 0.32, 0.08),
    ]);
    var wireMat = new THREE.MeshStandardMaterial({
      color: '#94a3b8',
      emissive: '#000000',
      metalness: 0.8,
      roughness: 0.25,
    });
    wiresGroup.add(new THREE.Mesh(new THREE.TubeGeometry(topWireCurve, 40, 0.036, 10, false), wireMat));
    wiresGroup.add(new THREE.Mesh(new THREE.TubeGeometry(bottomWireCurve, 40, 0.036, 10, false), wireMat));
    registerInteractive(wiresGroup, 'connecting_wires');
    scene.add(wiresGroup);

    // 6. Particle Systems
    var photonCount = 120;
    var photonGeo = new THREE.BufferGeometry();
    var photonPositions = new Float32Array(photonCount * 3);
    var photonProgress = new Float32Array(photonCount);
    var photonOffsets = new Float32Array(photonCount * 3);
    for (var pIdx = 0; pIdx < photonCount; pIdx++) {
      photonProgress[pIdx] = Math.random();
      photonOffsets[pIdx * 3] = (Math.random() - 0.5) * 1.9;
      photonOffsets[pIdx * 3 + 1] = (Math.random() - 0.5) * 0.4;
      photonOffsets[pIdx * 3 + 2] = (Math.random() - 0.5) * 1.4;
    }
    photonGeo.setAttribute('position', new THREE.BufferAttribute(photonPositions, 3));
    var photonMat = new THREE.PointsMaterial({
      color: '#fde047',
      size: 0.12,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    var photonPoints = new THREE.Points(photonGeo, photonMat);
    scene.add(photonPoints);

    var carrierCount = 24;
    var carrierGeo = new THREE.SphereGeometry(0.038, 12, 12);
    var electronMat = new THREE.MeshBasicMaterial({ color: '#38bdf8' });
    var holeMat = new THREE.MeshBasicMaterial({ color: '#ef4444' });
    var electrons = [];
    var holes = [];
    for (var cIdx = 0; cIdx < carrierCount; cIdx++) {
      var em = new THREE.Mesh(carrierGeo, electronMat);
      scene.add(em);
      electrons.push({
        mesh: em,
        x: cellCenter.x + (Math.random() - 0.5) * (cellW - 0.45),
        z: (Math.random() - 0.5) * (cellD - 0.4),
        t: Math.random(),
        speed: 0.35 + Math.random() * 0.25,
      });

      var hm = new THREE.Mesh(carrierGeo, holeMat);
      scene.add(hm);
      holes.push({
        mesh: hm,
        x: cellCenter.x + (Math.random() - 0.5) * (cellW - 0.45),
        z: (Math.random() - 0.5) * (cellD - 0.4),
        t: Math.random(),
        speed: 0.35 + Math.random() * 0.25,
      });
    }

    var currentSphereCount = 22;
    var currentGeo = new THREE.SphereGeometry(0.048, 12, 12);
    var currentMat = new THREE.MeshBasicMaterial({ color: '#fb923c' });
    var currentParticles = [];
    for (var sIdx = 0; sIdx < currentSphereCount; sIdx++) {
      var cm = new THREE.Mesh(currentGeo, currentMat);
      scene.add(cm);
      currentParticles.push({
        mesh: cm,
        t: (sIdx % (currentSphereCount / 2)) / (currentSphereCount / 2),
        isTop: sIdx < currentSphereCount / 2,
      });
    }

    // Raycasting
    var raycaster = new THREE.Raycaster();
    var pointer = new THREE.Vector2();
    var pointerDownPos = { x: 0, y: 0 };

    function getHitApparatus(clientX, clientY) {
      var rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      var hits = raycaster.intersectObjects(interactiveMeshes, false);
      for (var h = 0; h < hits.length; h++) {
        var id = hits[h].object.userData.apparatusId;
        if (id && state.placedObjects.has(id)) return id;
      }
      return null;
    }

    renderer.domElement.addEventListener('pointermove', function (e) {
      var hit = getHitApparatus(e.clientX, e.clientY);
      renderer.domElement.style.cursor = hit ? 'pointer' : 'grab';
      callbacks.onHover(hit);
    });
    renderer.domElement.addEventListener('pointerdown', function (e) {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    });
    renderer.domElement.addEventListener('pointerup', function (e) {
      var dx = e.clientX - pointerDownPos.x;
      var dy = e.clientY - pointerDownPos.y;
      if (Math.hypot(dx, dy) < 6) {
        var hit = getHitApparatus(e.clientX, e.clientY);
        if (hit) callbacks.onSelect(hit);
      }
    });

    function resize() {
      var w = host.clientWidth;
      var h = host.clientHeight;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    }
    if (window.ResizeObserver) {
      new ResizeObserver(resize).observe(host);
    } else {
      window.addEventListener('resize', resize);
    }

    var clock = new THREE.Clock();
    var tmpVec = new THREE.Vector3();

    function animate() {
      requestAnimationFrame(animate);
      var dt = Math.min(0.05, clock.getDelta());
      var elapsed = clock.elapsedTime;
      var metrics = getMetrics();

      if (camTransition.active) {
        camera.position.lerp(camTransition.targetPos, 0.08);
        controls.target.lerp(camTransition.targetLook, 0.08);
        if (camera.position.distanceTo(camTransition.targetPos) < 0.03) {
          camTransition.active = false;
        }
      }
      controls.update();

      var sunPlaced = state.placedObjects.has('solar_simulator');
      var cellPlaced = state.placedObjects.has('qdsc_stack');
      var wiresPlaced = state.placedObjects.has('connecting_wires');
      var bulbPlaced = state.placedObjects.has('load_smu');
      var eqePlaced = state.placedObjects.has('eqe_sensor');

      sunGroup.visible = sunPlaced;
      cellGroup.visible = cellPlaced;
      wiresGroup.visible = wiresPlaced;
      bulbGroup.visible = bulbPlaced;
      eqeGroup.visible = eqePlaced;

      var isDragOver = viewportEl.classList.contains('drag-over');
      var pulse = 0.65 + 0.35 * Math.sin(elapsed * 4.2);

      padCell.ring.visible = !cellPlaced || isDragOver;
      padCell.ringMat.opacity = state.draggingApparatus === 'qdsc_stack' ? 0.85 * pulse : cellPlaced ? 0.1 : 0.28;
      padBulb.ring.visible = !bulbPlaced || isDragOver;
      padBulb.ringMat.opacity = state.draggingApparatus === 'load_smu' ? 0.85 * pulse : bulbPlaced ? 0.1 : 0.28;
      padEqe.ring.visible = !eqePlaced || isDragOver;
      padEqe.ringMat.opacity = state.draggingApparatus === 'eqe_sensor' ? 0.85 * pulse : eqePlaced ? 0.1 : 0.28;

      var irradFrac = sunPlaced ? Math.max(0, Math.min(1, state.irradianceWm2 / 1000)) : 0;
      sunPointLight.intensity = sunPlaced ? 0.4 + irradFrac * 3.4 : 0;
      sunDirLight.intensity = sunPlaced ? 0.45 + irradFrac * 2.1 : 0.35;
      sunCoronaMat.opacity = 0.12 + irradFrac * 0.45;
      sunCoreMat.color.set(irradFrac > 0.05 ? '#fef9c3' : '#64748b');
      sunSelectionRing.lookAt(camera.position);

      var normScale = 0.65 + ((state.qdDiameterNm - 2.5) / 4.0) * 0.9;
      qdSphereMat.color.set(metrics.qdColorHex);
      qdSphereMat.emissive.set(metrics.qdColorHex);
      qdSphereMat.emissiveIntensity = 0.35 + irradFrac * 0.9;
      if (qdLayerMat) qdLayerMat.color.set(metrics.qdColorHex);
      for (var q = 0; q < qdSpheres.length; q++) {
        var b = qdBaseOffsets[q];
        qdSpheres[q].scale.setScalar(normScale);
        qdSpheres[q].position.y = b.y + Math.sin(elapsed * 1.8 + b.phase) * 0.015;
      }

      sunOuterHaloMat.opacity = state.selectedObjects.has('solar_simulator') ? 0.9 * pulse : 0;
      cellSelectMat.opacity = state.selectedObjects.has('qdsc_stack') ? 0.95 * pulse : 0;
      bulbSelectMat.opacity = state.selectedObjects.has('load_smu') ? 0.95 * pulse : 0;
      eqeSelectMat.opacity = state.selectedObjects.has('eqe_sensor') ? 0.95 * pulse : 0;

      var isWireSel = state.selectedObjects.has('connecting_wires');
      wireMat.emissive.set(isWireSel ? '#0891b2' : '#000000');
      wireMat.emissiveIntensity = isWireSel ? 0.55 * pulse : 0;

      // Enhanced Bright Bulb Glow When ON
      var circuitPowered = sunPlaced && cellPlaced && wiresPlaced && bulbPlaced;
      var isBulbOn = circuitPowered && irradFrac > 0.01 && metrics.loadPowerMwCm2 > 0.02;
      var glowFactor = isBulbOn ? Math.min(1, Math.max(0.28, metrics.loadPowerMwCm2 / 11.5)) : 0;

      if (isBulbOn) {
        var shimmer = 0.92 + 0.08 * Math.sin(elapsed * 7.5);
        filamentMat.color.set('#ffffff');
        filamentMat.emissive.set('#fef08a');
        filamentMat.emissiveIntensity = (5.5 + glowFactor * 7.5) * shimmer;

        glassMat.color.set('#fef08a');
        glassMat.emissive.set('#facc15');
        glassMat.emissiveIntensity = (0.85 + glowFactor * 1.9) * shimmer;
        glassMat.opacity = 0.56 + glowFactor * 0.34;

        bulbGlowMat.opacity = (0.45 + glowFactor * 0.5) * shimmer;
        bulbGlow.scale.setScalar(0.96 + glowFactor * 0.16);

        bulbOuterBloomMat.opacity = (0.24 + glowFactor * 0.36) * shimmer;
        bulbOuterBloom.scale.setScalar(0.95 + glowFactor * 0.35 + 0.05 * Math.sin(elapsed * 4.5));

        bulbRaysGroup.visible = true;
        bulbRaysGroup.rotation.z = elapsed * 0.38;
        bulbRaysGroup.scale.setScalar(0.85 + glowFactor * 0.55 + 0.06 * Math.sin(elapsed * 5.0));
        rayMat.opacity = (0.28 + glowFactor * 0.52) * shimmer;

        bulbFloorPoolMat.opacity = (0.2 + glowFactor * 0.38) * shimmer;
        bulbPointLight.intensity = (3.5 + glowFactor * 15.0) * shimmer;
      } else {
        filamentMat.color.set('#64748b');
        filamentMat.emissive.set('#78350f');
        filamentMat.emissiveIntensity = 0.04;

        glassMat.color.set('#475569');
        glassMat.emissive.set('#000000');
        glassMat.emissiveIntensity = 0;
        glassMat.opacity = 0.25;

        bulbGlowMat.opacity = 0;
        bulbOuterBloomMat.opacity = 0;
        bulbRaysGroup.visible = false;
        rayMat.opacity = 0;
        bulbFloorPoolMat.opacity = 0;
        bulbPointLight.intensity = 0;
      }

      // Photons
      var showPhotons = sunPlaced && cellPlaced && state.showSunlightRays && irradFrac > 0.01;
      photonPoints.visible = showPhotons;
      if (showPhotons) {
        photonMat.opacity = 0.35 + irradFrac * 0.6;
        var speed = 0.25 + irradFrac * 0.32;
        var posAttr = photonGeo.getAttribute('position');
        for (var i2 = 0; i2 < photonCount; i2++) {
          photonProgress[i2] = (photonProgress[i2] + dt * speed) % 1;
          var p = photonProgress[i2];
          var sx = 4.5 + photonOffsets[i2 * 3] * 0.35;
          var sy = 3.25 + photonOffsets[i2 * 3 + 1] * 0.35;
          var sz = -1.4 + photonOffsets[i2 * 3 + 2] * 0.35;
          var tx = cellCenter.x + photonOffsets[i2 * 3];
          var ty = 1.42;
          var tz = photonOffsets[i2 * 3 + 2] * 0.65;
          posAttr.setXYZ(i2, sx + (tx - sx) * p, sy + (ty - sy) * p, sz + (tz - sz) * p);
        }
        posAttr.needsUpdate = true;
      }

      // Carriers e-/h+
      var activeCarriers = sunPlaced && cellPlaced && state.showCarriers && irradFrac > 0.01 && metrics.jsc > 0.05;
      var carrierSpeedMul = 0.4 + Math.min(1.8, metrics.jsc / 18);
      for (var c = 0; c < carrierCount; c++) {
        electrons[c].mesh.visible = activeCarriers;
        if (activeCarriers) {
          electrons[c].t = (electrons[c].t + dt * electrons[c].speed * carrierSpeedMul) % 1;
          electrons[c].mesh.position.set(electrons[c].x, 0.85 + electrons[c].t * 0.55, electrons[c].z);
        }
        holes[c].mesh.visible = activeCarriers;
        if (activeCarriers) {
          holes[c].t = (holes[c].t + dt * holes[c].speed * carrierSpeedMul) % 1;
          holes[c].mesh.position.set(holes[c].x, 0.85 - holes[c].t * 0.51, holes[c].z);
        }
      }

      // External Wire Current
      var activeWireCurrent =
        circuitPowered && state.showWireCurrent && irradFrac > 0.01 && metrics.loadCurrent > 0.05;
      var wireSpeed = 0.22 + Math.min(0.7, metrics.loadCurrent / 30);
      for (var wIdx = 0; wIdx < currentParticles.length; wIdx++) {
        var cp = currentParticles[wIdx];
        cp.mesh.visible = activeWireCurrent;
        if (activeWireCurrent) {
          cp.t = (cp.t + dt * wireSpeed) % 1;
          cp.mesh.position.copy(cp.isTop ? topWireCurve.getPointAt(cp.t) : bottomWireCurve.getPointAt(cp.t));
        }
      }

      renderer.render(scene, camera);

      // Update 3D Callout Labels & Dashed Lines
      var w = host.clientWidth;
      var h = host.clientHeight;
      var showLabels = state.show3DLabels && cellPlaced;
      for (var idx = 0; idx < 5; idx++) {
        var labelEl = document.getElementById('callout-' + idx);
        var lineEl = document.getElementById('callout-line-' + idx);
        if (!labelEl || !lineEl) continue;

        if (!showLabels) {
          labelEl.style.opacity = '0';
          lineEl.style.opacity = '0';
          continue;
        }

        var anchor = layerAnchorLocalPts[idx];
        tmpVec.set(cellCenter.x + anchor.x, cellCenter.y + anchor.y, cellCenter.z + anchor.z);
        tmpVec.project(camera);
        var sx2 = (tmpVec.x * 0.5 + 0.5) * w;
        var sy2 = (-tmpVec.y * 0.5 + 0.5) * h;

        var labelX = Math.max(12, Math.min(w - 220, sx2 - 235));
        var labelY = Math.max(54 + idx * 32, Math.min(h - 90, sy2 - 14));

        if (tmpVec.z < 1) {
          labelEl.style.opacity = '1';
          labelEl.style.transform = 'translate3d(' + labelX + 'px,' + labelY + 'px,0)';
          lineEl.setAttribute('x1', String(labelX + labelEl.offsetWidth));
          lineEl.setAttribute('y1', String(labelY + labelEl.offsetHeight / 2));
          lineEl.setAttribute('x2', String(sx2));
          lineEl.setAttribute('y2', String(sy2));
          lineEl.style.opacity = '0.85';
        } else {
          labelEl.style.opacity = '0';
          lineEl.style.opacity = '0';
        }
      }
    }

    animate();

    return {
      setCameraPreset: function (presetId) {
        var preset = CAMERA_PRESETS[presetId];
        if (!preset) return;
        camTransition.targetPos.set.apply(camTransition.targetPos, preset.pos);
        camTransition.targetLook.set.apply(camTransition.targetLook, preset.target);
        camTransition.active = true;
      },
      resize: resize,
    };
  }

  /* ========================================================================
     8. SIMULATION TAB BUILDER & REACTIVE TARGETED UPDATER
     ======================================================================== */
  function showAlert(message, missingIds) {
    state.alertState = { message: message, missingIds: missingIds };
    updateSimulationUI();
  }

  function showToast(msg) {
    state.infoToast = msg;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      state.infoToast = null;
      updateSimulationUI();
    }, 3200);
    updateSimulationUI();
  }

  function placeAndSelectObject(id, source) {
    var item = APPARATUS_ITEMS.find(function (a) {
      return a.id === id;
    });
    state.placedObjects.add(id);
    state.selectedObjects.add(id);
    if (state.alertState) {
      var rem = state.alertState.missingIds.filter(function (m) {
        return m !== id;
      });
      state.alertState = rem.length === 0 ? null : { message: state.alertState.message, missingIds: rem };
    }
    if (item) {
      showToast(source === 'drop' ? 'Placed on 3D stage: ' + item.fullName : 'Placed & selected: ' + item.shortName);
    } else {
      updateSimulationUI();
    }
  }

  function removeObjectFromStage(id) {
    var item = APPARATUS_ITEMS.find(function (a) {
      return a.id === id;
    });
    state.placedObjects.delete(id);
    state.selectedObjects.delete(id);
    if (id === 'solar_simulator' || id === 'qdsc_stack' || id === 'connecting_wires') {
      state.irradianceWm2 = 0;
    }
    if (item) showToast('Removed from stage: ' + item.shortName);
    else updateSimulationUI();
  }

  function startAutoSweep() {
    if (state.isSweeping) return;
    state.isSweeping = true;
    var currentV = -0.2;
    state.sweepProgressV = currentV;
    state.appliedBiasV = currentV;
    updateSimulationUI();

    sweepTimer = setInterval(function () {
      currentV = Number((currentV + 0.04).toFixed(2));
      if (currentV > 1.0) {
        clearInterval(sweepTimer);
        sweepTimer = null;
        state.isSweeping = false;
        state.sweepProgressV = null;
        var m = getMetrics();
        state.appliedBiasV = Number(m.vmp.toFixed(2)) || 0.4;
        showToast(
          state.irradianceWm2 === 0
            ? 'Dark J–V sweep completed (-0.2 V to +1.0 V).'
            : 'Illuminated J–V sweep completed! Pmax = ' + m.pMax + ' mW/cm² at Vmp = ' + m.vmp + ' V.'
        );
        return;
      }
      state.sweepProgressV = currentV;
      state.appliedBiasV = currentV;
      updateSimulationUI();
    }, 55);
  }

  function buildSimulationTab() {
    var container = document.getElementById('tab-simulation');
    if (!container) return;

    container.innerHTML =
      '<div class="sim-stack">' +
      /* Print-only Report Header */
      '  <div class="print-only" style="border-bottom:2px solid #1e293b;padding-bottom:14px;margin-bottom:18px;">' +
      '    <div style="display:flex;justify-content:space-between;align-items:flex-start;">' +
      '      <div><p style="margin:0;font-size:11px;font-weight:700;text-transform:uppercase;color:#64748b;">Virtual Labs &bull; Physical Sciences &bull; Nanoscale &amp; Solar Physics</p><h1 style="margin:4px 0 0;font-size:22px;">Characterization of Quantum Dot Solar Cell</h1></div>' +
      '      <div style="text-align:right;font-size:11px;color:#475569;"><div id="print-date"></div><div id="print-time"></div></div>' +
      '    </div>' +
      '    <p style="margin:10px 0 8px;font-size:12px;color:#334155;"><strong>Aim:</strong> To characterize a 5-layer Quantum Dot Solar Cell (ITO | ZnO/TiO₂ | PbS/CdSe/CdTe | HTL | Au/Ag) by analyzing quantum-confinement band gap tuning, charge carrier transport, dark &amp; illuminated J–V characteristics, and photovoltaic performance parameters (J<sub>sc</sub>, V<sub>oc</sub>, FF, η).</p>' +
      '    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;border:1px solid #cbd5e1;background:#f8fafc;padding:8px;border-radius:6px;font-size:11px;">' +
      '      <div><strong>Brus Band Gap:</strong> ' + tex('E_g(R) \\approx E_{g,\\text{bulk}} + \\frac{\\hbar^2\\pi^2}{2R^2}\\left(\\frac{1}{m_e^*}+\\frac{1}{m_h^*}\\right) - \\frac{1.786e^2}{4\\pi\\varepsilon_0\\varepsilon_r R}') + '</div>' +
      '      <div><strong>Fill Factor:</strong> ' + tex('FF = \\frac{J_{mp} V_{mp}}{J_{sc} V_{oc}}') + '</div>' +
      '      <div><strong>Efficiency:</strong> ' + tex('\\eta = \\frac{J_{sc} V_{oc} FF}{P_{\\text{in}}} \\times 100\\%') + '</div>' +
      '    </div>' +
      '  </div>' +

      /* Component Palette */
      '  <section class="no-print palette-box">' +
      '    <div class="palette-header">' +
      '      <div>' +
      '        <h2 class="palette-title"><span>Lab Components Palette (Drag &amp; Drop or Click to Place)</span><span id="palette-count-pill" class="count-pill">0 / 5 Placed</span></h2>' +
      '        <p style="margin:2px 0 0;font-size:12px;color:#475569;">Drag any component below onto the <strong>3D workspace</strong> or click to place/remove it step-by-step.</p>' +
      '      </div>' +
      '      <div style="display:flex;gap:8px;flex-wrap:wrap;">' +
      '        <button type="button" id="btn-assemble-all" class="btn btn-outline-teal btn-sm">' + svgIcon('sparkles', 'icon-14') + ' Assemble Full Setup</button>' +
      '        <button type="button" id="btn-reset-workspace" class="btn btn-outline btn-sm">' + svgIcon('reset', 'icon-14') + ' Reset Workspace</button>' +
      '      </div>' +
      '    </div>' +
      '    <div id="palette-grid" class="palette-grid"></div>' +
      '  </section>' +

      /* Alert & Toast Slots */
      '  <div id="sim-alert-slot" class="no-print hidden"></div>' +
      '  <div id="sim-toast-slot" class="no-print hidden"></div>' +

      /* Compact 3D Workspace + Side Panel with 3 Experiment Sliders */
      '  <div class="no-print sim-main-row">' +
      '    <div class="sim-stage-col">' +
      '      <div id="viewport-3d" class="viewport-3d">' +
      '        <div id="three-canvas-host" class="canvas-host"></div>' +
      '        <div id="empty-stage-overlay" class="empty-stage-overlay">' +
      '          <div class="empty-stage-card">' +
      '            <div class="empty-stage-icon">' + svgIcon('layers', 'icon-20') + '</div>' +
      '            <p style="margin:0;font-size:13.5px;font-weight:600;">Select or drag components from the palette to build the setup on the workspace</p>' +
      '            <p style="margin:5px 0 0;font-size:11.5px;color:#cbd5e1;">Place the Sun / Solar Simulator, 5-Layer QDSC Stack, Connecting Wires, Load Bulb &amp; SMU, and EQE Sensor onto the 3D lab stage to begin.</p>' +
      '          </div>' +
      '        </div>' +
      '        <div id="drop-overlay" class="drop-overlay hidden"><div class="drop-pill">' + svgIcon('move', 'icon-16') + ' <span>Drop component here to snap onto 3D lab stage</span></div></div>' +
      '        <div class="labels-overlay">' +
      '          <svg class="labels-svg">' +
      '            <line id="callout-line-0" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 4" opacity="0" />' +
      '            <line id="callout-line-1" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 4" opacity="0" />' +
      '            <line id="callout-line-2" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 4" opacity="0" />' +
      '            <line id="callout-line-3" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 4" opacity="0" />' +
      '            <line id="callout-line-4" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 4" opacity="0" />' +
      '          </svg>' +
      '          <div id="callout-0" class="layer-callout c1">L1: Top Contact (ITO / FTO)</div>' +
      '          <div id="callout-1" class="layer-callout c2">L2: ETL (ZnO / TiO₂)</div>' +
      '          <div id="callout-2" class="layer-callout c3">L3: QD Active Layer (PbS)</div>' +
      '          <div id="callout-3" class="layer-callout c4">L4: HTL (MoO₃ / Spiro / EDT-PbS)</div>' +
      '          <div id="callout-4" class="layer-callout c5">L5: Back Contact (Au / Ag)</div>' +
      '        </div>' +
      '        <div class="cam-bar">' +
      '          <div class="cam-bar-inner">' +
      '            <button type="button" class="cam-pill active" data-cam="default">Default 3D View</button>' +
      '            <button type="button" class="cam-pill" data-cam="cell">Solar Cell</button>' +
      '            <button type="button" class="cam-pill" data-cam="bulb">Bulb &amp; Wires</button>' +
      '            <button type="button" class="cam-pill" data-cam="top">Top Down</button>' +
      '            <button type="button" id="btn-fullscreen-3d" class="cam-pill cam-pill-fs">' + svgIcon('maximize', 'icon-14') + ' <span>Full Screen 3D</span></button>' +
      '          </div>' +
      '        </div>' +
      '        <div id="hover-tooltip-3d" class="hover-tooltip-3d hidden"></div>' +
      '        <div class="bottom-overlays-3d">' +
      '          <div class="legend-card-3d">' +
      '            <div class="legend-title-3d">Carrier &amp; Circuit Legend</div>' +
      '            <div class="legend-row"><span class="dot-legend dot-e"></span><span>Electron (e⁻) &rarr; Drift Upward to ITO</span></div>' +
      '            <div class="legend-row"><span class="dot-legend dot-h"></span><span>Hole (h⁺) &rarr; Drift Downward to Metal</span></div>' +
      '            <div class="legend-row"><span class="dot-legend dot-i"></span><span>External Current (I) &rarr; Through Bulb</span></div>' +
      '          </div>' +
      '          <div class="toggles-card-3d">' +
      '            <label><input type="checkbox" id="chk-sunlight" checked /><span>Sunlight Rays</span></label>' +
      '            <label><input type="checkbox" id="chk-carriers" checked /><span>Carriers (e⁻/h⁺)</span></label>' +
      '            <label><input type="checkbox" id="chk-wire-curr" checked /><span>Wire Current</span></label>' +
      '            <label><input type="checkbox" id="chk-3d-labels" checked /><span>3D Labels</span></label>' +
      '          </div>' +
      '        </div>' +
      '      </div>' +
      '    </div>' +

      /* Right Side Panel: All 3 Experiment Sliders */
      '    <aside class="sim-controls-col">' +
      '      <div>' +
      '        <div class="controls-header">' +
      '          <h3 style="margin:0;font-size:14px;font-weight:700;">Experiment Controls</h3>' +
      '          <span id="bulb-status-pill" class="bulb-pill off">' + svgIcon('bulb', 'icon-14') + ' <span>Bulb OFF</span></span>' +
      '        </div>' +
      '        <div style="display:flex;flex-direction:column;gap:10px;margin-top:10px;">' +
      '          <div class="control-group">' +
      '            <div class="control-group-head"><span class="control-group-title">1. Light Intensity / Irradiance</span><span id="lock-sun" class="lock-tag">' + svgIcon('lock', 'icon-14') + ' Place Sun</span></div>' +
      '            <div class="slider-val-row"><span>Irradiance</span><span id="val-irradiance" class="font-mono" style="font-weight:700;color:#b45309;">0 W/m² (0.00 Sun)</span></div>' +
      '            <input type="range" id="slider-irradiance" class="vlab-slider" min="0" max="1000" step="50" value="0" />' +
      '            <div class="preset-2-row">' +
      '              <button type="button" id="btn-dark-sun" class="preset-btn active-dark">' + svgIcon('moon', 'icon-14') + ' Dark (0)</button>' +
      '              <button type="button" id="btn-one-sun" class="preset-btn">' + svgIcon('sun', 'icon-14') + ' 1 Sun (1000)</button>' +
      '            </div>' +
      '          </div>' +
      '          <div class="control-group">' +
      '            <div class="control-group-head"><span class="control-group-title">2. Quantum Dot Size / Bandgap</span><span id="lock-cell" class="lock-tag">' + svgIcon('lock', 'icon-14') + ' Place QDSC</span></div>' +
      '            <div class="seg-btn-row">' +
      '              <button type="button" class="seg-btn active" data-mat="PbS">PbS</button>' +
      '              <button type="button" class="seg-btn" data-mat="CdSe">CdSe</button>' +
      '              <button type="button" class="seg-btn" data-mat="CdTe">CdTe</button>' +
      '            </div>' +
      '            <div class="slider-val-row"><span>Diameter / E<sub>g</sub></span><span id="val-qd" class="font-mono" style="font-weight:700;color:#1e6b8c;">4.2 nm &bull; 1.37 eV</span></div>' +
      '            <input type="range" id="slider-qd" class="vlab-slider" min="2.5" max="6.5" step="0.1" value="4.2" />' +
      '            <div style="display:flex;justify-content:space-between;font-size:10px;color:#64748b;margin-top:2px;"><span>2.5 nm (Blue-Shift)</span><span id="val-qd-color">Bright Amber</span><span>6.5 nm</span></div>' +
      '          </div>' +
      '          <div class="control-group">' +
      '            <div class="control-group-head"><span class="control-group-title">3. Load Resistance (R<sub>L</sub>)</span><span id="lock-load" class="lock-tag">' + svgIcon('lock', 'icon-14') + ' Place Bulb &amp; Wires</span></div>' +
      '            <div class="slider-val-row"><span>Load R<sub>L</sub></span><span id="val-load" class="font-mono" style="font-weight:700;color:#4338ca;">25 &Omega;&middot;cm²</span></div>' +
      '            <input type="range" id="slider-load" class="vlab-slider" min="5" max="200" step="5" value="25" />' +
      '            <div style="display:flex;justify-content:space-between;font-size:10.5px;color:#475569;margin-top:4px;"><span>Bulb Power: <strong id="val-bulb-power" class="font-mono" style="color:#b45309;">0.00 mW/cm²</strong></span><span id="val-bulb-op" class="font-mono">(0V, 0mA)</span></div>' +
      '          </div>' +
      '        </div>' +
      '      </div>' +
      '      <div class="preset-2-row" style="margin-top:4px;">' +
      '        <button type="button" id="btn-auto-sweep" class="btn btn-primary btn-sm">' + svgIcon('play', 'icon-14') + ' <span>Auto J-V Sweep</span></button>' +
      '        <button type="button" id="btn-record-reading" class="btn btn-orange btn-sm">' + svgIcon('plus', 'icon-14') + ' Record Reading</button>' +
      '      </div>' +
      '    </aside>' +
      '  </div>' +

      /* Below-Simulation Metrics Cards & Bias Bar */
      '  <section class="card print-break-inside-avoid" style="padding:18px 20px;">' +
      '    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;border-bottom:1px solid #f1f5f9;padding-bottom:12px;margin-bottom:14px;">' +
      '      <div>' +
      '        <h3 style="margin:0;font-size:15.5px;font-weight:700;">Calculated Photovoltaic Performance Metrics</h3>' +
      '        <p id="metrics-subtitle" style="margin:2px 0 0;font-size:12px;color:#64748b;"></p>' +
      '      </div>' +
      '      <div class="no-print" style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;">' +
      '        <div style="display:flex;align-items:center;gap:8px;border:1px solid #e2e8f0;background:#f8fafc;border-radius:8px;padding:6px 12px;">' +
      '          <span style="font-size:11px;font-weight:700;color:#334155;">SMU Bias V:</span>' +
      '          <input type="range" id="slider-bias" class="vlab-slider" style="width:110px;" min="-0.2" max="1.0" step="0.02" value="0" />' +
      '          <span id="val-bias" class="font-mono" style="font-size:12px;font-weight:700;color:#1e6b8c;width:54px;text-align:right;">+0.00 V</span>' +
      '        </div>' +
      '        <button type="button" id="btn-print-main" class="btn btn-dark btn-sm">' + svgIcon('printer', 'icon-14') + ' Print Experiment &amp; Readings</button>' +
      '      </div>' +
      '    </div>' +
      '    <div id="metrics-grid" class="metrics-grid"></div>' +
      '  </section>' +

      /* Live Interactive Charts */
      '  <div class="charts-row print-break-inside-avoid">' +
      '    <div class="chart-card">' +
      '      <div class="chart-head">' +
      '        <div><h3 style="margin:0;font-size:14px;font-weight:700;">Current Density vs. Voltage (J–V Characteristics)</h3><p style="margin:2px 0 0;font-size:11.5px;color:#64748b;">Dark vs. Illuminated &bull; Orange dot: P<sub>max</sub> &bull; Green dot: Load R<sub>L</sub></p></div>' +
      '        <span id="jv-badge-irrad" style="border:1px solid #bae6fd;background:#f0f9ff;color:#0369a1;border-radius:6px;padding:2px 8px;font-size:11px;font-weight:700;">0 W/m²</span>' +
      '      </div>' +
      '      <div id="jv-chart-wrap" class="chart-wrap"></div>' +
      '    </div>' +
      '    <div class="chart-card">' +
      '      <div class="chart-head">' +
      '        <div><h3 id="right-chart-title" style="margin:0;font-size:14px;font-weight:700;">Power Density vs. Voltage (P–V Curve)</h3><p id="right-chart-sub" style="margin:2px 0 0;font-size:11.5px;color:#64748b;"></p></div>' +
      '        <div class="no-print chart-tabs">' +
      '          <button type="button" class="chart-tab-btn active" data-rchart="pv">P–V Curve</button>' +
      '          <button type="button" class="chart-tab-btn" id="btn-tab-eqe" data-rchart="eqe">' + svgIcon('lock', 'icon-14') + ' EQE (λ)</button>' +
      '        </div>' +
      '      </div>' +
      '      <div id="right-chart-wrap" class="chart-wrap"></div>' +
      '    </div>' +
      '  </div>' +

      /* Observation Table */
      '  <section class="card print-break-inside-avoid" style="padding:18px 20px;">' +
      '    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px;">' +
      '      <div>' +
      '        <h3 style="margin:0;font-size:15.5px;font-weight:700;">Observation / Experimental Readings Table</h3>' +
      '        <p style="margin:2px 0 0;font-size:12px;color:#64748b;">Record readings across different QD sizes, irradiances, and load resistances to compare J<sub>sc</sub>, V<sub>oc</sub>, FF, and η.</p>' +
      '      </div>' +
      '      <div class="no-print" style="display:flex;flex-wrap:wrap;gap:8px;">' +
      '        <button type="button" id="btn-export-csv" class="btn btn-outline btn-sm">' + svgIcon('download', 'icon-14') + ' Export CSV</button>' +
      '        <button type="button" id="btn-clear-table" class="btn btn-danger-soft btn-sm">' + svgIcon('trash', 'icon-14') + ' Clear Table</button>' +
      '        <button type="button" id="btn-print-table" class="btn btn-primary btn-sm">' + svgIcon('printer', 'icon-14') + ' Print Report</button>' +
      '      </div>' +
      '    </div>' +
      '    <div class="table-scroll">' +
      '      <table class="obs-table">' +
      '        <thead><tr>' +
      '          <th class="text-left">Run #</th><th class="text-left">QD Material</th><th class="text-right">Size (nm)</th><th class="text-right">E<sub>g</sub> (eV)</th><th class="text-right">Irradiance</th><th class="text-right">R<sub>L</sub> (&Omega;&middot;cm²)</th><th class="text-right">J<sub>sc</sub> (mA/cm²)</th><th class="text-right">V<sub>oc</sub> (V)</th><th class="text-right">FF (%)</th><th class="text-right">η (%)</th><th class="no-print text-center">Action</th>' +
      '        </tr></thead>' +
      '        <tbody id="obs-tbody"></tbody>' +
      '      </table>' +
      '    </div>' +
      '  </section>' +
      '</div>';

    // Initialize 3D WebGL Scene
    var host = document.getElementById('three-canvas-host');
    var viewportEl = document.getElementById('viewport-3d');
    var hoverTip = document.getElementById('hover-tooltip-3d');

    threeSceneController = initThreeScene(host, viewportEl, {
      onSelect: function (id) {
        placeAndSelectObject(id, 'click');
      },
      onHover: function (id) {
        if (!hoverTip || viewportEl.classList.contains('drag-over')) return;
        if (!id) {
          hoverTip.classList.add('hidden');
          return;
        }
        var item = APPARATUS_ITEMS.find(function (a) {
          return a.id === id;
        });
        if (!item) return;
        var sel = state.selectedObjects.has(id);
        hoverTip.innerHTML =
          svgIcon('pointer', 'icon-14') +
          '<span>Click to focus: <strong style="color:#fff;">' +
          esc(item.shortName) +
          '</strong></span>' +
          '<span style="border-radius:999px;padding:1px 8px;font-size:10px;font-weight:700;' +
          (sel
            ? 'background:rgba(16,185,129,0.25);color:#6ee7b7;border:1px solid rgba(52,211,153,0.4);'
            : 'background:rgba(245,158,11,0.25);color:#fde68a;border:1px solid rgba(251,191,36,0.4);') +
          '">' +
          (sel ? 'Placed & Selected' : 'Placed') +
          '</span>';
        hoverTip.classList.remove('hidden');
      },
    });

    // Drag & Drop Events on 3D Viewport
    var dropOverlay = document.getElementById('drop-overlay');
    viewportEl.addEventListener('dragover', function (e) {
      e.preventDefault();
      if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
      viewportEl.classList.add('drag-over');
      dropOverlay.classList.remove('hidden');
    });
    viewportEl.addEventListener('dragleave', function (e) {
      if (!viewportEl.contains(e.relatedTarget)) {
        viewportEl.classList.remove('drag-over');
        dropOverlay.classList.add('hidden');
      }
    });
    viewportEl.addEventListener('drop', function (e) {
      e.preventDefault();
      viewportEl.classList.remove('drag-over');
      dropOverlay.classList.add('hidden');
      var raw = (e.dataTransfer ? e.dataTransfer.getData('text/plain') : '') || state.draggingApparatus || '';
      if (raw && APPARATUS_ITEMS.some(function (it) { return it.id === raw; })) {
        placeAndSelectObject(raw, 'drop');
      }
    });

    // Camera Presets & Full Screen
    container.querySelectorAll('button[data-cam]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var camId = btn.getAttribute('data-cam');
        state.activeCamera = camId;
        if (threeSceneController) threeSceneController.setCameraPreset(camId);
        container.querySelectorAll('button[data-cam]').forEach(function (b) {
          b.classList.toggle('active', b.getAttribute('data-cam') === camId);
        });
      });
    });

    var fsBtn = document.getElementById('btn-fullscreen-3d');
    function updateFsBtnLabel() {
      var isFs = Boolean(document.fullscreenElement) || viewportEl.classList.contains('fullscreen-active');
      fsBtn.innerHTML = isFs
        ? svgIcon('minimize', 'icon-14') + ' <span>Exit Full Screen</span>'
        : svgIcon('maximize', 'icon-14') + ' <span>Full Screen 3D</span>';
    }
    fsBtn.addEventListener('click', function () {
      if (!document.fullscreenElement && viewportEl.requestFullscreen) {
        viewportEl.requestFullscreen().catch(function () {
          viewportEl.classList.toggle('fullscreen-active');
          updateFsBtnLabel();
          if (threeSceneController) threeSceneController.resize();
        });
      } else if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        viewportEl.classList.toggle('fullscreen-active');
        updateFsBtnLabel();
        if (threeSceneController) threeSceneController.resize();
      }
    });
    document.addEventListener('fullscreenchange', function () {
      if (!document.fullscreenElement) viewportEl.classList.remove('fullscreen-active');
      updateFsBtnLabel();
      if (threeSceneController) setTimeout(threeSceneController.resize, 50);
    });

    // 3D Overlay Checkboxes
    document.getElementById('chk-sunlight').addEventListener('change', function (e) {
      state.showSunlightRays = e.target.checked;
    });
    document.getElementById('chk-carriers').addEventListener('change', function (e) {
      state.showCarriers = e.target.checked;
    });
    document.getElementById('chk-wire-curr').addEventListener('change', function (e) {
      state.showWireCurrent = e.target.checked;
    });
    document.getElementById('chk-3d-labels').addEventListener('change', function (e) {
      state.show3DLabels = e.target.checked;
    });

    // Assemble & Reset Buttons
    document.getElementById('btn-assemble-all').addEventListener('click', function () {
      APPARATUS_ITEMS.forEach(function (item) {
        state.placedObjects.add(item.id);
        state.selectedObjects.add(item.id);
      });
      state.alertState = null;
      showToast('All 5 components placed on 3D workspace & unlocked!');
    });

    document.getElementById('btn-reset-workspace').addEventListener('click', function () {
      state.placedObjects.clear();
      state.selectedObjects.clear();
      state.irradianceWm2 = 0;
      state.appliedBiasV = 0;
      state.loadResistanceOhmCm2 = 25;
      state.alertState = null;
      document.getElementById('slider-irradiance').value = 0;
      document.getElementById('slider-load').value = 25;
      document.getElementById('slider-bias').value = 0;
      showToast('Workspace reset. Drag or click components from the palette to assemble.');
    });

    // Guarded Controls
    function setIrradianceGuarded(val) {
      var missing = [];
      if (!isReady('solar_simulator')) missing.push('solar_simulator');
      if (val > 0 && !isReady('qdsc_stack')) missing.push('qdsc_stack');
      if (val > 0 && !isReady('connecting_wires')) missing.push('connecting_wires');
      if (missing.length > 0) {
        document.getElementById('slider-irradiance').value = state.irradianceWm2;
        showAlert(
          val > 0
            ? "Alert: Place 'Sun / Solar Simulator', '5-Layer QDSC Stack', and 'Connecting Wires' onto the workspace before turning on illumination."
            : "Alert: Please place the 'Sun / Solar Simulator' first to control solar irradiance.",
          missing
        );
        return;
      }
      state.irradianceWm2 = val;
      document.getElementById('slider-irradiance').value = val;
      updateSimulationUI();
    }

    document.getElementById('slider-irradiance').addEventListener('input', function (e) {
      setIrradianceGuarded(parseInt(e.target.value, 10));
    });
    document.getElementById('btn-dark-sun').addEventListener('click', function () {
      setIrradianceGuarded(0);
    });
    document.getElementById('btn-one-sun').addEventListener('click', function () {
      setIrradianceGuarded(1000);
    });

    container.querySelectorAll('button[data-mat]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (!isReady('qdsc_stack')) {
          showAlert(
            "Alert: Please place/select the '5-Layer Quantum Dot Solar Cell' onto the workspace first to choose QD material and particle size.",
            ['qdsc_stack']
          );
          return;
        }
        state.material = btn.getAttribute('data-mat');
        updateSimulationUI();
      });
    });

    document.getElementById('slider-qd').addEventListener('input', function (e) {
      if (!isReady('qdsc_stack')) {
        e.target.value = state.qdDiameterNm;
        showAlert(
          "Alert: Please place/select the '5-Layer Quantum Dot Solar Cell' onto the workspace first to adjust QD size & bandgap.",
          ['qdsc_stack']
        );
        return;
      }
      state.qdDiameterNm = parseFloat(e.target.value);
      updateSimulationUI();
    });

    document.getElementById('slider-load').addEventListener('input', function (e) {
      var missing = [];
      if (!isReady('connecting_wires')) missing.push('connecting_wires');
      if (!isReady('load_smu')) missing.push('load_smu');
      if (missing.length > 0) {
        e.target.value = state.loadResistanceOhmCm2;
        showAlert(
          "Alert: Place 'Connecting Wires' and 'Load Bulb & SMU' onto the 3D workspace first to adjust Load Resistance.",
          missing
        );
        return;
      }
      state.loadResistanceOhmCm2 = parseInt(e.target.value, 10);
      updateSimulationUI();
    });

    document.getElementById('slider-bias').addEventListener('input', function (e) {
      var missing = [];
      if (!isReady('connecting_wires')) missing.push('connecting_wires');
      if (!isReady('load_smu')) missing.push('load_smu');
      if (missing.length > 0) {
        e.target.value = state.appliedBiasV;
        showAlert("Alert: Place 'Connecting Wires' and 'Load Bulb & SMU' before sweeping bias voltage.", missing);
        return;
      }
      state.appliedBiasV = parseFloat(e.target.value);
      updateSimulationUI();
    });

    document.getElementById('btn-auto-sweep').addEventListener('click', function () {
      var missing = [];
      if (!isReady('qdsc_stack')) missing.push('qdsc_stack');
      if (!isReady('connecting_wires')) missing.push('connecting_wires');
      if (!isReady('load_smu')) missing.push('load_smu');
      if (state.irradianceWm2 > 0 && !isReady('solar_simulator')) missing.push('solar_simulator');
      if (missing.length > 0) {
        showAlert(
          'Alert: Please place ' +
            missing
              .map(function (id) {
                return "'" + APPARATUS_ITEMS.find(function (i) { return i.id === id; }).shortName + "'";
              })
              .join(', ') +
            ' onto the 3D workspace before running the Auto J–V Sweep.',
          missing
        );
        return;
      }
      startAutoSweep();
    });

    document.getElementById('btn-record-reading').addEventListener('click', function () {
      var required = ['solar_simulator', 'qdsc_stack', 'connecting_wires', 'load_smu'];
      var missing = required.filter(function (id) {
        return !isReady(id);
      });
      if (missing.length > 0) {
        showAlert(
          'Alert: Place ' +
            missing
              .map(function (id) {
                return "'" + APPARATUS_ITEMS.find(function (i) { return i.id === id; }).shortName + "'";
              })
              .join(', ') +
            ' onto the workspace before recording an experimental reading.',
          missing
        );
        return;
      }
      var m = getMetrics();
      var run = {
        id: state.nextRunId++,
        material: state.material,
        diameterNm: state.qdDiameterNm,
        bandGapEv: m.bandGapEv,
        irradianceWm2: state.irradianceWm2,
        loadResistanceOhmCm2: state.loadResistanceOhmCm2,
        jsc: m.jsc,
        voc: m.voc,
        fillFactor: m.fillFactor,
        efficiency: m.efficiency,
        pMax: m.pMax,
      };
      state.observations.push(run);
      showToast(
        'Recorded Run #' +
          run.id +
          ' (' +
          run.material +
          ', ' +
          run.diameterNm.toFixed(1) +
          ' nm, ' +
          run.irradianceWm2 +
          ' W/m², R_L = ' +
          run.loadResistanceOhmCm2 +
          ' Ω·cm²).'
      );
    });

    container.querySelectorAll('button[data-rchart]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var tab = btn.getAttribute('data-rchart');
        if (tab === 'eqe' && !isReady('eqe_sensor')) {
          showAlert(
            "Alert: Please place the 'Monochromator / EQE Sensor' onto the 3D workspace first to view the EQE(λ) spectrum.",
            ['eqe_sensor']
          );
          return;
        }
        state.rightChartTab = tab;
        updateSimulationUI();
      });
    });

    document.getElementById('btn-export-csv').addEventListener('click', function () {
      if (state.observations.length === 0) return;
      var headers = ['Run #', 'QD Material', 'QD Size (nm)', 'Band Gap Eg (eV)', 'Irradiance (W/m2)', 'Load Resistance (Ohm*cm2)', 'Jsc (mA/cm2)', 'Voc (V)', 'FF (%)', 'Efficiency (%)'];
      var rows = state.observations.map(function (r) {
        return [
          r.id,
          r.material,
          r.diameterNm.toFixed(1),
          r.bandGapEv.toFixed(3),
          r.irradianceWm2,
          r.loadResistanceOhmCm2,
          r.jsc.toFixed(2),
          r.voc.toFixed(3),
          r.fillFactor.toFixed(2),
          r.efficiency.toFixed(2),
        ].join(',');
      });
      var blob = new Blob([[headers.join(',')].concat(rows).join('\n')], { type: 'text/csv;charset=utf-8;' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'qdsc_observations_' + Date.now() + '.csv';
      a.click();
      URL.revokeObjectURL(url);
    });

    document.getElementById('btn-clear-table').addEventListener('click', function () {
      state.observations = [];
      updateSimulationUI();
    });

    function doPrint() {
      var d = document.getElementById('print-date');
      var t = document.getElementById('print-time');
      if (d) d.textContent = 'Date: ' + new Date().toLocaleDateString();
      if (t) t.textContent = 'Time: ' + new Date().toLocaleTimeString();
      window.print();
    }
    document.getElementById('btn-print-main').addEventListener('click', doPrint);
    document.getElementById('btn-print-table').addEventListener('click', doPrint);

    window.addEventListener('resize', function () {
      if (state.activeTab === 'simulation') {
        var m = getMetrics();
        renderJVChart(m);
        renderRightChart(m);
      }
    });

    updateSimulationUI();
  }

  function updateSimulationUI() {
    var metrics = getMetrics();
    var placedCount = state.placedObjects.size;

    // 1. Palette
    var countPill = document.getElementById('palette-count-pill');
    if (countPill) countPill.textContent = placedCount + ' / 5 Placed';

    var paletteGrid = document.getElementById('palette-grid');
    if (paletteGrid) {
      paletteGrid.innerHTML = APPARATUS_ITEMS.map(function (item) {
        var isPlaced = state.placedObjects.has(item.id);
        var isMissing = state.alertState && state.alertState.missingIds.indexOf(item.id) !== -1;
        return (
          '<div draggable="true" class="palette-item ' +
          (isPlaced ? 'placed' : isMissing ? 'missing-pulse' : '') +
          '" data-pal-id="' +
          item.id +
          '" title="' +
          esc(item.role) +
          '">' +
          '  <div class="palette-item-top">' +
          '    <div style="display:flex;align-items:flex-start;gap:4px;">' +
          '      <span style="color:#94a3b8;margin-top:2px;">' + svgIcon('grip', 'icon-14') + '</span>' +
          '      <span class="palette-item-name">' + esc(item.shortName) + '</span>' +
          '    </div>' +
          '    <span style="color:' + (isPlaced ? '#059669' : '#cbd5e1') + ';">' +
          svgIcon(isPlaced ? 'check' : 'circle', 'icon-16') +
          '    </span>' +
          '  </div>' +
          '  <div class="palette-item-bottom">' +
          '    <span class="badge-status ' + (isPlaced ? 'badge-placed' : 'badge-unplaced') + '">' +
          (isPlaced ? 'Placed' : 'Drag / Click') +
          '    </span>' +
          '    <span style="font-size:10px;color:#94a3b8;">' + (isPlaced ? 'Click to remove' : 'Add to stage') + '</span>' +
          '  </div>' +
          '</div>'
        );
      }).join('');

      paletteGrid.querySelectorAll('.palette-item').forEach(function (el) {
        var id = el.getAttribute('data-pal-id');
        el.addEventListener('dragstart', function (e) {
          state.draggingApparatus = id;
          if (e.dataTransfer) {
            e.dataTransfer.setData('text/plain', id);
            e.dataTransfer.effectAllowed = 'copy';
          }
        });
        el.addEventListener('dragend', function () {
          state.draggingApparatus = null;
        });
        el.addEventListener('click', function () {
          if (state.placedObjects.has(id)) removeObjectFromStage(id);
          else placeAndSelectObject(id, 'click');
        });
      });
    }

    // 2. Empty workspace overlay & Callout L3 material label
    var emptyOverlay = document.getElementById('empty-stage-overlay');
    if (emptyOverlay) emptyOverlay.classList.toggle('hidden', placedCount > 0);
    var callout2 = document.getElementById('callout-2');
    if (callout2) callout2.textContent = 'L3: QD Active Layer (' + state.material + ')';

    // 3. Alert & Toast
    var alertSlot = document.getElementById('sim-alert-slot');
    var toastSlot = document.getElementById('sim-toast-slot');
    if (state.alertState) {
      alertSlot.classList.remove('hidden');
      alertSlot.innerHTML =
        '<div class="alert-banner" role="alert">' +
        '  <div style="display:flex;align-items:flex-start;gap:10px;">' +
        '    <span style="color:#d97706;margin-top:2px;">' + svgIcon('alert', 'icon-20') + '</span>' +
        '    <div><div style="font-size:13.5px;font-weight:700;">' + esc(state.alertState.message) + '</div><div style="font-size:12px;">Drag or click the highlighted component(s) from the palette above onto the 3D workspace.</div></div>' +
        '  </div>' +
        '  <div style="display:flex;align-items:center;gap:8px;">' +
        '    <button type="button" id="btn-place-missing" class="btn btn-sm" style="background:#d97706;color:#fff;">Place Required Now</button>' +
        '    <button type="button" id="btn-dismiss-alert" class="vlab-icon-btn" style="width:28px;height:28px;margin:0;color:#b45309;">' + svgIcon('x', 'icon-16') + '</button>' +
        '  </div>' +
        '</div>';
      document.getElementById('btn-place-missing').addEventListener('click', function () {
        state.alertState.missingIds.forEach(function (id) {
          state.placedObjects.add(id);
          state.selectedObjects.add(id);
        });
        state.alertState = null;
        showToast('Required components placed on 3D workspace & unlocked!');
      });
      document.getElementById('btn-dismiss-alert').addEventListener('click', function () {
        state.alertState = null;
        updateSimulationUI();
      });
    } else {
      alertSlot.classList.add('hidden');
      alertSlot.innerHTML = '';
    }

    if (state.infoToast && !state.alertState) {
      toastSlot.classList.remove('hidden');
      toastSlot.innerHTML =
        '<div class="info-toast">' +
        '  <div style="display:flex;align-items:center;gap:8px;"><span style="color:#0d9488;">' + svgIcon('check', 'icon-16') + '</span><span>' + esc(state.infoToast) + '</span></div>' +
        '  <button type="button" id="btn-dismiss-toast" style="border:none;background:transparent;cursor:pointer;color:#0f766e;">' + svgIcon('x', 'icon-14') + '</button>' +
        '</div>';
      document.getElementById('btn-dismiss-toast').addEventListener('click', function () {
        state.infoToast = null;
        updateSimulationUI();
      });
    } else {
      toastSlot.classList.add('hidden');
      toastSlot.innerHTML = '';
    }

    // 4. Side Panel Sliders & Status
    var sunReady = isReady('solar_simulator');
    var cellReady = isReady('qdsc_stack');
    var wiresReady = isReady('connecting_wires');
    var smuReady = isReady('load_smu');
    var eqeReady = isReady('eqe_sensor');
    var isBulbLit = sunReady && cellReady && wiresReady && smuReady && state.irradianceWm2 > 0 && metrics.loadPowerMwCm2 > 0.02;

    document.getElementById('lock-sun').classList.toggle('hidden', sunReady);
    document.getElementById('lock-cell').classList.toggle('hidden', cellReady);
    document.getElementById('lock-load').classList.toggle('hidden', wiresReady && smuReady);

    var bulbPill = document.getElementById('bulb-status-pill');
    bulbPill.className = 'bulb-pill ' + (isBulbLit ? 'on' : 'off');
    bulbPill.innerHTML = svgIcon('bulb', 'icon-14') + ' <span>' + (isBulbLit ? 'Bulb ON' : 'Bulb OFF') + '</span>';

    document.getElementById('val-irradiance').textContent =
      state.irradianceWm2 + ' W/m² (' + (state.irradianceWm2 / 1000).toFixed(2) + ' Sun)';
    document.getElementById('btn-dark-sun').className =
      'preset-btn ' + (state.irradianceWm2 === 0 ? 'active-dark' : '');
    document.getElementById('btn-one-sun').className =
      'preset-btn ' + (state.irradianceWm2 === 1000 ? 'active-sun' : '');

    document.querySelectorAll('button[data-mat]').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-mat') === state.material);
    });
    document.getElementById('val-qd').textContent =
      state.qdDiameterNm.toFixed(1) + ' nm • ' + metrics.bandGapEv.toFixed(2) + ' eV';
    document.getElementById('val-qd-color').textContent = metrics.qdColorName;

    document.getElementById('val-load').textContent = state.loadResistanceOhmCm2 + ' Ω·cm²';
    document.getElementById('val-bulb-power').textContent =
      (isBulbLit ? metrics.loadPowerMwCm2.toFixed(2) : '0.00') + ' mW/cm²';
    document.getElementById('val-bulb-op').textContent = isBulbLit
      ? '(' + metrics.loadVoltage.toFixed(2) + 'V, ' + metrics.loadCurrent.toFixed(1) + 'mA)'
      : '(0V, 0mA)';

    var sweepBtn = document.getElementById('btn-auto-sweep');
    sweepBtn.disabled = state.isSweeping;
    sweepBtn.querySelector('span').textContent = state.isSweeping ? 'Sweeping...' : 'Auto J-V Sweep';

    // 5. Metrics Cards & Bias
    document.getElementById('slider-bias').value = state.appliedBiasV;
    document.getElementById('val-bias').textContent =
      (state.appliedBiasV >= 0 ? '+' : '') + state.appliedBiasV.toFixed(2) + ' V';

    document.getElementById('metrics-subtitle').innerHTML =
      'Active Device: <strong>' +
      esc(QD_MATERIALS[state.material].name) +
      '</strong> &bull; Diameter <strong>' +
      state.qdDiameterNm.toFixed(1) +
      ' nm</strong> &bull; Irradiance <strong>' +
      state.irradianceWm2 +
      ' W/m²</strong> &bull; Load <strong>' +
      state.loadResistanceOhmCm2 +
      ' &Omega;&middot;cm²</strong>';

    document.getElementById('metrics-grid').innerHTML =
      '<div class="metric-card"><div class="metric-label">Band Gap (<span style="text-transform:none;">E<sub>g</sub></span>) &amp; <span style="text-transform:none;">λ<sub>onset</sub></span></div><div class="metric-value font-mono">' +
      metrics.bandGapEv.toFixed(2) +
      ' <span class="metric-unit">eV</span></div><div class="metric-sub">Edge: <strong class="font-mono">' +
      metrics.absorptionEdgeNm +
      ' nm</strong></div></div>' +
      '<div class="metric-card"><div class="metric-label">J<sub>sc</sub></div><div class="metric-value font-mono" style="color:#0369a1;">' +
      metrics.jsc.toFixed(2) +
      ' <span class="metric-unit">mA/cm²</span></div><div class="metric-sub">At V = 0.00 V</div></div>' +
      '<div class="metric-card"><div class="metric-label">V<sub>oc</sub></div><div class="metric-value font-mono" style="color:#4338ca;">' +
      metrics.voc.toFixed(3) +
      ' <span class="metric-unit">V</span></div><div class="metric-sub">At J = 0 mA/cm²</div></div>' +
      '<div class="metric-card"><div class="metric-label">P<sub>max</sub> / Bulb Load</div><div class="metric-value font-mono" style="color:#b45309;">' +
      metrics.pMax.toFixed(2) +
      ' <span class="metric-unit">mW/cm²</span></div><div class="metric-sub">Load: <strong class="font-mono">' +
      metrics.loadPowerMwCm2.toFixed(2) +
      '</strong> mW/cm²</div></div>' +
      '<div class="metric-card"><div class="metric-label">Fill Factor (FF)</div><div class="metric-value font-mono" style="color:#0f766e;">' +
      metrics.fillFactor.toFixed(1) +
      ' <span class="metric-unit">%</span></div><div class="metric-sub">J<sub>mp</sub>V<sub>mp</sub> / J<sub>sc</sub>V<sub>oc</sub></div></div>' +
      '<div class="metric-card eff"><div class="metric-label" style="color:#047857;">Efficiency (<span style="text-transform:none;">η</span>)</div><div class="metric-value font-mono" style="color:#047857;">' +
      metrics.efficiency.toFixed(2) +
      ' <span class="metric-unit">%</span></div><div class="metric-sub" style="color:#047857;">P<sub>max</sub> / P<sub>in</sub> (' +
      (state.irradianceWm2 / 10).toFixed(0) +
      ' mW/cm²)</div></div>';

    // 6. Charts
    document.getElementById('jv-badge-irrad').textContent = state.irradianceWm2 + ' W/m²';
    document.getElementById('right-chart-title').textContent =
      state.rightChartTab === 'pv'
        ? 'Power Density vs. Voltage (P–V Curve)'
        : 'External Quantum Efficiency (EQE vs. λ)';
    document.getElementById('right-chart-sub').textContent =
      state.rightChartTab === 'pv'
        ? 'Pmax = ' + metrics.pMax.toFixed(2) + ' mW/cm² • Bulb Load = ' + metrics.loadPowerMwCm2.toFixed(2) + ' mW/cm²'
        : 'Optical absorption onset λ ≈ ' + metrics.absorptionEdgeNm + ' nm (Eg = ' + metrics.bandGapEv + ' eV)';

    document.querySelectorAll('button[data-rchart]').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-rchart') === state.rightChartTab);
    });
    var eqeBtn = document.getElementById('btn-tab-eqe');
    eqeBtn.innerHTML = (eqeReady ? '' : '<span style="color:#d97706;">' + svgIcon('lock', 'icon-14') + '</span>') + ' EQE (λ)';

    renderJVChart(metrics);
    renderRightChart(metrics);

    // 7. Observation Table
    var tbody = document.getElementById('obs-tbody');
    document.getElementById('btn-export-csv').disabled = state.observations.length === 0;
    document.getElementById('btn-clear-table').disabled = state.observations.length === 0;

    if (state.observations.length === 0) {
      tbody.innerHTML =
        '<tr><td colspan="11" class="text-center" style="padding:28px 14px;color:#94a3b8;">No readings recorded yet. Place components on the 3D stage, adjust the sliders, and click <strong style="color:#475569;">"Record Reading"</strong>.</td></tr>';
    } else {
      tbody.innerHTML = state.observations
        .map(function (r) {
          return (
            '<tr>' +
            '<td class="font-mono" style="font-weight:700;">#' + r.id + '</td>' +
            '<td style="font-weight:600;">' + esc(r.material) + '</td>' +
            '<td class="text-right font-mono">' + r.diameterNm.toFixed(1) + '</td>' +
            '<td class="text-right font-mono">' + r.bandGapEv.toFixed(3) + '</td>' +
            '<td class="text-right font-mono">' + r.irradianceWm2 + ' W/m²</td>' +
            '<td class="text-right font-mono">' + r.loadResistanceOhmCm2 + '</td>' +
            '<td class="text-right font-mono" style="color:#0369a1;font-weight:700;">' + r.jsc.toFixed(2) + '</td>' +
            '<td class="text-right font-mono" style="color:#4338ca;font-weight:700;">' + r.voc.toFixed(3) + '</td>' +
            '<td class="text-right font-mono">' + r.fillFactor.toFixed(2) + '</td>' +
            '<td class="text-right font-mono" style="color:#047857;font-weight:700;">' + r.efficiency.toFixed(2) + '</td>' +
            '<td class="no-print text-center"><button type="button" class="vlab-icon-btn" data-del-run="' + r.id + '" style="width:26px;height:26px;margin:0;color:#94a3b8;" aria-label="Delete run">' + svgIcon('trash', 'icon-14') + '</button></td>' +
            '</tr>'
          );
        })
        .join('');

      tbody.querySelectorAll('button[data-del-run]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var delId = parseInt(btn.getAttribute('data-del-run'), 10);
          state.observations = state.observations.filter(function (row) {
            return row.id !== delId;
          });
          updateSimulationUI();
        });
      });
    }
  }

  /* ========================================================================
     9. BOOTSTRAP APPLICATION ON DOM READY
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', function () {
    var toggleBtn = document.getElementById('btn-toggle-sidebar');
    var sidebar = document.getElementById('vlab-sidebar');
    var toggleIcon = document.getElementById('icon-sidebar-toggle');

    if (toggleBtn && sidebar) {
      toggleBtn.addEventListener('click', function () {
        state.sidebarOpen = !state.sidebarOpen;
        sidebar.classList.toggle('collapsed', !state.sidebarOpen);
        toggleIcon.innerHTML = state.sidebarOpen
          ? '<line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line>'
          : '<line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>';
        if (threeSceneController) {
          setTimeout(threeSceneController.resize, 30);
        }
      });
    }

    renderSidebar();
    renderAimTab();
    renderTheoryTab();
    renderQuizTab('pretest');
    renderProcedureTab();
    buildSimulationTab();
    renderQuizTab('posttest');
    renderReferencesTab();
    renderFeedbackTab();
    switchTab('simulation');
  });
})();
