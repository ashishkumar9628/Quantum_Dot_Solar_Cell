import React from 'react';
import { MathBlock } from './MathBlock';

export const TheoryTab: React.FC = () => {
  const layers = [
    {
      code: 'L1',
      name: 'Top Transparent Conductive Oxide (ITO / FTO)',
      color: 'border-sky-300 bg-sky-50/70',
      badge: 'bg-sky-600 text-white',
      desc: 'Indium Tin Oxide (ITO) or Fluorine-doped Tin Oxide (FTO) is a wide-band-gap (Eg > 3.5 eV) degenerate semiconductor that transmits visible and near-infrared sunlight into the cell while collecting extracted electrons into the external circuit.',
    },
    {
      code: 'L2',
      name: 'Electron Transport Layer (ETL: ZnO or TiO₂)',
      color: 'border-teal-300 bg-teal-50/70',
      badge: 'bg-teal-600 text-white',
      desc: 'An n-type metal oxide semiconductor whose conduction band aligns favorably with the quantum dot LUMO/conduction state for rapid electron extraction, while its deep valence band blocks holes from reaching the top electrode.',
    },
    {
      code: 'L3',
      name: 'Quantum Dot Active Layer (PbS, CdSe, or CdTe QDs)',
      color: 'border-amber-300 bg-amber-50/70',
      badge: 'bg-amber-600 text-white',
      desc: 'Closely packed colloidal semiconductor nanocrystals (2.5–6.5 nm diameter) acting as the primary light-harvesting absorber. Quantum confinement enables continuous tuning of the band gap and absorption edge without changing chemical composition.',
    },
    {
      code: 'L4',
      name: 'Hole Transport Layer (HTL: MoO₃ / Spiro-OMeTAD / EDT-PbS)',
      color: 'border-indigo-300 bg-indigo-50/70',
      badge: 'bg-indigo-600 text-white',
      desc: 'A p-type or high-work-function interfacial buffer that selectively extracts photogenerated holes toward the metal back electrode while creating an energetic barrier to block electrons and suppress interfacial recombination.',
    },
    {
      code: 'L5',
      name: 'Back Metal Contact (Au or Ag)',
      color: 'border-yellow-400 bg-yellow-50/70',
      badge: 'bg-yellow-700 text-white',
      desc: 'A high-conductivity noble metal electrode (Gold or Silver) forming an ohmic hole-collecting back contact and reflecting unabsorbed photons back through the QD film for a second optical pass.',
    },
  ];

  return (
    <div className="max-w-4xl space-y-6 text-slate-700">
      {/* 1. Device Architecture */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-bold text-[#1e6b8c] mb-3">
          1. Device Architecture of a Quantum Dot Solar Cell
        </h2>
        <p className="text-sm leading-relaxed mb-4">
          A colloidal Quantum Dot Solar Cell (QDSC) typically adopts an inverted <em>n&ndash;i&ndash;p</em> or{' '}
          <em>p&ndash;i&ndash;n</em> planar heterojunction stack. Light enters from the top transparent conducting glass,
          generates bound electron&ndash;hole pairs (excitons) within the quantum dot absorber, and separates them via
          band-aligned carrier-selective transport layers:
        </p>
        <div className="space-y-3">
          {layers.map((layer) => (
            <div key={layer.code} className={`rounded-lg border p-3.5 ${layer.color}`}>
              <div className="flex items-center gap-2.5 mb-1">
                <span className={`rounded px-2 py-0.5 text-xs font-bold ${layer.badge}`}>
                  {layer.code}
                </span>
                <h3 className="text-sm font-bold text-slate-900">{layer.name}</h3>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-700">{layer.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Quantum Confinement & Brus Equation */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-bold text-[#1e6b8c] mb-3">
          2. Quantum Confinement &amp; Size-Tunable Band Gap (Brus Equation)
        </h2>
        <p className="text-sm leading-relaxed">
          When the physical radius <MathBlock tex="R" /> of a semiconductor nanocrystal becomes smaller than its bulk
          Bohr exciton radius <MathBlock tex="a_B" /> (e.g., <MathBlock tex="a_B \approx 18\text{ nm}" /> for PbS and{' '}
          <MathBlock tex="5.6\text{ nm}" /> for CdSe), the wavefunctions of the photogenerated electron and hole become
          spatially confined in all three dimensions. This breaks continuous energy bands into discrete, atom-like energy
          levels and widens the effective band gap <MathBlock tex="E_g(R)" /> as particle diameter shrinks (a
          <strong> blue-shift</strong> in optical absorption).
        </p>
        <p className="text-sm leading-relaxed mt-2">
          In the effective mass approximation, Louis Brus formulated the size-dependent band gap as:
        </p>
        <MathBlock
          display
          tex="E_g(R) = E_{g,\text{bulk}} + \frac{\hbar^2 \pi^2}{2 R^2}\left(\frac{1}{m_e^*} + \frac{1}{m_h^*}\right) - \frac{1.786 e^2}{4\pi \varepsilon_0 \varepsilon_r R}"
        />
        <p className="text-sm leading-relaxed">
          where <MathBlock tex="E_{g,\text{bulk}}" /> is the bulk semiconductor band gap, <MathBlock tex="m_e^*" /> and{' '}
          <MathBlock tex="m_h^*" /> are the effective masses of electrons and holes, <MathBlock tex="\varepsilon_r" /> is
          the relative permittivity, and the third term accounts for the attractive Coulomb interaction between the
          confined electron and hole. The corresponding optical absorption cutoff wavelength is:
        </p>
        <MathBlock display tex="\lambda_{\text{onset}}(\text{nm}) \approx \frac{hc}{E_g(\text{eV})} \approx \frac{1240}{E_g(\text{eV})}" />
      </section>

      {/* 3. Carrier Generation, Transport & MEG */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-bold text-[#1e6b8c] mb-3">
          3. Carrier Generation, Transport &amp; Multiple Exciton Generation (MEG)
        </h2>
        <p className="text-sm leading-relaxed mb-3">
          When incident photons with energy <MathBlock tex="h\nu \ge E_g(R)" /> enter the QD active layer (L3),
          photons are absorbed to form electron&ndash;hole pairs. Driven by the built-in electric field across the{' '}
          <MathBlock tex="\text{ETL}/\text{QD}/\text{HTL}" /> depletion region:
        </p>
        <ul className="list-disc pl-6 space-y-1.5 text-sm leading-relaxed">
          <li>
            <strong>Electrons (<MathBlock tex="e^-" />):</strong> Inject into the <MathBlock tex="\text{ZnO/TiO}_2" />{' '}
            ETL (L2) and drift upward to the ITO/FTO top contact (L1).
          </li>
          <li>
            <strong>Holes (<MathBlock tex="h^+" />):</strong> Drift downward through the HTL (L4) to the{' '}
            <MathBlock tex="\text{Au/Ag}" /> back contact (L5).
          </li>
          <li>
            <strong>External Current (<MathBlock tex="I" />):</strong> Flows through the external load bulb and SMU,
            delivering electrical power <MathBlock tex="P = J \cdot V" />.
          </li>
          <li>
            <strong>Multiple Exciton Generation (MEG):</strong> Because phonon cooling is slowed in discrete QD states
            (&ldquo;phonon bottleneck&rdquo;), a single high-energy UV/blue photon with{' '}
            <MathBlock tex="h\nu \ge 2 E_g" /> can generate two or more electron&ndash;hole pairs via impact ionization,
            offering a pathway to surpass the conventional Shockley&ndash;Queisser efficiency limit.
          </li>
        </ul>
      </section>

      {/* 4. Dark and Illuminated J-V Characteristics */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-bold text-[#1e6b8c] mb-3">
          4. Dark and Illuminated J&ndash;V Characteristics
        </h2>
        <p className="text-sm leading-relaxed">
          The current density&ndash;voltage (<MathBlock tex="J\text{--}V" />) response of a practical QDSC is modeled by
          the single-diode equivalent circuit equation incorporating parasitic series resistance (<MathBlock tex="R_s" />
          ) and shunt resistance (<MathBlock tex="R_{sh}" />):
        </p>
        <MathBlock
          display
          tex="J(V) = J_0\left[\exp\left(\frac{q(V + J R_s)}{n k_B T}\right) - 1\right] + \frac{V + J R_s}{R_{sh}} - J_{ph}"
        />
        <p className="text-sm leading-relaxed">
          In the dark (<MathBlock tex="J_{ph} = 0" />), the cell behaves as a rectifying diode with reverse saturation
          current density <MathBlock tex="J_0" /> and ideality factor <MathBlock tex="n" />. Under AM 1.5G illumination (
          <MathBlock tex="P_{\text{in}} = 1000\text{ W/m}^2 = 100\text{ mW/cm}^2" />), the photogenerated current{' '}
          <MathBlock tex="J_{ph}" /> shifts the curve into the power-producing quadrant.
        </p>
      </section>

      {/* 5. Photovoltaic Performance Parameters */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-bold text-[#1e6b8c] mb-3">
          5. Photovoltaic Performance Parameters
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
            <h3 className="font-bold text-slate-900 mb-1">Short-Circuit Current Density (J<sub>sc</sub>)</h3>
            <p className="text-xs leading-relaxed">
              Current density extracted at zero applied voltage (<MathBlock tex="V = 0" />). Smaller-band-gap QDs absorb
              deeper into the infrared, yielding higher <MathBlock tex="J_{sc}" />.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
            <h3 className="font-bold text-slate-900 mb-1">Open-Circuit Voltage (V<sub>oc</sub>)</h3>
            <p className="text-xs leading-relaxed">
              Potential across the cell when net current <MathBlock tex="J = 0" />. Scales proportionally with effective
              band gap <MathBlock tex="E_g" /> and quasi-Fermi level splitting.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
            <h3 className="font-bold text-slate-900 mb-1">Fill Factor (FF)</h3>
            <p className="text-xs leading-relaxed mb-1">
              Measures the &ldquo;squareness&rdquo; of the <MathBlock tex="J\text{--}V" /> curve at the maximum power
              point <MathBlock tex="(V_{mp}, J_{mp})" />:
            </p>
            <MathBlock display tex="FF = \frac{J_{mp} V_{mp}}{J_{sc} V_{oc}}" />
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
            <h3 className="font-bold text-slate-900 mb-1">Power Conversion Efficiency (&eta;)</h3>
            <p className="text-xs leading-relaxed mb-1">
              Ratio of maximum electrical power output to incident solar irradiance <MathBlock tex="P_{\text{in}}" />:
            </p>
            <MathBlock display tex="\eta = \frac{J_{sc} \cdot V_{oc} \cdot FF}{P_{\text{in}}} \times 100\%" />
          </div>
        </div>
      </section>

      {/* 6. External Quantum Efficiency (EQE) */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-bold text-[#1e6b8c] mb-3">
          6. External Quantum Efficiency (EQE)
        </h2>
        <p className="text-sm leading-relaxed">
          External Quantum Efficiency <MathBlock tex="\text{EQE}(\lambda)" /> quantifies the spectral sensitivity of the
          solar cell as the ratio of charge carriers collected at the electrodes to the number of incident photons at a
          specific monochromatic wavelength <MathBlock tex="\lambda" />:
        </p>
        <MathBlock
          display
          tex="\text{EQE}(\lambda) = \frac{\text{Collected Electrons/sec}}{\text{Incident Photons/sec}} = \frac{J_{sc}(\lambda)/q}{P_{\text{in}}(\lambda)/(hc/\lambda)}"
        />
        <p className="text-sm leading-relaxed">
          Observing the long-wavelength drop-off in <MathBlock tex="\text{EQE}(\lambda)" /> directly verifies the
          quantum-confinement blue-shift as QD diameter decreases from <MathBlock tex="6.5\text{ nm}" /> to{' '}
          <MathBlock tex="2.5\text{ nm}" />.
        </p>
      </section>
    </div>
  );
};
