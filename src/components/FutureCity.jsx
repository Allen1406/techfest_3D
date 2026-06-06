import { motion } from "framer-motion";

export default function FutureCity() {
  return (
    <section
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to bottom,#050816,#0f172a)",
        color: "white",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <motion.div
        animate={{
          x: ["-100%", "100%"],
        }}
        transition={{
          repeat: Infinity,
          duration: 4,
          ease: "linear",
        }}
        style={{
          position: "absolute",
          width: "300px",
          height: "2px",
          background: "#00ffff",
          top: "40%",
        }}
      />

      <motion.div
        animate={{
          x: ["100%", "-100%"],
        }}
        transition={{
          repeat: Infinity,
          duration: 6,
          ease: "linear",
        }}
        style={{
          position: "absolute",
          width: "250px",
          height: "2px",
          background: "#00ffff",
          top: "60%",
        }}
      />

      <h1
        style={{
          fontSize: "5rem",
          color: "#00ffff",
        }}
      >
        FUTURE CITY
      </h1>

      <p
        style={{
          maxWidth: "700px",
          textAlign: "center",
          color: "#aaa",
          fontSize: "1.2rem",
        }}
      >
        Smart infrastructure, autonomous systems,
        sustainable energy and intelligent connectivity.
      </p>
    </section>
  );
}