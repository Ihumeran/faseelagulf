import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Text, Environment } from '@react-three/drei';
import * as THREE from 'three';

const RotatingDate = ({ onClick }: { onClick: () => void }) => {
  const ref = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={1}>
      <mesh
        ref={ref}
        onClick={onClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        scale={hovered ? 1.15 : 1}
        position={[-1.5, 0.3, 0]}
      >
        {/* Date fruit - elongated sphere */}
        <sphereGeometry args={[0.6, 32, 32]} />
        <meshStandardMaterial
          color="#8B4513"
          roughness={0.4}
          metalness={0.1}
          emissive="#3E1C00"
          emissiveIntensity={0.2}
        />
      </mesh>
      {/* Stem */}
      <mesh position={[-1.5, 0.95, 0]} scale={[0.08, 0.15, 0.08]}>
        <cylinderGeometry args={[1, 0.5, 1, 8]} />
        <meshStandardMaterial color="#2E7D32" roughness={0.6} />
      </mesh>
    </Float>
  );
};

const FloatingBag = () => {
  const ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
      ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.8}>
      <group ref={ref} position={[1.8, -0.2, 0]}>
        {/* Bag body */}
        <mesh>
          <boxGeometry args={[0.8, 1.1, 0.4]} />
          <meshStandardMaterial
            color="#D2B48C"
            roughness={0.8}
            metalness={0}
          />
        </mesh>
        {/* Bag handle */}
        <mesh position={[0, 0.7, 0]} rotation={[0, 0, 0]}>
          <torusGeometry args={[0.2, 0.03, 8, 16, Math.PI]} />
          <meshStandardMaterial color="#A0825A" roughness={0.7} />
        </mesh>
        {/* Label */}
        <Text
          position={[0, 0, 0.21]}
          fontSize={0.1}
          color="#2E7D32"
          anchorX="center"
          anchorY="middle"
          font="https://fonts.gstatic.com/s/cinzel/v23/8vIU7ww63mVu7gtR-kwKxNvkNOjw-tbnTYrvDE5ZdqU.woff2"
        >
          Faseela
        </Text>
        <Text
          position={[0, -0.15, 0.21]}
          fontSize={0.055}
          color="#4CAF50"
          anchorX="center"
          anchorY="middle"
        >
          ♻ Biodegradable
        </Text>
      </group>
    </Float>
  );
};

interface DateScene3DProps {
  onDateClick: () => void;
}

const DateScene3D = ({ onDateClick }: DateScene3DProps) => {
  return (
    <div className="w-full h-48 md:h-64 cursor-pointer">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} color="#FFD700" />
        <directionalLight position={[-3, 2, 3]} intensity={0.3} color="#FFF8DC" />
        <pointLight position={[0, 2, 3]} intensity={0.5} color="#DAA520" />
        <RotatingDate onClick={onDateClick} />
        <FloatingBag />
        <Environment preset="sunset" />
      </Canvas>
    </div>
  );
};

export default DateScene3D;
