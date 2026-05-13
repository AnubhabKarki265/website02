/* ========================================
   TRATTORIA BELLA - 3D HERO SCENE
   Uses Three.js for floating 3D food animation
   ======================================== */

(function() {
    'use strict';

    const canvas = document.getElementById('three-canvas');
    if (!canvas) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ 
        canvas: canvas, 
        antialias: true, 
        alpha: true 
    });
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xffffff, 1.5);
    mainLight.position.set(5, 5, 5);
    mainLight.castShadow = true;
    mainLight.shadow.mapSize.width = 1024;
    mainLight.shadow.mapSize.height = 1024;
    scene.add(mainLight);

    const fillLight = new THREE.DirectionalLight(0xffd4a3, 0.8);
    fillLight.position.set(-5, 0, 2);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xc41e3a, 0.5);
    rimLight.position.set(0, -5, -5);
    scene.add(rimLight);

    // Create floating pasta swirl (Torus Knot)
    const pastaGeometry = new THREE.TorusKnotGeometry(1, 0.35, 128, 32, 2, 3);
    const pastaMaterial = new THREE.MeshPhysicalMaterial({
        color: 0xD4A574,
        metalness: 0.1,
        roughness: 0.3,
        clearcoat: 0.8,
        clearcoatRoughness: 0.2,
        emissive: 0x332211,
        emissiveIntensity: 0.1,
    });
    const pastaMesh = new THREE.Mesh(pastaGeometry, pastaMaterial);
    pastaMesh.castShadow = true;
    pastaMesh.receiveShadow = true;
    scene.add(pastaMesh);

    // Tomato sauce spheres (small red spheres on the pasta)
    const sauceGeometry = new THREE.SphereGeometry(0.12, 16, 16);
    const sauceMaterial = new THREE.MeshPhysicalMaterial({
        color: 0xC41E3A,
        metalness: 0.0,
        roughness: 0.1,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
    });

    const saucePositions = [
        { x: 0.8, y: 0.5, z: 0.3 },
        { x: -0.6, y: 0.8, z: -0.2 },
        { x: 0.3, y: -0.7, z: 0.5 },
        { x: -0.4, y: -0.5, z: -0.4 },
        { x: 0.6, y: 0.2, z: -0.6 },
        { x: -0.8, y: -0.3, z: 0.2 },
        { x: 0.2, y: 0.9, z: 0.1 },
        { x: -0.2, y: -0.9, z: -0.3 },
    ];

    saucePositions.forEach(pos => {
        const sauce = new THREE.Mesh(sauceGeometry, sauceMaterial);
        sauce.position.set(pos.x, pos.y, pos.z);
        sauce.castShadow = true;
        pastaMesh.add(sauce);
    });

    // Basil leaves (green flattened spheres)
    const basilGeometry = new THREE.SphereGeometry(0.15, 16, 8);
    basilGeometry.scale(1, 0.3, 1.5);
    const basilMaterial = new THREE.MeshPhysicalMaterial({
        color: 0x2D5016,
        metalness: 0.0,
        roughness: 0.4,
        clearcoat: 0.5,
    });

    const basilPositions = [
        { x: 0.5, y: 0.7, z: 0.1, rot: 0.5 },
        { x: -0.7, y: 0.3, z: 0.4, rot: 1.2 },
        { x: 0.1, y: -0.6, z: -0.3, rot: 2.1 },
        { x: -0.3, y: 0.6, z: -0.5, rot: 0.8 },
    ];

    basilPositions.forEach((pos, i) => {
        const basil = new THREE.Mesh(basilGeometry, basilMaterial);
        basil.position.set(pos.x, pos.y, pos.z);
        basil.rotation.set(pos.rot, pos.rot * 2, pos.rot * 0.5);
        basil.castShadow = true;
        pastaMesh.add(basil);
    });

    // Floating particles (parmesan cheese dust)
    const particleCount = 60;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const velocities = [];

    for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 6;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 6;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
        velocities.push({
            x: (Math.random() - 0.5) * 0.01,
            y: (Math.random() - 0.5) * 0.01,
            z: (Math.random() - 0.5) * 0.01,
        });
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const particleMaterial = new THREE.PointsMaterial({
        color: 0xFFF8E7,
        size: 0.05,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // Mouse interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetRotationX = 0;
    let targetRotationY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth) * 2 - 1;
        mouseY = (e.clientY / window.innerHeight) * 2 - 1;
    });

    // Animation loop
    let time = 0;
    const clock = new THREE.Clock();

    function animate() {
        requestAnimationFrame(animate);
        const delta = clock.getDelta();
        time += delta;

        // Rotate pasta
        pastaMesh.rotation.y += 0.005;
        pastaMesh.rotation.x = Math.sin(time * 0.5) * 0.1;

        // Floating motion
        pastaMesh.position.y = Math.sin(time * 0.8) * 0.15;
        pastaMesh.position.x = Math.cos(time * 0.6) * 0.1;

        // Mouse influence
        targetRotationY = mouseX * 0.3;
        targetRotationX = mouseY * 0.3;

        pastaMesh.rotation.y += (targetRotationY - pastaMesh.rotation.y) * 0.02;
        pastaMesh.rotation.x += (targetRotationX - pastaMesh.rotation.x) * 0.02;

        // Animate particles
        const posArray = particleGeometry.attributes.position.array;
        for (let i = 0; i < particleCount; i++) {
            posArray[i * 3] += velocities[i].x + Math.sin(time + i) * 0.002;
            posArray[i * 3 + 1] += velocities[i].y + Math.cos(time + i) * 0.002;
            posArray[i * 3 + 2] += velocities[i].z;

            // Reset particles that go too far
            if (Math.abs(posArray[i * 3]) > 4) posArray[i * 3] *= -0.9;
            if (Math.abs(posArray[i * 3 + 1]) > 4) posArray[i * 3 + 1] *= -0.9;
            if (Math.abs(posArray[i * 3 + 2]) > 3) posArray[i * 3 + 2] *= -0.9;
        }
        particleGeometry.attributes.position.needsUpdate = true;

        // Slowly rotate particle system
        particles.rotation.y += 0.001;

        renderer.render(scene, camera);
    }

    animate();

    // Handle resize
    function handleResize() {
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;

        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
    }

    window.addEventListener('resize', handleResize);

    // Intersection Observer for performance - pause when not visible
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                renderer.setAnimationLoop(animate);
            } else {
                renderer.setAnimationLoop(null);
            }
        });
    }, { threshold: 0.1 });

    observer.observe(canvas);

})();
