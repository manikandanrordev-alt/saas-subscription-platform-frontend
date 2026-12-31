import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function MetallicSculpture() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#090807');

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 6.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    // Sculptural ribbed metallic torus knot positioned on the left
    const geometry = new THREE.TorusKnotGeometry(1.65, 0.48, 220, 48, 2, 3);
    const material = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#2b2620'),
      metalness: 0.92,
      roughness: 0.22,
      wireframe: true,
    });
    const innerMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#141210'),
      metalness: 0.95,
      roughness: 0.28,
    });

    const group = new THREE.Group();
    const wireMesh = new THREE.Mesh(geometry, material);
    const solidMesh = new THREE.Mesh(geometry, innerMaterial);
    group.add(solidMesh);
    group.add(wireMesh);
    group.position.set(-1.35, 0.05, 0);
    scene.add(group);

    // Warm champagne rim lighting
    const keyLight = new THREE.DirectionalLight('#f3dfb8', 3.5);
    keyLight.position.set(-4, 3, 4);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight('#d4b47c', 8, 18);
    rimLight.position.set(1.5, -2, 3);
    scene.add(rimLight);

    const ambient = new THREE.AmbientLight('#3a3228', 1.2);
    scene.add(ambient);

    let targetX = 0;
    let targetY = 0;
    const onMouseMove = (e) => {
      if (prefersReducedMotion) return;
      targetX = (e.clientX / window.innerWidth - 0.5) * 0.35;
      targetY = (e.clientY / window.innerHeight - 0.5) * 0.25;
    };
    window.addEventListener('mousemove', onMouseMove);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let animId;
    const animate = () => {
      if (!prefersReducedMotion) {
        group.rotation.y += 0.0022;
        group.rotation.x += 0.0008;
        camera.position.x += (targetX - camera.position.x) * 0.04;
        camera.position.y += (-targetY - camera.position.y) * 0.04;
        camera.lookAt(-0.4, 0, 0);
      }
      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      innerMaterial.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true" />;
}
