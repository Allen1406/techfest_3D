import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

import FloatingSphere from "../canvas/FloatingSphere";
import SpaceStars from "../canvas/Stars";

export default function HeroScene() {
  return (
    <section
      style={{
        position: "relative",
        height: "100vh",
        width: "100%",
      }}
    >
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ambientLight intensity={2} />

        <pointLight
          position={[10, 10, 10]}
          intensity={5}
        />

        <SpaceStars />
        <FloatingSphere />

        <OrbitControls
          enableZoom={false}
          autoRotate
          autoRotateSpeed={1}
        />
      </Canvas>

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          pointerEvents: "none",
        }}
      >
        <h1
          style={{
            fontSize: "clamp(4rem,10vw,8rem)",
            fontWeight: "900",
            letterSpacing: "5px",
            color: "white",
            margin: 0,
            textTransform: "uppercase",
            textShadow: "0 0 20px cyan, 0 0 40px cyan, 0 0 80px cyan",
          }}
        >
          TECHFEST
        </h1>

        <p
          style={{
            color: "#00ffff",
            fontSize: "1.5rem",
          }}
        >
          Beyond Dimensions
        </p>

        <p
          style={{
            marginTop: "30px",
            color: "#aaa",
          }}
        >
          Scroll to Begin Journey ↓
        </p>
      </div>
    </section>
  );
}