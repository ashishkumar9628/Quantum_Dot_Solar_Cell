# Characterization of Quantum Dot Solar Cell — Interactive 3D Virtual Lab

An interactive, scientific, and educational **3D Virtual Physics Laboratory** for studying the working principle and electrical characterization of a **Colloidal Quantum Dot Solar Cell (QDSSC)**.

Built with **Three.js**, **OrbitControls**, **GLTFLoader**, and **Chart.js**.

---

## 🌟 Key Features

### 1. Interactive 3D Physics Laboratory
- **Realistic Laboratory Benchtop:** High-fidelity 3D laboratory bench with optical breadboard grid, soft shadows, ambient occlusion, and laboratory environment lighting.
- **Glowing Interactive Sun:** Dormant sun positioned above the cell with a pulsing invitation ring: *"Touch the Sun to Start the Experiment"*. Clicking the Sun triggers smooth solar activation, corona flare expansion, and dynamic scene illumination.
- **Photorealistic Lightbulb & External Circuit:** 3D incandescent bulb with brass socket, glass envelope, and tungsten coiled filament. Illuminates dynamically with blackbody color shifting (warm orange to brilliant white) proportional to electrical power ($P = V \times I$).
- **Two Real External Wires:** Firmly connected to the upper ITO contact (negative terminal) and lower metal contact (positive terminal), with animated charge carrier beads flowing through the bulb when current flows.

### 2. Five Separate 3D Solar Cell Layers
The solar cell features five vertically stacked, physically distinct 3D layers:
1. **Layer 1 (Top): Transparent Conductive Contact (ITO/FTO)** — Crystal glass appearance with high optical transmittance (>85%) and upper electrical contact lug.
2. **Layer 2: n-Type Semiconductor Layer (ZnO / TiO₂)** — Light cyan electron transport layer (ETL) providing favorable conduction band alignment.
3. **Layer 3: Quantum Dot Active Layer (PbS / CdSe)** — Translucent ruby matrix containing individually visible colloidal quantum dots with multi-spectral bandgap colors.
4. **Layer 4: p-Type Semiconductor / Hole Transport Layer (HTL)** — Deep violet selective hole contact (MoO₃ / Spiro-OMeTAD).
5. **Layer 5 (Bottom): Bottom Metal Contact (Au / Ag)** — Reflective metallic gold ohmic back contact.

- **Exploded View Animation:** Smooth vertical separation of all five layers to reveal internal heterojunctions and layer tags. Click *“Assemble Layers”* to restore the stacked configuration.
- **Layer Inspector:** Clicking or hovering over any layer highlights it and reveals its chemical formula, thickness, optical bandgap ($E_g$), scientific role, and carrier kinetics.

### 3. Particle Dynamics & Charge Separation
- **Sunlight Photon Rays:** Animated photon streams flowing from the Sun, penetrating the transparent ITO contact, and terminating in the active layer.
- **Exciton Photogeneration & Dissociation:** Electron-hole pairs spawn in the quantum dot layer upon absorption:
  - 🔵 **Electrons ($e^-$):** Blue particles drift upward through ZnO into the top ITO electrode.
  - 🔴 **Holes ($h^+$):** Red particles drift downward through the HTL into the bottom Au electrode.
  - ⚡ **Current Flow ($I$):** Glowing beads circulate through the external wires, transferring energy to the incandescent bulb.

### 4. Rigorous Scientific Simulation Engine
Implements the semiconductor single-diode photovoltaic model:
$$I = I_{ph} - I_0 \left[ \exp\left( \frac{q(V + I R_s)}{n k_B T} \right) - 1 \right] - \frac{V + I R_s}{R_{sh}}$$

- **Adjustable Parameters:**
  - Incident Light Intensity $G$: $100 - 1500 \text{ W/m}^2$ (Presets: 1 Sun STC, Low Light, High Sun).
  - Operating Temperature $T$: $15 - 75 \ ^\circ\text{C}$ (Demonstrates negative thermal voltage coefficient: $\frac{dV_{oc}}{dT} \approx -2.2\text{ mV/}^\circ\text{C}$).
  - External Load Resistance $R_L$: $1 - 100\ \Omega$ with **Auto-Tune to MPP** button.
- **Live Digital Telemetry:**
  - Open-circuit voltage ($V_{oc}$)
  - Short-circuit current ($I_{sc}$)
  - Operating voltage ($V$)
  - Operating current ($I$)
  - Electrical output power ($P = V \times I$)
  - Maximum Power Point ($P_{max}$, $V_{mpp}$, $I_{mpp}$)
  - Fill Factor ($FF = \frac{P_{max}}{V_{oc} \cdot I_{sc}}$)
  - Power Conversion Efficiency ($\eta$)

### 5. Four Scientific Characterization Graphs (Chart.js)
1. **I–V Characteristics:** Current versus Voltage curve with operating point and dynamic load line intersection.
2. **P–V Characteristics:** Electrical power versus Voltage with maximum power point (MPP) tracking.
3. **Irradiance vs Output Power:** Scaling of photogenerated power with incident flux ($100 - 1500\text{ W/m}^2$).
4. **Temperature vs Performance:** Open-circuit voltage degradation and efficiency loss as cell temperature rises.

### 6. Observation Data Table & CSV Export
- Log live experimental data across different irradiance and load conditions.
- One-click **Export to CSV** for laboratory reports.

### 7. Step-by-Step Experiment Guide
- 10-step guided tour with Next/Previous navigation and automatic progress detection.

---

## 📁 Project Structure

```
Project/
├── index.html          # Main HTML5 virtual lab interface
├── style.css           # Root CSS import
├── script.js           # Main application entry point
├── README.md           # Documentation and running guide
├── css/
│   └── style.css       # Laboratory glassmorphic styles and responsive layout
├── js/
│   ├── simulation.js   # Single-diode photovoltaic physics engine
│   ├── scene3d.js      # Three.js 3D lab environment, particle systems & animations
│   ├── charts.js       # Chart.js scientific characterization dashboard
│   ├── app.js          # Modular UI & telemetry controller
│   └── lib/            # Local self-contained vendor libraries
│       ├── three.min.js
│       ├── OrbitControls.js
│       ├── GLTFLoader.js
│       └── chart.min.js
└── models/             # 3D GLTF (.glb) assets (Bulb, Sun, Wires, Layers, etc.)
```

---

## 🚀 How to Run Locally

### Option 1: VS Code Live Server (Recommended)
1. Open the project folder in **Visual Studio Code**.
2. Install the **Live Server** extension (`ritwickdey.liveserver`) if not already installed.
3. Right-click `index.html` and select **“Open with Live Server”**.
4. The lab will launch in your default browser at `http://127.0.0.1:5500/index.html`.

### Option 2: Python HTTP Server
Open a terminal in the project directory and run:
```bash
python -m http.server 8080
```
Then visit `http://localhost:8080` in your web browser.

### Option 3: Node.js / npx
```bash
npx serve .
```
or
```bash
npx http-server -p 8080
```

### Option 4: Direct Browser Opening (Offline Fallback)
Double-click `index.html` to open it in Chrome, Edge, or Firefox. All procedural 3D fallbacks and local cached libraries will render smoothly.

---

## 🔬 Educational Background

### Quantum Confinement in Quantum Dots
Quantum dots are semiconductor nanocrystals whose physical radius ($r$) is smaller than the exciton Bohr radius. This confines electrons and holes in all three spatial dimensions, creating discrete atomic-like energy levels and a size-tunable bandgap governed by the Brus equation:

$$E_g(r) = E_{g,\text{bulk}} + \frac{\hbar^2 \pi^2}{2 m^* r^2} - \frac{1.8 e^2}{4 \pi \varepsilon_0 \varepsilon_r r}$$

### Photovoltaic Energy Conversion
1. **Absorption & Exciton Formation:** Solar photons with energy $h\nu \ge E_g$ excite electrons into discrete conduction states.
2. **Exciton Dissociation:** The built-in potential at the QD/ZnO heterojunction separates electron-hole pairs before geminate recombination.
3. **Selective Extraction:** Electrons drift across the conduction band of ZnO into the top ITO electrode; holes drift across the valence band of the HTL into the bottom Au electrode.
4. **External Power Generation:** Current flows through external wires to illuminate the lightbulb with power $P = V \times I$.

---

## 🛠 Technology Specifications
- **HTML5 & CSS3:** Semantic layout, glassmorphic HUD, custom sliders, responsive grid.
- **Three.js (r128):** Complete WebGL scene with PCF soft shadow maps, ACES Filmic tone mapping, and particle emitters.
- **OrbitControls:** 3D scene orbiting, panning, and zooming with polar constraints.
- **Chart.js (v3.9):** High-performance reactive scientific charting with dynamic load-line and MPP markers.
