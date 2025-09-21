'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { View, Problem, Solution } from '@/lib/types';

interface VisualizationProps {
  view: View;
  problems: Problem[];
  selectedProblem: Problem | null | undefined;
  selectedSolution: Solution | null | undefined;
}

export function Visualization({ view, problems, selectedProblem, selectedSolution }: VisualizationProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const particlesRef = useRef<THREE.Points | null>(null);
  const requestRef = useRef<number>();

  useEffect(() => {
    if (!mountRef.current || rendererRef.current) return; // Initialize only once

    const currentMount = mountRef.current;
    
    // Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    camera.position.z = 5;
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    currentMount.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Particles
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.02,
      sizeAttenuation: true,
      color: new THREE.Color('#00BCD4'),
      transparent: true,
      blending: THREE.AdditiveBlending,
    });
    const particleSystem = new THREE.Points(particlesGeometry, particlesMaterial);
    particlesRef.current = particleSystem;
    scene.add(particleSystem);
    
    // Mouse tracking
    const mouse = new THREE.Vector2();
    const handleMouseMove = (event: MouseEvent) => {
        const rect = currentMount.getBoundingClientRect();
        mouse.x = ((event.clientX - rect.left) / currentMount.clientWidth) * 2 - 1;
        mouse.y = -((event.clientY - rect.top) / currentMount.clientHeight) * 2 + 1;
    }
    window.addEventListener('mousemove', handleMouseMove);

    // Animation loop
    const clock = new THREE.Clock();
    const animate = () => {
      requestRef.current = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();
      
      if (particlesRef.current) {
        particlesRef.current.rotation.y = elapsedTime * 0.1;
      }
      
      if (cameraRef.current) {
        camera.position.x += (mouse.x * 2 - camera.position.x) * 0.02;
        camera.position.y += (-mouse.y * 2 - camera.position.y) * 0.02;
        camera.lookAt(scene.position);
      }


      renderer.render(scene, camera);
    };
    animate();

    // Handle resize
    const handleResize = () => {
      if (!currentMount || !rendererRef.current || !cameraRef.current) return;
      cameraRef.current.aspect = currentMount.clientWidth / currentMount.clientHeight;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(currentMount.clientWidth, currentMount.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
      if (currentMount && rendererRef.current) {
        currentMount.removeChild(rendererRef.current.domElement);
      }
      rendererRef.current?.dispose();
      rendererRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!particlesRef.current) return;

    let particleCount = 2000;
    let color = '#888888';

    switch(view) {
        case 'idea':
            particleCount = 1000;
            color = '#ffffff';
            break;
        case 'existing-solutions':
            particleCount = 2500;
            color = '#00BCD4'; // Accent
            break;
        case 'problems':
            particleCount = 2000 + problems.length * 200;
            color = '#FBBF24'; // Yellow
            break;
        case 'solutions':
            particleCount = 3000 + (selectedProblem?.solutions?.length || 0) * 300;
            color = '#4ADE80'; // Green
            break;
        case 'analysis':
             particleCount = 5000 + (selectedSolution?.analysis?.benefits.length || 0 + selectedSolution?.analysis?.risks.length || 0) * 400;
             color = '#A78BFA'; // Purple
            break;
    }
    
    (particlesRef.current.material as THREE.PointsMaterial).color.set(color);

    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 10;
    }

    particlesRef.current.geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesRef.current.geometry.attributes.position.needsUpdate = true;

  }, [view, problems, selectedProblem, selectedSolution]);
  
  return (
    <div className="w-full h-full absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 z-10 pointer-events-none" />
        <div ref={mountRef} className="w-full h-full" />
    </div>
  );
}
