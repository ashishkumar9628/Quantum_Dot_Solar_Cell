/**
 * Quantum Dot Solar Cell — Interactive 3D Virtual Lab
 * Three.js Scene, Geometry, Shaders, Particles, and Animation Engine
 */

class LabScene3D {
    constructor(containerId, simulation, onLayerSelected, onSunClicked) {
        this.container = document.getElementById(containerId);
        this.simulation = simulation;
        this.onLayerSelected = onLayerSelected;
        this.onSunClicked = onSunClicked;
        
        // Scene Objects
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.controls = null;
        
        // 3D Groups
        this.labGroup = new THREE.Group();
        this.solarCellGroup = new THREE.Group();
        this.wiresGroup = new THREE.Group();
        this.bulbGroup = new THREE.Group();
        this.sunGroup = new THREE.Group();
        this.effectsGroup = new THREE.Group();
        
        // Layer meshes & state
        this.layers = [];
        this.layerLabels = [];
        this.isExploded = false;
        this.explosionProgress = 0.0;
        this.targetExplosion = 0.0;
        
        // Visual Toggles
        this.showRays = true;
        this.showCarriers = true;
        this.showVectors = true;
        this.showWireFlow = true;
        this.showLabels = true;
        
        // Animation State
        this.clock = new THREE.Clock();
        this.sunGlowMesh = null;
        this.sunLight = null;
        this.bulbLight = null;
        this.bulbFilament = null;
        this.sunRaysParticles = null;
        this.carrierParticles = null;
        this.wireBeads = [];
        this.hoveredObject = null;
        this.selectedLayerIndex = null;
        this.sunHintPulse = 0;
        
        // Spline Curves for Wires
        this.wireCurve1 = null;
        this.wireCurve2 = null;
        
        // GLTF Loader
        this.gltfLoader = (typeof THREE.GLTFLoader !== "undefined") ? new THREE.GLTFLoader() : null;
        
        // Layer Scientific Definitions (Top to Bottom: ITO -> ZnO -> QD -> HTL -> Metal)
        this.layerDefs = [
            {
                id: 1,
                name: "Transparent Conductive Contact",
                shortName: "Top Contact (ITO/FTO)",
                material: "Indium Tin Oxide (ITO) / FTO",
                type: "electrode-anode",
                thicknessNm: "150 nm",
                thickness3D: 0.35,
                nominalY: 0.85,
                explodedY: 3.8,
                bandgap: "3.7 eV (Wide bandgap)",
                role: "Upper transparent electrical contact. Collects extracted electrons with minimal optical absorption (>85% transmittance).",
                function: "Conducts electrons into the external circuit negative terminal.",
                color: 0x4dabf7,
                roughness: 0.1,
                metalness: 0.15,
                transmission: 0.8,
                opacity: 0.65
            },
            {
                id: 2,
                name: "n-Type Electron Transport Layer",
                shortName: "ETL (ZnO / TiO₂)",
                material: "Zinc Oxide (ZnO) / Titanium Dioxide (TiO₂)",
                type: "semiconductor-n",
                thicknessNm: "50 nm",
                thickness3D: 0.4,
                nominalY: 0.45,
                explodedY: 1.9,
                bandgap: "3.3 eV",
                role: "Selective electron extraction contact. Energy band alignment provides favorable conduction band offset to extract electrons from QDs while blocking photogenerated holes.",
                function: "Efficiently transports electrons toward the top ITO contact.",
                color: 0x20c997,
                roughness: 0.25,
                metalness: 0.05,
                transmission: 0.6,
                opacity: 0.82
            },
            {
                id: 3,
                name: "Quantum Dot Active Layer",
                shortName: "QD Active Layer (PbS / CdSe)",
                material: "Colloidal PbS / CdSe Quantum Dots",
                type: "active-layer",
                thicknessNm: "250 nm",
                thickness3D: 0.55,
                nominalY: 0.0,
                explodedY: 0.0,
                bandgap: "1.35 eV (Size-tunable: 1.1 - 1.8 eV)",
                role: "Primary photo-active absorber layer. Quantum confinement enables bandgap tuning and multiple exciton generation (MEG). Absorbs solar photons to generate bound electron-hole pairs (excitons).",
                function: "Photon absorption, exciton generation, and charge separation at interfaces.",
                color: 0xd9480f,
                roughness: 0.3,
                metalness: 0.1,
                transmission: 0.3,
                opacity: 0.92
            },
            {
                id: 4,
                name: "p-Type Hole Transport Layer",
                shortName: "HTL (MoO₃ / Spiro / EDT-PbS)",
                material: "EDT-PbS / MoO₃ / Spiro-OMeTAD",
                type: "semiconductor-p",
                thicknessNm: "60 nm",
                thickness3D: 0.4,
                nominalY: -0.45,
                explodedY: -1.9,
                bandgap: "2.8 eV",
                role: "Selective hole extraction contact. Creates built-in potential and facilitates hole extraction towards the bottom electrode while preventing electron leakage.",
                function: "Transports photogenerated holes downward toward the metal contact.",
                color: 0x845ef7,
                roughness: 0.3,
                metalness: 0.1,
                transmission: 0.5,
                opacity: 0.85
            },
            {
                id: 5,
                name: "Bottom Metal Contact",
                shortName: "Back Contact (Au / Ag)",
                material: "Gold (Au) / Silver (Ag)",
                type: "electrode-cathode",
                thicknessNm: "100 nm",
                thickness3D: 0.45,
                nominalY: -0.85,
                explodedY: -3.8,
                bandgap: "Ohmic metallic contact",
                role: "Lower electrical terminal. Forms an ohmic contact with the hole transport layer to collect positive charges and reflect unabsorbed photons back through the active layer.",
                function: "Collects holes, completing the circuit positive terminal.",
                color: 0xf59f00,
                roughness: 0.18,
                metalness: 0.95,
                transmission: 0.0,
                opacity: 1.0
            }
        ];
        
        this.init();
    }
    
    init() {
        this.setupRenderer();
        this.setupScene();
        this.setupCamera();
        this.setupLights();
        this.setupEnvironment();
        this.setupSolarCell();
        this.setupSun();
        this.setupBulb();
        this.setupWires();
        this.setupSunlightRays();
        this.setupChargeCarriers();
        this.setupWireCurrentFlow();
        this.setup3DLabels();
        this.setupRaycasting();
        
        window.addEventListener('resize', () => this.onWindowResize());
        
        // Start Render Loop
        this.animate();
    }
    
    setupRenderer() {
        const width = this.container.clientWidth || window.innerWidth;
        const height = this.container.clientHeight || window.innerHeight;
        
        this.renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance'
        });
        this.renderer.setSize(width, height);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.15;
        this.renderer.outputEncoding = THREE.sRGBEncoding;
        
        this.container.appendChild(this.renderer.domElement);
    }
    
    setupScene() {
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x0a111e);
        this.scene.fog = new THREE.FogExp2(0x0a111e, 0.015);
        
        this.scene.add(this.labGroup);
        this.scene.add(this.solarCellGroup);
        this.scene.add(this.sunGroup);
        this.scene.add(this.bulbGroup);
        this.scene.add(this.wiresGroup);
        this.scene.add(this.effectsGroup);
    }
    
    setupCamera() {
        const width = this.container.clientWidth || window.innerWidth;
        const height = this.container.clientHeight || window.innerHeight;
        
        this.camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
        // Position camera in slightly tilted 3D perspective to see Sun, Cell, Wires, and Bulb
        this.setCameraPreset('default');
        
        this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enableDamping = true;
        this.controls.dampingFactor = 0.05;
        this.controls.maxPolarAngle = Math.PI / 2 - 0.05; // Prevent dipping beneath floor
        this.controls.minDistance = 3.5;
        this.controls.maxDistance = 28;
        this.controls.target.set(0.5, 0.2, 0);
        this.controls.update();
    }
    
    setupLights() {
        // Ambient soft illumination
        const ambientLight = new THREE.AmbientLight(0xdbeafe, 0.45);
        this.scene.add(ambientLight);
        
        // Main laboratory ceiling soft directional light
        const mainLight = new THREE.DirectionalLight(0xffffff, 0.85);
        mainLight.position.set(8, 16, 10);
        mainLight.castShadow = true;
        mainLight.shadow.mapSize.width = 2048;
        mainLight.shadow.mapSize.height = 2048;
        mainLight.shadow.camera.near = 0.5;
        mainLight.shadow.camera.far = 40;
        mainLight.shadow.camera.left = -10;
        mainLight.shadow.camera.right = 10;
        mainLight.shadow.camera.top = 10;
        mainLight.shadow.camera.bottom = -10;
        mainLight.shadow.bias = -0.0005;
        this.scene.add(mainLight);
        
        // Cool laboratory fill light
        const fillLight = new THREE.DirectionalLight(0x93c5fd, 0.35);
        fillLight.position.set(-10, 8, -6);
        this.scene.add(fillLight);
        
        // Sun Dynamic Point Light
        this.sunLight = new THREE.PointLight(0xffa200, 0, 25, 1.2);
        this.sunLight.position.set(-5.5, 7.5, -2.5);
        this.sunLight.castShadow = true;
        this.sunLight.shadow.mapSize.width = 1024;
        this.sunLight.shadow.mapSize.height = 1024;
        this.sunLight.shadow.bias = -0.001;
        this.scene.add(this.sunLight);
        
        // Bulb Dynamic Point Light
        this.bulbLight = new THREE.PointLight(0xffd166, 0, 10, 1.5);
        this.bulbLight.position.set(5.2, 1.2, 0);
        this.scene.add(this.bulbLight);
    }
    
    setupEnvironment() {
        // Modern scientific laboratory bench / optical table
        const tableGeo = new THREE.BoxGeometry(16, 0.5, 9);
        const tableMat = new THREE.MeshStandardMaterial({
            color: 0x1e293b,
            roughness: 0.3,
            metalness: 0.8
        });
        const table = new THREE.Mesh(tableGeo, tableMat);
        table.position.set(0.5, -1.9, 0);
        table.receiveShadow = true;
        this.labGroup.add(table);
        
        // Optical breadboard grid surface pattern
        const gridHelper = new THREE.GridHelper(15, 30, 0x38bdf8, 0x334155);
        gridHelper.position.set(0.5, -1.64, 0);
        this.labGroup.add(gridHelper);
        
        // Laboratory Room Floor
        const floorGeo = new THREE.PlaneGeometry(45, 45);
        const floorMat = new THREE.MeshStandardMaterial({
            color: 0x0f172a,
            roughness: 0.8,
            metalness: 0.2
        });
        const floor = new THREE.Mesh(floorGeo, floorMat);
        floor.rotation.x = -Math.PI / 2;
        floor.position.set(0, -6.5, 0);
        floor.receiveShadow = true;
        this.labGroup.add(floor);
        
        // Subtle laboratory back wall
        const wallGeo = new THREE.PlaneGeometry(45, 25);
        const wallMat = new THREE.MeshStandardMaterial({
            color: 0x0b1322,
            roughness: 0.9,
            metalness: 0.1
        });
        const wall = new THREE.Mesh(wallGeo, wallMat);
        wall.position.set(0, 4, -12);
        this.labGroup.add(wall);
        
        // Solar Cell Pedestal / Mount Stand
        const standGeo = new THREE.CylinderGeometry(1.6, 2.0, 0.3, 32);
        const standMat = new THREE.MeshStandardMaterial({
            color: 0x334155,
            metalness: 0.85,
            roughness: 0.2
        });
        const stand = new THREE.Mesh(standGeo, standMat);
        stand.position.set(-1.0, -1.5, 0);
        stand.receiveShadow = true;
        this.labGroup.add(stand);
        
        // Try loading GLTF Floor & Wall if present
        if (this.gltfLoader) {
            this.gltfLoader.load('./models/Floor.glb', (gltf) => {
                const model = gltf.scene;
                model.position.set(0, -6.49, 0);
                model.scale.set(0.15, 0.15, 0.15);
                model.traverse(c => { if (c.isMesh) { c.receiveShadow = true; } });
                this.labGroup.add(model);
            }, undefined, () => {});
        }
    }
    
    setupSolarCell() {
        // Solar cell position center
        this.solarCellGroup.position.set(-1.0, 0, 0);
        // Tilt slightly towards user for optimal 3D perspective
        this.solarCellGroup.rotation.x = 0.12;
        this.solarCellGroup.rotation.y = -0.22;
        
        const cellWidth = 4.4;
        const cellDepth = 3.2;
        
        this.layerDefs.forEach((def, index) => {
            const group = new THREE.Group();
            group.position.y = def.nominalY;
            
            // Layer main mesh
            const geo = new THREE.BoxGeometry(cellWidth, def.thickness3D, cellDepth);
            const mat = new THREE.MeshPhysicalMaterial({
                color: def.color,
                roughness: def.roughness,
                metalness: def.metalness,
                transmission: def.transmission,
                opacity: def.opacity,
                transparent: true,
                clearcoat: 0.5,
                clearcoatRoughness: 0.1,
                reflectivity: 0.7
            });
            
            const mesh = new THREE.Mesh(geo, mat);
            mesh.castShadow = true;
            mesh.receiveShadow = true;
            mesh.userData = {
                layerIndex: index,
                def: def
            };
            group.add(mesh);
            
            // Chamfer / Edge Accent Line for visual separation
            const edgesGeo = new THREE.EdgesGeometry(geo);
            const edgesMat = new THREE.LineBasicMaterial({
                color: def.color,
                transparent: true,
                opacity: 0.65,
                linewidth: 1
            });
            const edgeLines = new THREE.LineSegments(edgesGeo, edgesMat);
            group.add(edgeLines);
            
            // If this is Layer 3 (Quantum Dot Active Layer), add visible colloidal QDs!
            if (def.id === 3) {
                this.setupQDParticlesInsideLayer(group, cellWidth, def.thickness3D, cellDepth);
            }
            
            // Add terminal lugs for top (Layer 1) and bottom (Layer 5)
            if (def.id === 1) {
                // Negative Terminal Lug on top ITO contact
                const lugGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.15, 16);
                const lugMat = new THREE.MeshStandardMaterial({ color: 0x3b82f6, metalness: 0.9, roughness: 0.2 });
                const lug = new THREE.Mesh(lugGeo, lugMat);
                lug.position.set(cellWidth / 2 - 0.25, def.thickness3D / 2 + 0.05, cellDepth / 2 - 0.3);
                group.add(lug);
                
                // Lug badge "-"
                mesh.userData.lugPos = lug.position;
            } else if (def.id === 5) {
                // Positive Terminal Lug on bottom Au contact
                const lugGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.15, 16);
                const lugMat = new THREE.MeshStandardMaterial({ color: 0xef4444, metalness: 0.9, roughness: 0.2 });
                const lug = new THREE.Mesh(lugGeo, lugMat);
                lug.position.set(cellWidth / 2 - 0.25, -def.thickness3D / 2 - 0.05, -cellDepth / 2 + 0.3);
                group.add(lug);
                mesh.userData.lugPos = lug.position;
            }
            
            this.solarCellGroup.add(group);
            this.layers.push({
                group: group,
                mesh: mesh,
                def: def,
                nominalY: def.nominalY,
                explodedY: def.explodedY,
                originalColor: def.color
            });
        });
    }
    
    setupQDParticlesInsideLayer(parentGroup, width, height, depth) {
        // Colloidal Quantum Dots suspended inside the active matrix
        const qdGroup = new THREE.Group();
        const numQDs = 90;
        
        const qdColors = [
            0xef4444, // 6.0 nm QD (Red emission, smaller bandgap)
            0xf97316, // 4.5 nm QD (Orange)
            0xeab308, // 3.8 nm QD (Yellow/Amber)
            0x06b6d4  // 2.8 nm QD (Cyan/Blue, larger bandgap)
        ];
        
        const sphereGeo = new THREE.SphereGeometry(0.065, 12, 12);
        
        for (let i = 0; i < numQDs; i++) {
            const color = qdColors[Math.floor(Math.random() * qdColors.length)];
            const sphereMat = new THREE.MeshStandardMaterial({
                color: color,
                emissive: color,
                emissiveIntensity: 0.25,
                roughness: 0.2,
                metalness: 0.4
            });
            
            const qdMesh = new THREE.Mesh(sphereGeo, sphereMat);
            qdMesh.position.set(
                (Math.random() - 0.5) * (width - 0.4),
                (Math.random() - 0.5) * (height - 0.1),
                (Math.random() - 0.5) * (depth - 0.4)
            );
            qdMesh.scale.setScalar(0.7 + Math.random() * 0.6);
            qdGroup.add(qdMesh);
        }
        
        parentGroup.add(qdGroup);
    }
    
    setupSun() {
        const sunPos = new THREE.Vector3(-5.5, 7.5, -2.5);
        this.sunGroup.position.copy(sunPos);
        
        // Sun Core Sphere
        const sunGeo = new THREE.SphereGeometry(1.6, 32, 32);
        const sunMat = new THREE.MeshStandardMaterial({
            color: 0x475569, // Dormant initial color
            emissive: 0x000000,
            emissiveIntensity: 0.0,
            roughness: 0.4,
            metalness: 0.1
        });
        const sunMesh = new THREE.Mesh(sunGeo, sunMat);
        sunMesh.userData = { isSun: true };
        this.sunGroup.add(sunMesh);
        this.sunMesh = sunMesh;
        
        // Sun Corona / Glow Mesh (outer translucent halo)
        const haloGeo = new THREE.SphereGeometry(2.1, 32, 32);
        const haloMat = new THREE.MeshBasicMaterial({
            color: 0xffaa00,
            transparent: true,
            opacity: 0.0,
            side: THREE.BackSide
        });
        const haloMesh = new THREE.Mesh(haloGeo, haloMat);
        this.sunGroup.add(haloMesh);
        this.sunGlowMesh = haloMesh;
        
        // Interactive "Touch the Sun" Pulsing Ring
        const ringGeo = new THREE.RingGeometry(2.3, 2.5, 36);
        const ringMat = new THREE.MeshBasicMaterial({
            color: 0xf59e0b,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.8
        });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.lookAt(this.camera.position);
        this.sunHintRing = ring;
        this.sunGroup.add(ring);
    }
    
    setupBulb() {
        // Bulb assembly placed at the right side of the laboratory table
        const bulbPos = new THREE.Vector3(5.2, 0.0, 0.0);
        this.bulbGroup.position.copy(bulbPos);
        
        // Socket Base / Stand
        const socketGeo = new THREE.CylinderGeometry(0.85, 1.1, 0.9, 24);
        const socketMat = new THREE.MeshStandardMaterial({
            color: 0x475569,
            metalness: 0.8,
            roughness: 0.3
        });
        const socket = new THREE.Mesh(socketGeo, socketMat);
        socket.position.y = -1.15;
        socket.castShadow = true;
        socket.receiveShadow = true;
        this.bulbGroup.add(socket);
        
        // Metallic Screw Base
        const screwGeo = new THREE.CylinderGeometry(0.55, 0.55, 0.7, 24);
        const screwMat = new THREE.MeshStandardMaterial({
            color: 0xd1d5db,
            metalness: 0.9,
            roughness: 0.25
        });
        const screw = new THREE.Mesh(screwGeo, screwMat);
        screw.position.y = -0.55;
        this.bulbGroup.add(screw);
        
        // Two electrical binding posts / terminals on the socket for wire connection
        const postGeo = new THREE.CylinderGeometry(0.09, 0.09, 0.3, 16);
        const postMat1 = new THREE.MeshStandardMaterial({ color: 0x3b82f6, metalness: 0.9 });
        const postMat2 = new THREE.MeshStandardMaterial({ color: 0xef4444, metalness: 0.9 });
        
        const post1 = new THREE.Mesh(postGeo, postMat1);
        post1.position.set(-0.6, -0.9, 0.35);
        this.bulbGroup.add(post1);
        this.bulbPost1 = post1;
        
        const post2 = new THREE.Mesh(postGeo, postMat2);
        post2.position.set(-0.6, -0.9, -0.35);
        this.bulbGroup.add(post2);
        this.bulbPost2 = post2;
        
        // Glass Envelope
        const glassGeo = new THREE.SphereGeometry(1.0, 32, 32);
        const glassMat = new THREE.MeshPhysicalMaterial({
            color: 0xffffff,
            roughness: 0.05,
            metalness: 0.05,
            transmission: 0.92,
            opacity: 0.4,
            transparent: true,
            ior: 1.5,
            reflectivity: 0.8
        });
        const glass = new THREE.Mesh(glassGeo, glassMat);
        glass.position.y = 0.5;
        this.bulbGroup.add(glass);
        
        // Tungsten Coiled Filament inside Bulb
        const filamentCurve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(-0.25, 0.1, 0),
            new THREE.Vector3(-0.15, 0.65, 0.08),
            new THREE.Vector3(0, 0.75, 0),
            new THREE.Vector3(0.15, 0.65, -0.08),
            new THREE.Vector3(0.25, 0.1, 0)
        ]);
        const filamentGeo = new THREE.TubeGeometry(filamentCurve, 32, 0.035, 8, false);
        const filamentMat = new THREE.MeshStandardMaterial({
            color: 0x334155, // Off color
            emissive: 0x000000,
            emissiveIntensity: 0.0,
            roughness: 0.3,
            metalness: 0.7
        });
        const filament = new THREE.Mesh(filamentGeo, filamentMat);
        this.bulbGroup.add(filament);
        this.bulbFilament = filament;
        
        // Filament Support Wires
        const supportMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.8, roughness: 0.3 });
        const sup1 = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.6), supportMat);
        sup1.position.set(-0.25, -0.2, 0);
        this.bulbGroup.add(sup1);
        const sup2 = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.6), supportMat);
        sup2.position.set(0.25, -0.2, 0);
        this.bulbGroup.add(sup2);
        
        // Try loading GLTF Bulb model if available
        if (this.gltfLoader) {
            this.gltfLoader.load('./models/Bulb.glb', (gltf) => {
                const model = gltf.scene;
                model.position.set(0, -1.2, 0);
                model.scale.set(0.04, 0.04, 0.04);
                model.traverse(c => {
                    if (c.isMesh) {
                        c.castShadow = true;
                        c.receiveShadow = true;
                    }
                });
                // We keep our procedural filament and point light inside for reliable emission control
            }, undefined, () => {});
        }
    }
    
    setupWires() {
        // Construct two external circuit connecting wires
        // Wire 1: Top Contact (ITO) -> Bulb Terminal 1 (Negative, Blue)
        // Wire 2: Bottom Contact (Metal) -> Bulb Terminal 2 (Positive, Red)
        
        this.updateWireGeometries();
    }
    
    updateWireGeometries() {
        // Clear previous wires if any
        while (this.wiresGroup.children.length > 0) {
            const obj = this.wiresGroup.children[0];
            this.wiresGroup.remove(obj);
        }
        
        // Calculate world coordinates of contacts
        const topLayer = this.layers[0];
        const bottomLayer = this.layers[4];
        
        const topLugWorld = new THREE.Vector3(1.2, topLayer.group.position.y + 0.2, 1.2);
        const botLugWorld = new THREE.Vector3(1.2, bottomLayer.group.position.y - 0.2, -1.2);
        this.solarCellGroup.localToWorld(topLugWorld);
        this.solarCellGroup.localToWorld(botLugWorld);
        
        const bulbTerm1World = new THREE.Vector3(-0.6, -0.9, 0.35);
        const bulbTerm2World = new THREE.Vector3(-0.6, -0.9, -0.35);
        this.bulbGroup.localToWorld(bulbTerm1World);
        this.bulbGroup.localToWorld(bulbTerm2World);
        
        // Wire 1 Curve (Top ITO contact -> Bulb Terminal 1)
        this.wireCurve1 = new THREE.CatmullRomCurve3([
            topLugWorld,
            new THREE.Vector3((topLugWorld.x + bulbTerm1World.x) * 0.35, topLugWorld.y + 0.7, topLugWorld.z + 0.8),
            new THREE.Vector3((topLugWorld.x + bulbTerm1World.x) * 0.75, -0.8, (topLugWorld.z + bulbTerm1World.z) * 0.5 + 0.9),
            bulbTerm1World
        ]);
        
        // Wire 2 Curve (Bottom Metal contact -> Bulb Terminal 2)
        this.wireCurve2 = new THREE.CatmullRomCurve3([
            botLugWorld,
            new THREE.Vector3((botLugWorld.x + bulbTerm2World.x) * 0.35, botLugWorld.y - 0.4, botLugWorld.z - 0.8),
            new THREE.Vector3((botLugWorld.x + bulbTerm2World.x) * 0.75, -1.2, (botLugWorld.z + bulbTerm2World.z) * 0.5 - 0.9),
            bulbTerm2World
        ]);
        
        // Tube geometry for Wire 1 (Blue / Negative)
        const wire1Geo = new THREE.TubeGeometry(this.wireCurve1, 48, 0.055, 12, false);
        const wire1Mat = new THREE.MeshStandardMaterial({
            color: 0x2563eb,
            metalness: 0.6,
            roughness: 0.35
        });
        const wire1Mesh = new THREE.Mesh(wire1Geo, wire1Mat);
        wire1Mesh.castShadow = true;
        this.wiresGroup.add(wire1Mesh);
        
        // Tube geometry for Wire 2 (Red / Positive)
        const wire2Geo = new THREE.TubeGeometry(this.wireCurve2, 48, 0.055, 12, false);
        const wire2Mat = new THREE.MeshStandardMaterial({
            color: 0xdc2626,
            metalness: 0.6,
            roughness: 0.35
        });
        const wire2Mesh = new THREE.Mesh(wire2Geo, wire2Mat);
        wire2Mesh.castShadow = true;
        this.wiresGroup.add(wire2Mesh);
    }
    
    setupSunlightRays() {
        // Particle system for sunlight photon rays directed toward solar cell
        const rayCount = 180;
        const positions = new Float32Array(rayCount * 3);
        const velocities = new Float32Array(rayCount * 3);
        const opacities = new Float32Array(rayCount);
        
        const sunPos = new THREE.Vector3(-5.5, 7.5, -2.5);
        const cellPos = new THREE.Vector3(-1.0, 0.9, 0);
        
        for (let i = 0; i < rayCount; i++) {
            const t = Math.random();
            positions[i * 3 + 0] = THREE.MathUtils.lerp(sunPos.x, cellPos.x, t) + (Math.random() - 0.5) * 1.8;
            positions[i * 3 + 1] = THREE.MathUtils.lerp(sunPos.y, cellPos.y, t) + (Math.random() - 0.5) * 0.8;
            positions[i * 3 + 2] = THREE.MathUtils.lerp(sunPos.z, cellPos.z, t) + (Math.random() - 0.5) * 1.8;
            
            velocities[i * 3 + 0] = (cellPos.x - sunPos.x) * (0.015 + Math.random() * 0.01);
            velocities[i * 3 + 1] = (cellPos.y - sunPos.y) * (0.015 + Math.random() * 0.01);
            velocities[i * 3 + 2] = (cellPos.z - sunPos.z) * (0.015 + Math.random() * 0.01);
            
            opacities[i] = Math.random();
        }
        
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        
        // Golden sunlight glowing particle texture
        const canvas = document.createElement('canvas');
        canvas.width = 64;
        canvas.height = 64;
        const ctx = canvas.getContext('2d');
        const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
        grad.addColorStop(0, 'rgba(255, 240, 160, 1)');
        grad.addColorStop(0.4, 'rgba(255, 180, 50, 0.8)');
        grad.addColorStop(1, 'rgba(255, 120, 0, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 64, 64);
        
        const texture = new THREE.CanvasTexture(canvas);
        const mat = new THREE.PointsMaterial({
            color: 0xffe066,
            size: 0.35,
            map: texture,
            transparent: true,
            opacity: 0.0,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });
        
        this.sunRaysParticles = new THREE.Points(geo, mat);
        this.sunRaysParticles.userData = {
            velocities: velocities,
            sunPos: sunPos,
            cellPos: cellPos
        };
        this.effectsGroup.add(this.sunRaysParticles);
    }
    
    setupChargeCarriers() {
        // Electrons (Blue) and Holes (Red) moving inside the solar cell
        // Electrons move UP toward ITO (+Y)
        // Holes move DOWN toward Metal (-Y)
        const carrierCount = 140; // 70 pairs
        const positions = new Float32Array(carrierCount * 3);
        const colors = new Float32Array(carrierCount * 3);
        const carrierData = [];
        
        for (let i = 0; i < carrierCount; i++) {
            const isElectron = i % 2 === 0;
            const x = (Math.random() - 0.5) * 3.8;
            const z = (Math.random() - 0.5) * 2.8;
            const y = (Math.random() - 0.5) * 0.3; // Generated in QD active layer
            
            positions[i * 3 + 0] = x;
            positions[i * 3 + 1] = y;
            positions[i * 3 + 2] = z;
            
            if (isElectron) {
                // Blue electron
                colors[i * 3 + 0] = 0.23;
                colors[i * 3 + 1] = 0.51;
                colors[i * 3 + 2] = 0.96;
            } else {
                // Red hole
                colors[i * 3 + 0] = 0.94;
                colors[i * 3 + 1] = 0.27;
                colors[i * 3 + 2] = 0.27;
            }
            
            carrierData.push({
                isElectron: isElectron,
                initY: y,
                speed: 0.012 + Math.random() * 0.018,
                life: Math.random()
            });
        }
        
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        
        // Glow particle texture
        const canvas = document.createElement('canvas');
        canvas.width = 64;
        canvas.height = 64;
        const ctx = canvas.getContext('2d');
        const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
        grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
        grad.addColorStop(0.3, 'rgba(255, 255, 255, 0.9)');
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 64, 64);
        
        const texture = new THREE.CanvasTexture(canvas);
        const mat = new THREE.PointsMaterial({
            size: 0.22,
            vertexColors: true,
            map: texture,
            transparent: true,
            opacity: 0.0,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });
        
        this.carrierParticles = new THREE.Points(geo, mat);
        this.carrierParticles.userData = { carrierData: carrierData };
        this.solarCellGroup.add(this.carrierParticles);
    }
    
    setupWireCurrentFlow() {
        // Glowing beads flowing through external wire circuit
        const beadCount = 36;
        const beadGeo = new THREE.SphereGeometry(0.09, 12, 12);
        const beadMat1 = new THREE.MeshBasicMaterial({ color: 0x60a5fa, transparent: true, opacity: 0 });
        const beadMat2 = new THREE.MeshBasicMaterial({ color: 0xf87171, transparent: true, opacity: 0 });
        
        this.wireBeads = [];
        
        for (let i = 0; i < beadCount; i++) {
            const isWire1 = i < beadCount / 2;
            const mesh = new THREE.Mesh(beadGeo, isWire1 ? beadMat1 : beadMat2);
            this.wiresGroup.add(mesh);
            this.wireBeads.push({
                mesh: mesh,
                isWire1: isWire1,
                progress: (i % (beadCount / 2)) / (beadCount / 2)
            });
        }
    }
    
    setup3DLabels() {
        // 3D Callout Tags and Labels for layers
        this.layerLabelsGroup = new THREE.Group();
        this.solarCellGroup.add(this.layerLabelsGroup);
        
        this.layerDefs.forEach((def, index) => {
            const labelGroup = new THREE.Group();
            
            // Connecting leader line
            const lineGeo = new THREE.BufferGeometry().setFromPoints([
                new THREE.Vector3(2.3, 0, 0),
                new THREE.Vector3(3.6, 0, 0)
            ]);
            const lineMat = new THREE.LineDashedMaterial({
                color: def.color,
                dashSize: 0.15,
                gapSize: 0.1,
                transparent: true,
                opacity: 0.75
            });
            const line = new THREE.Line(lineGeo, lineMat);
            line.computeLineDistances();
            labelGroup.add(line);
            
            // Label Badge Sprite
            const canvas = document.createElement('canvas');
            canvas.width = 380;
            canvas.height = 90;
            const ctx = canvas.getContext('2d');
            
            ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
            ctx.strokeStyle = `#${def.color.toString(16).padStart(6, '0')}`;
            ctx.lineWidth = 4;
            
            // Rounded rect
            ctx.beginPath();
            ctx.roundRect(4, 4, 372, 82, 12);
            ctx.fill();
            ctx.stroke();
            
            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 24px Inter, system-ui, sans-serif';
            ctx.fillText(`L${def.id}: ${def.shortName}`, 16, 38);
            
            ctx.fillStyle = '#94a3b8';
            ctx.font = '18px Inter, system-ui, sans-serif';
            ctx.fillText(`${def.material} (${def.thicknessNm})`, 16, 68);
            
            const texture = new THREE.CanvasTexture(canvas);
            const spriteMat = new THREE.SpriteMaterial({
                map: texture,
                transparent: true,
                opacity: 0.88,
                depthTest: false
            });
            const sprite = new THREE.Sprite(spriteMat);
            sprite.position.set(5.2, 0, 0);
            sprite.scale.set(3.2, 0.75, 1.0);
            labelGroup.add(sprite);
            
            labelGroup.position.y = def.nominalY;
            this.layerLabelsGroup.add(labelGroup);
            this.layerLabels.push(labelGroup);
        });
    }
    
    setupRaycasting() {
        this.raycaster = new THREE.Raycaster();
        this.mouse = new THREE.Vector2();
        
        const onPointerMove = (e) => {
            const rect = this.renderer.domElement.getBoundingClientRect();
            this.mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            this.mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
            
            this.checkHover();
        };
        
        const onPointerDown = (e) => {
            const rect = this.renderer.domElement.getBoundingClientRect();
            this.mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            this.mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
            
            this.handleClick();
        };
        
        this.renderer.domElement.addEventListener('pointermove', onPointerMove);
        this.renderer.domElement.addEventListener('pointerdown', onPointerDown);
    }
    
    checkHover() {
        this.raycaster.setFromCamera(this.mouse, this.camera);
        
        // Collect interactable meshes
        const interactables = [];
        if (this.sunMesh) interactables.push(this.sunMesh);
        this.layers.forEach(l => interactables.push(l.mesh));
        
        const intersects = this.raycaster.intersectObjects(interactables, false);
        
        if (intersects.length > 0) {
            const hit = intersects[0].object;
            this.container.style.cursor = 'pointer';
            
            if (this.hoveredObject !== hit) {
                // Reset old hover
                if (this.hoveredObject && this.hoveredObject.material) {
                    if (this.hoveredObject.userData.layerIndex !== undefined) {
                        const lIdx = this.hoveredObject.userData.layerIndex;
                        this.hoveredObject.material.emissive.setHex(0x000000);
                    }
                }
                
                this.hoveredObject = hit;
                
                // Set new hover highlight
                if (hit.userData.layerIndex !== undefined) {
                    hit.material.emissive.setHex(0x38bdf8);
                    hit.material.emissiveIntensity = 0.25;
                }
            }
        } else {
            this.container.style.cursor = 'default';
            if (this.hoveredObject && this.hoveredObject.material) {
                if (this.hoveredObject.userData.layerIndex !== undefined) {
                    this.hoveredObject.material.emissive.setHex(0x000000);
                }
            }
            this.hoveredObject = null;
        }
    }
    
    handleClick() {
        this.raycaster.setFromCamera(this.mouse, this.camera);
        
        const interactables = [];
        if (this.sunMesh) interactables.push(this.sunMesh);
        this.layers.forEach(l => interactables.push(l.mesh));
        
        const intersects = this.raycaster.intersectObjects(interactables, false);
        
        if (intersects.length > 0) {
            const hit = intersects[0].object;
            
            if (hit.userData.isSun) {
                // Sun clicked!
                if (this.onSunClicked) this.onSunClicked();
            } else if (hit.userData.layerIndex !== undefined) {
                const idx = hit.userData.layerIndex;
                this.selectLayer(idx);
            }
        }
    }
    
    selectLayer(index) {
        this.selectedLayerIndex = index;
        const def = this.layerDefs[index];
        
        // Highlight selected layer mesh
        this.layers.forEach((l, i) => {
            if (i === index) {
                l.mesh.material.emissive.setHex(0x38bdf8);
                l.mesh.material.emissiveIntensity = 0.45;
            } else {
                l.mesh.material.emissive.setHex(0x000000);
            }
        });
        
        if (this.onLayerSelected) {
            this.onLayerSelected(def);
        }
    }
    
    setExploded(exploded) {
        this.isExploded = exploded;
        this.targetExplosion = exploded ? 1.0 : 0.0;
    }
    
    setCameraPreset(preset) {
        if (!this.camera) return;
        
        switch (preset) {
            case 'solar-cell':
                this.camera.position.set(-1.0, 1.2, 5.5);
                if (this.controls) this.controls.target.set(-1.0, 0, 0);
                break;
            case 'bulb':
                this.camera.position.set(5.2, 2.4, 4.8);
                if (this.controls) this.controls.target.set(5.2, 0.4, 0);
                break;
            case 'top':
                this.camera.position.set(0.5, 12.0, 0.5);
                if (this.controls) this.controls.target.set(0.5, 0, 0);
                break;
            case 'default':
            default:
                this.camera.position.set(1.5, 4.5, 11.5);
                if (this.controls) this.controls.target.set(0.5, 0.2, 0);
                break;
        }
        if (this.controls) this.controls.update();
    }
    
    onWindowResize() {
        const width = this.container.clientWidth;
        const height = this.container.clientHeight;
        
        if (this.camera && this.renderer) {
            this.camera.aspect = width / height;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(width, height);
        }
    }
    
    animate() {
        requestAnimationFrame(() => this.animate());
        
        const delta = this.clock.getDelta();
        const time = this.clock.getElapsedTime();
        
        // Update controls
        if (this.controls) this.controls.update();
        
        // Update Layer Explosion Animation (smooth lerp)
        const expDelta = this.targetExplosion - this.explosionProgress;
        if (Math.abs(expDelta) > 0.001) {
            this.explosionProgress += expDelta * 0.08;
            
            this.layers.forEach((l, i) => {
                const targetY = THREE.MathUtils.lerp(l.nominalY, l.explodedY, this.explosionProgress);
                l.group.position.y = targetY;
                if (this.layerLabels[i]) {
                    this.layerLabels[i].position.y = targetY;
                }
            });
            
            // Re-anchor wires to moving lugs
            this.updateWireGeometries();
        }
        
        // Sun Animation & State
        const isSunActive = this.simulation.isActive;
        const irradiance = this.simulation.irradiance;
        const irradRatio = isSunActive ? (irradiance / 1000.0) : 0.0;
        
        if (this.sunMesh) {
            if (isSunActive) {
                this.sunMesh.material.color.setHex(0xffffff);
                this.sunMesh.material.emissive.setHex(0xff7700);
                this.sunMesh.material.emissiveIntensity = 1.2 + 0.8 * irradRatio + Math.sin(time * 3) * 0.15;
                
                if (this.sunGlowMesh) {
                    this.sunGlowMesh.material.opacity = 0.45 + 0.25 * irradRatio + Math.sin(time * 2.5) * 0.1;
                    this.sunGlowMesh.scale.setScalar(1.0 + Math.sin(time * 2) * 0.04);
                }
                
                if (this.sunLight) {
                    this.sunLight.intensity = (1.5 + 1.2 * irradRatio);
                }
                
                if (this.sunHintRing) {
                    this.sunHintRing.visible = false;
                }
            } else {
                // Dormant Sun with subtle invite pulse
                this.sunMesh.material.color.setHex(0x475569);
                this.sunMesh.material.emissive.setHex(0x1e293b);
                this.sunMesh.material.emissiveIntensity = 0.2;
                
                if (this.sunGlowMesh) {
                    this.sunGlowMesh.material.opacity = 0.0;
                }
                
                if (this.sunLight) {
                    this.sunLight.intensity = 0.0;
                }
                
                if (this.sunHintRing) {
                    this.sunHintRing.visible = true;
                    this.sunHintRing.lookAt(this.camera.position);
                    this.sunHintRing.scale.setScalar(1.0 + Math.sin(time * 4) * 0.08);
                    this.sunHintRing.material.opacity = 0.5 + Math.sin(time * 4) * 0.35;
                }
            }
        }
        
        // Bulb Filament & Illumination Animation
        const power_mW = isSunActive ? this.simulation.state.Pop : 0.0;
        const maxExpectedPower = 20.0; // mW nominal peak
        const powerRatio = Math.min(1.0, power_mW / maxExpectedPower);
        
        if (this.bulbFilament) {
            if (isSunActive && power_mW > 0.05) {
                // Bulb ON: color shifts from warm orange to bright incandescence
                this.bulbFilament.material.emissive.setRGB(
                    1.0,
                    0.5 + 0.5 * powerRatio,
                    0.1 + 0.7 * powerRatio
                );
                this.bulbFilament.material.emissiveIntensity = 0.5 + 3.5 * powerRatio;
                
                if (this.bulbLight) {
                    this.bulbLight.intensity = 0.2 + 2.2 * powerRatio;
                    this.bulbLight.color.setRGB(1.0, 0.85 + 0.15 * powerRatio, 0.4 + 0.5 * powerRatio);
                }
            } else {
                // Bulb OFF
                this.bulbFilament.material.emissive.setHex(0x000000);
                this.bulbFilament.material.emissiveIntensity = 0.0;
                if (this.bulbLight) {
                    this.bulbLight.intensity = 0.0;
                }
            }
        }
        
        // Sunlight Photon Particles Animation
        if (this.sunRaysParticles) {
            this.sunRaysParticles.visible = this.showRays && isSunActive;
            if (this.sunRaysParticles.visible) {
                const pos = this.sunRaysParticles.geometry.attributes.position.array;
                const vels = this.sunRaysParticles.userData.velocities;
                const sunPos = this.sunRaysParticles.userData.sunPos;
                const cellPos = this.sunRaysParticles.userData.cellPos;
                
                this.sunRaysParticles.material.opacity = 0.45 + 0.35 * irradRatio;
                
                for (let i = 0; i < pos.length / 3; i++) {
                    pos[i * 3 + 0] += vels[i * 3 + 0] * (0.8 + irradRatio * 0.6);
                    pos[i * 3 + 1] += vels[i * 3 + 1] * (0.8 + irradRatio * 0.6);
                    pos[i * 3 + 2] += vels[i * 3 + 2] * (0.8 + irradRatio * 0.6);
                    
                    // Reset if reached cell
                    if (pos[i * 3 + 1] <= cellPos.y + 0.2) {
                        pos[i * 3 + 0] = sunPos.x + (Math.random() - 0.5) * 1.5;
                        pos[i * 3 + 1] = sunPos.y + (Math.random() - 0.5) * 0.8;
                        pos[i * 3 + 2] = sunPos.z + (Math.random() - 0.5) * 1.5;
                    }
                }
                this.sunRaysParticles.geometry.attributes.position.needsUpdate = true;
            }
        }
        
        // Charge Carriers (Electrons & Holes) Animation
        if (this.carrierParticles) {
            this.carrierParticles.visible = this.showCarriers && isSunActive;
            if (this.carrierParticles.visible) {
                this.carrierParticles.material.opacity = 0.95;
                const pos = this.carrierParticles.geometry.attributes.position.array;
                const data = this.carrierParticles.userData.carrierData;
                
                const topY = this.layers[0].group.position.y + 0.15;
                const botY = this.layers[4].group.position.y - 0.15;
                
                for (let i = 0; i < data.length; i++) {
                    const c = data[i];
                    if (c.isElectron) {
                        // Blue electron drifts UPWARD toward ITO
                        pos[i * 3 + 1] += c.speed;
                        if (pos[i * 3 + 1] >= topY) {
                            pos[i * 3 + 1] = (Math.random() - 0.5) * 0.2; // Respawn in active layer
                            pos[i * 3 + 0] = (Math.random() - 0.5) * 3.8;
                            pos[i * 3 + 2] = (Math.random() - 0.5) * 2.8;
                        }
                    } else {
                        // Red hole drifts DOWNWARD toward Metal
                        pos[i * 3 + 1] -= c.speed;
                        if (pos[i * 3 + 1] <= botY) {
                            pos[i * 3 + 1] = (Math.random() - 0.5) * 0.2; // Respawn in active layer
                            pos[i * 3 + 0] = (Math.random() - 0.5) * 3.8;
                            pos[i * 3 + 2] = (Math.random() - 0.5) * 2.8;
                        }
                    }
                }
                this.carrierParticles.geometry.attributes.position.needsUpdate = true;
            }
        }
        
        // Wire Current Flow (Electron Beads along Wires)
        if (this.wireBeads.length > 0) {
            const hasCurrent = isSunActive && (this.simulation.state.Iop > 0.05);
            const currentSpeed = hasCurrent ? Math.min(0.015, Math.max(0.002, (this.simulation.state.Iop / 25.0) * 0.012)) : 0;
            
            this.wireBeads.forEach(b => {
                b.mesh.visible = this.showWireFlow && hasCurrent;
                if (b.mesh.visible) {
                    b.mesh.material.opacity = 0.9;
                    b.progress = (b.progress + currentSpeed) % 1.0;
                    
                    const curve = b.isWire1 ? this.wireCurve1 : this.wireCurve2;
                    if (curve) {
                        const pt = curve.getPointAt(b.progress);
                        if (pt) b.mesh.position.copy(pt);
                    }
                }
            });
        }
        
        // Layer Labels visibility
        if (this.layerLabelsGroup) {
            this.layerLabelsGroup.visible = this.showLabels;
            if (this.showLabels) {
                // Billboard sprites toward camera
                this.layerLabels.forEach(grp => {
                    const sprite = grp.children[1];
                    if (sprite) {
                        // Maintain readable orientation
                    }
                });
            }
        }
        
        // Render Scene
        if (this.renderer && this.scene && this.camera) {
            this.renderer.render(this.scene, this.camera);
        }
    }
}

// Export for browser
if (typeof window !== "undefined") {
    window.LabScene3D = LabScene3D;
}
