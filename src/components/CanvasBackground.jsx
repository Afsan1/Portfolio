import React, { useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Environment, Stars, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

const Shape = ({ position, rotation, type, color, scale }) => {
  const meshRef = useRef();
  const { mouse } = useThree();

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    
    // Basic rotation
    meshRef.current.rotation.x += delta * 0.2;
    meshRef.current.rotation.y += delta * 0.3;

    // Mouse parallax
    const targetX = (mouse.x * 2);
    const targetY = (mouse.y * 2);
    
    meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, position[0] + targetX, 0.1);
    meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, position[1] + targetY, 0.1);
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={meshRef} position={position} rotation={rotation} scale={scale}>
        {type === 'box' && <boxGeometry args={[1, 1, 1]} />}
        {type === 'torus' && <torusGeometry args={[0.8, 0.3, 16, 32]} />}
        {type === 'icosahedron' && <icosahedronGeometry args={[1, 0]} />}
        {type === 'octahedron' && <octahedronGeometry args={[1, 0]} />}
        <meshStandardMaterial 
          color={color} 
          wireframe={Math.random() > 0.5} 
          roughness={0.2}
          metalness={0.8}
          emissive={color}
          emissiveIntensity={0.2}
        />
      </mesh>
    </Float>
  );
};

const CanvasBackground = () => {
  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1, background: '#050505' }}>
      <Canvas camera={{ position: [0, 0, 10], fov: 60 }}>
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#00d2ff" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#ff512f" />
        
        <Stars 
          radius={150} 
          depth={60} 
          count={20000} 
          factor={7} 
          saturation={0} 
          fade 
          speed={2} 
        />
        
        <Sparkles 
          count={200} 
          scale={20} 
          size={2} 
          speed={0.4} 
          opacity={0.2} 
          color="#00d2ff"
        />

        <Shape type="torus" position={[-4, 2, -2]} rotation={[0, 0, 0]} color="#00d2ff" scale={1.5} />
        <Shape type="icosahedron" position={[5, -3, -5]} rotation={[0.5, 0.5, 0]} color="#ff512f" scale={1.8} />
        <Shape type="box" position={[6, 4, -8]} rotation={[0, 0, 0]} color="#0a0a0a" scale={2} />
        <Shape type="octahedron" position={[-6, -4, -4]} rotation={[0, 0, 0]} color="#00d2ff" scale={1.2} />
        <Shape type="torus" position={[0, -6, -10]} rotation={[1, 0, 0]} color="#ff512f" scale={2.5} />
        
        <Environment preset="city" />
      </Canvas>
    </div>
  );
};


export default CanvasBackground;
