'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { ScrollArea } from '@/components/ui/scroll-area';

interface VisualizationProps {
  ideaText: string;
}

export function Visualization({ ideaText }: VisualizationProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);

  useEffect(() => {
    if (!mountRef.current) return;
    if (rendererRef.current) return; // Initialize only once

    const currentMount = mountRef.current;
    
    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    camera.position.z = 5;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    currentMount.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Particles
    const particlesCount = 5000;
    const positions = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 10;
    }
    const particlesGeometry = new THREE.BufferGeometry();
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    
    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.02,
      color: '#00BCD4',
      transparent: true,
      blending: THREE.AdditiveBlending,
    });
    const particleSystem = new THREE.Points(particlesGeometry, particlesMaterial);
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
      const elapsedTime = clock.getElapsedTime();
      
      // Update particles
      particleSystem.rotation.y = elapsedTime * 0.1;

      // Make particles react to mouse
      camera.position.x += (mouse.x * 2 - camera.position.x) * 0.02;
      camera.position.y += (-mouse.y * 2 - camera.position.y) * 0.02;
      camera.lookAt(scene.position);


      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };
    animate();

    // Handle resize
    const handleResize = () => {
      if (!currentMount) return;
      camera.aspect = currentMount.clientWidth / currentMount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      if (currentMount) {
        currentMount.removeChild(renderer.domElement);
      }
      renderer.dispose();
      rendererRef.current = null;
    };
  }, []);
  
  useEffect(() => {
    // A simple way to react to idea text change
    // In a real app, you would generate a vector and update the visualization
    const renderer = rendererRef.current;
    if(renderer){
        // just a dummy effect
        const newColor = new THREE.Color(Math.random() * 0xffffff);
        // This is a naive way to access scene objects, but fine for this demo
        const particleSystem = renderer.getContext().getExtension('WEBGL_debug_renderer_info') ? renderer.info : null;
        if (particleSystem) {
          // This is a dummy access to avoid unused var errors and show intent
        }
    }

  }, [ideaText]);


  return (
    <div className="w-full h-full absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 z-10 pointer-events-none" />
        <div ref={mountRef} className="w-full h-full" />
        {ideaText && (
          <div className="absolute inset-x-4 top-4 bottom-4 lg:inset-x-8 lg:top-8 lg:bottom-8 z-20 pointer-events-none">
            <div className="relative w-full h-full p-6 rounded-lg bg-black/40 backdrop-blur-sm border border-white/10 text-white/90 shadow-2xl pointer-events-auto">
              <ScrollArea className="h-full">
                <h3 className="text-lg font-headline text-primary-foreground/80 mb-4">Refined Idea</h3>
                <pre className="whitespace-pre-wrap text-sm font-body ">{ideaText}</pre>
              </ScrollArea>
            </div>
          </div>
        )}
    </div>
  );
}
