import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

export default function FloatingSphere() {
  const meshRef = useRef();

  useFrame((state) => {
    meshRef.current.rotation.x += 0.002;
    meshRef.current.rotation.y += 0.005;

    meshRef.current.position.y =
      Math.sin(state.clock.elapsedTime) * 0.3;
  });

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[1.8, 2]} />
      <meshStandardMaterial
        color="#00ffff"
        emissive="#00ffff"
        emissiveIntensity={1}
        wireframe
      />
    </mesh>
  );
}