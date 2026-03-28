import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { MotionValue } from "framer-motion";

export default function BlackholeParticles({ scrollProgress }: { scrollProgress: MotionValue<number> }) {
  const pointsRef = useRef<THREE.Points>(null!);
  const shaderRef = useRef<THREE.ShaderMaterial>(null!);
  
  const count = 20000; 
  const ringCount = 6000;
  const ringRadius = 6.5;
  const radius = 3.2;

  const [positions, colors, sizes, basePositions, ringPositions, ringColors, ringSizes] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const base = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const sz = new Float32Array(count);

    // 🌌 SPHERE PARTICLES (existing)
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);

      pos.set([x, y, z], i3);
      base.set([x, y, z], i3);

      const colorType = Math.random();
      if (colorType > 0.98) col.set([0.8, 0, 0], i3);       
      else if (colorType > 0.85) col.set([0.2, 0.6, 1], i3); 
      else col.set([1, 1, 1], i3);                         

      sz[i] = Math.random() * 1.8 + 0.4;
    }

    // 🪐 RING PARTICLES (NEW - SATURN STYLE)
    const rPos = new Float32Array(ringCount * 3);
    const rCol = new Float32Array(ringCount * 3);
    const rSz = new Float32Array(ringCount);

    for (let i = 0; i < ringCount; i++) {
      const i3 = i * 3;

      const angle = Math.random() * Math.PI * 2;
      const spread = (Math.random() - 0.5) * 1.5;

      const x = (ringRadius + spread) * Math.cos(angle);
      const z = (ringRadius + spread) * Math.sin(angle);
      const y = (Math.random() - 0.5) * 0.3; // slight thickness

      rPos.set([x, y, z], i3);

      // 🔥 WHITE GLOW RING
      rCol.set([1, 1, 1], i3);

      rSz[i] = Math.random() * 2 + 0.8;
    }

    return [pos, col, sz, base, rPos, rCol, rSz];
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const posAttr = pointsRef.current.geometry.attributes.position.array as Float32Array;
    const s = scrollProgress.get(); 

    // Sync the scroll value to the shader for opacity fading
    if (shaderRef.current) {
      shaderRef.current.uniforms.uScroll.value = s;
    }

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const nx = basePositions[i3] / radius;
      const ny = basePositions[i3 + 1] / radius;
      const nz = basePositions[i3 + 2] / radius;

      // Particles fly further away (Power 25) so they leave the screen bounds
      const explosionPower = 25 + (i % 10); 
      const targetX = basePositions[i3] + nx * s * explosionPower;
      const targetY = basePositions[i3 + 1] + ny * s * explosionPower;
      const targetZ = basePositions[i3 + 2] + nz * s * explosionPower;

      posAttr[i3] += (targetX - posAttr[i3]) * 0.1;
      posAttr[i3 + 1] += (targetY - posAttr[i3 + 1]) * 0.1;
      posAttr[i3 + 2] += (targetZ - posAttr[i3 + 2]) * 0.1;
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true;
    pointsRef.current.rotation.y = t * (0.12 * (1 - s));
  });

  return (
    <>
      {/* 🌌 MAIN SPHERE */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" array={positions} count={count} itemSize={3} />
          <bufferAttribute attach="attributes-color" array={colors} count={count} itemSize={3} />
          <bufferAttribute attach="attributes-size" array={sizes} count={count} itemSize={1} />
        </bufferGeometry>
        <shaderMaterial
          ref={shaderRef}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          uniforms={{
            uScroll: { value: 0 }
          }}
          vertexShader={`
            uniform float uScroll;
            attribute float size;
            attribute vec3 color;
            varying vec3 vColor;
            varying float vOpacity;
            void main() {
              vColor = color;
              vOpacity = 1.0 - smoothstep(0.0, 0.8, uScroll); 
              
              vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
              gl_PointSize = size * (150.0 / -mvPosition.z);
              gl_Position = projectionMatrix * mvPosition;
            }
          `}
          fragmentShader={`
            varying vec3 vColor;
            varying float vOpacity;
            void main() {
              float dist = distance(gl_PointCoord, vec2(0.5));
              if (dist > 0.5) discard;
              float glow = smoothstep(0.5, 0.2, dist);
              gl_FragColor = vec4(vColor, glow * vOpacity);
            }
          `}
        />
      </points>

      {/* 🪐 SATURN RING */}
      <points rotation={[Math.PI / 3, 0, 0]} renderOrder={2}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" array={ringPositions} count={ringCount} itemSize={3} />
          <bufferAttribute attach="attributes-color" array={ringColors} count={ringCount} itemSize={3} />
          <bufferAttribute attach="attributes-size" array={ringSizes} count={ringCount} itemSize={1} />
        </bufferGeometry>
        <pointsMaterial
          size={0.35}
          sizeAttenuation={true}
          color="#ffffff"
          transparent
          opacity={1.2}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          depthTest={false}
        />
      </points>
    </>
  );
}