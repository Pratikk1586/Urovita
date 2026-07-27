import React, { useRef, useState, useEffect, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Stars } from "@react-three/drei";
import * as THREE from "three";
import { EffectComposer, Bloom } from "@react-three/postprocessing";

// Error Boundary for WebGL fallback
class WebGLErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(_error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ThreeJS WebGL Error: ", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full flex items-center justify-center bg-brand-skyTint/30 rounded-full border border-brand-border">
          {/* Fallback to premium static SVG icon representation */}
          <svg viewBox="0 0 100 100" fill="none" className="w-48 h-48 text-brand-blue/80 drop-shadow-lg">
            <path
              d="M35 30C22 30 15 40 15 50C15 60 22 70 35 70C45 70 50 62 55 56C58 52 61 48 65 44C70 38 78 30 85 30C92 30 95 36 95 44C95 56 82 70 65 70C55 70 50 62 45 56C42 52 39 48 35 44C30 38 22 30 15 30"
              stroke="currentColor"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="35" cy="50" r="4.5" fill="currentColor" />
            <circle cx="65" cy="50" r="4.5" fill="currentColor" />
          </svg>
        </div>
      );
    }
    return this.props.children;
  }
}

// Procedural high-fidelity Kidney Model component
function ProceduralKidney({ scrollProgress }) {
  const meshRef = useRef();

  // Deform a SphereGeometry to create a perfect kidney bean shape
  const kidneyGeometry = useMemo(() => {
    const geom = new THREE.SphereGeometry(0.85, 64, 64);
    const pos = geom.attributes.position;
    
    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i);
      let y = pos.getY(i);
      let z = pos.getZ(i);

      // Elongate along the Y-axis
      y = y * 1.55;

      // Squish the Z-axis (thickness)
      z = z * 0.7;

      // Bend the middle to the right (positive X) to create the crescent bean curve
      // Middle (y around 0) moves right, tips (y around 1.3) stay close to original x
      const bendFactor = 0.35;
      const bend = (1.5 - y * y) * bendFactor;
      x = x + bend;

      // Add a distinct indentation (hilum) on the inner side (left side, where x < 0)
      if (x < 0) {
        // Push vertices inwards at the center (y ~ 0)
        const indent = Math.cos(y * 1.1) * 0.22;
        x = x + indent;
      }

      pos.setXYZ(i, x, y, z);
    }

    geom.computeVertexNormals();
    return geom;
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    // Slow organic idle floating rotation
    meshRef.current.rotation.y = time * 0.2 + scrollProgress * Math.PI * 1.2;
    meshRef.current.rotation.z = Math.sin(time * 0.5) * 0.1;
    meshRef.current.rotation.x = Math.cos(time * 0.4) * 0.08;

    // Up-down floating motion
    meshRef.current.position.y = Math.sin(time * 1.2) * 0.08;
  });

  return (
    <mesh ref={meshRef} geometry={kidneyGeometry} castShadow receiveShadow>
      <meshPhysicalMaterial
        color="#b01e1e"
        emissive="#400505"
        roughness={0.16}
        metalness={0.05}
        clearcoat={1.0}
        clearcoatRoughness={0.04}
        transmission={0.4}
        thickness={1.8}
        ior={1.42}
        attenuationColor="#ff8888"
        attenuationDistance={0.5}
      />
    </mesh>
  );
}

// Glass Sphere enclosing the kidney
function GlassSphere() {
  const meshRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    // Rotate glass reflection sphere slowly
    meshRef.current.rotation.y = time * 0.05;
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[1.5, 64, 64]} />
      <meshPhysicalMaterial
        transmission={0.96}
        roughness={0.06}
        thickness={1.5}
        ior={1.52}
        clearcoat={1.0}
        clearcoatRoughness={0.05}
        transparent={true}
        opacity={0.3}
        color="#ffffff"
        attenuationColor="#ffffff"
        attenuationDistance={1.0}
      />
    </mesh>
  );
}

// Interactive Water Ripple base platform
function WaterRipplePlatform() {
  const meshRef = useRef();
  
  // Custom vertex modification to create moving concentric waves
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const pos = meshRef.current.geometry.attributes.position;
    
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      
      // Concentric distance from the center
      const dist = Math.sqrt(x * x + y * y);
      
      // Ripple wave calculation
      const z = Math.sin(dist * 7.0 - time * 3.5) * 0.08 * Math.exp(-dist * 0.6);
      
      pos.setZ(i, z);
    }
    
    pos.needsUpdate = true;
  });

  return (
    <mesh ref={meshRef} rotation-x={-Math.PI / 2} position={[0, -1.0, 0]} receiveShadow>
      <planeGeometry args={[2.5, 2.5, 32, 32]} />
      <meshPhysicalMaterial
        color="#1D5FD6"
        emissive="#0A1B3D"
        roughness={0.08}
        metalness={0.1}
        transmission={0.8}
        thickness={0.5}
        transparent={true}
        opacity={0.7}
      />
    </mesh>
  );
}

// Glowing background floating particles
function FloatingParticles() {
  const count = 120;
  const meshRef = useRef();

  const [positions, speeds] = useMemo(() => {
    let currentSeed = 1;
    const random = () => {
      const x = Math.sin(currentSeed++) * 10000;
      return x - Math.floor(x);
    };

    const pos = new Float32Array(count * 3);
    const speed = new Float32Array(count);
    
    for (let i = 0; i < count; i++) {
      // Cylindrical coordinates
      const angle = random() * Math.PI * 2;
      const radius = 0.3 + random() * 1.1;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = (random() - 0.5) * 2.2;
      pos[i * 3 + 2] = Math.sin(angle) * radius;
      
      speed[i] = 0.2 + random() * 0.5;
    }
    
    return [pos, speed];
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const pos = meshRef.current.geometry.attributes.position;

    for (let i = 0; i < count; i++) {
      let y = pos.getY(i);
      // Move up slowly
      y += speeds[i] * 0.008;
      
      // Reset if moves out of the sphere
      if (y > 1.2) {
        y = -1.2;
      }
      
      pos.setY(i, y);
      
      // Slow rotation sway
      const angle = time * 0.1 * speeds[i];
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const cosVal = Math.cos(angle * 0.05);
      const sinVal = Math.sin(angle * 0.05);
      pos.setX(i, x * cosVal - z * sinVal);
      pos.setZ(i, z * cosVal + x * sinVal);
    }
    
    pos.needsUpdate = true;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#60A5FA"
        size={0.035}
        transparent={true}
        opacity={0.8}
        sizeAttenuation={true}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Scene controls and integration
function SceneContent({ scrollProgress }) {
  const groupRef = useRef();

  useFrame((state) => {
    // Mouse Parallax Swaying effect
    const px = state.pointer.x * 0.5;
    const py = state.pointer.y * 0.4;
    
    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, px, 0.05);
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, py - scrollProgress * 0.5, 0.05);
    
    // Slight rotation sway based on mouse pointer
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, px * 0.3, 0.05);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -py * 0.3, 0.05);
  });

  return (
    <group ref={groupRef}>
      {/* 3D Glass Sphere */}
      <GlassSphere />

      {/* Floating 3D Kidney centerpiece */}
      <ProceduralKidney scrollProgress={scrollProgress} />

      {/* Floating particles */}
      <FloatingParticles />

      {/* Ripple Platform Base */}
      <WaterRipplePlatform />
    </group>
  );
}

export default function KidneyScene() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight > 0) {
        setScrollProgress(window.scrollY / scrollHeight);
      }
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="w-full h-full relative">
      <WebGLErrorBoundary>
        <Canvas
          camera={{ position: [0, 0, 3.8], fov: 42 }}
          shadows
          gl={{ antialias: true, alpha: true }}
        >
          {/* Ambient Lighting */}
          <ambientLight intensity={0.4} />

          {/* Premium Studio lights */}
          <directionalLight
            position={[5, 8, 5]}
            intensity={2.0}
            castShadow
            shadow-mapSize={[1024, 1024]}
          />
          <directionalLight
            position={[-5, 4, -5]}
            intensity={0.6}
          />

          {/* Blue accent spotlight shining from bottom */}
          <spotLight
            position={[0, -4, 2]}
            angle={0.6}
            penumbra={0.9}
            intensity={3.5}
            color="#1D5FD6"
          />

          {/* Red fill light to emphasize organic contours */}
          <pointLight
            position={[2, 0, 1]}
            intensity={1.5}
            color="#ef4444"
          />

          {/* Environmental preset for soft reflections */}
          <Environment preset="studio" />

          {/* Floating space background dust */}
          <Stars radius={100} depth={50} count={300} factor={4} saturation={0} fade speed={1} />

          <SceneContent scrollProgress={scrollProgress} />

          {/* Postprocessing Bloom */}
          <EffectComposer>
            <Bloom
              intensity={0.8}
              luminanceThreshold={0.2}
              luminanceSmoothing={0.9}
              mipmapBlur
            />
          </EffectComposer>
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}