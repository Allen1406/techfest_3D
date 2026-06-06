import { motion } from "framer-motion";

export default function Finale() {
  return (
    <section
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at center, #001f2f 0%, #000000 70%)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background Glow */}
      <div
        style={{
          position: "absolute",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background: "rgba(0,255,255,0.08)",
          filter: "blur(150px)",
        }}
      />

      <motion.h1
        initial={{ opacity: 0, scale: 0.7 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        style={{
          fontSize: "clamp(4rem,10vw,8rem)",
          color: "#00ffff",
          textShadow:
            "0 0 20px cyan, 0 0 40px cyan, 0 0 80px cyan",
          zIndex: 2,
          textAlign: "center",
        }}
      >
        TECHFEST
      </motion.h1>

      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        style={{
          fontSize: "clamp(2rem,4vw,3rem)",
          letterSpacing: "10px",
          marginTop: "10px",
          zIndex: 2,
        }}
      >
        2026
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        style={{
          marginTop: "30px",
          maxWidth: "700px",
          textAlign: "center",
          color: "#aaa",
          fontSize: "1.2rem",
          lineHeight: "1.8",
          zIndex: 2,
        }}
      >
        A celebration of innovation, imagination, and the
        technologies shaping tomorrow.
      </motion.p>

      <motion.button
        whileHover={{
          scale: 1.1,
        }}
        whileTap={{
          scale: 0.95,
        }}
        style={{
          marginTop: "50px",
          padding: "18px 50px",
          background: "transparent",
          border: "2px solid cyan",
          color: "cyan",
          borderRadius: "50px",
          fontSize: "1.1rem",
          cursor: "pointer",
          boxShadow:
            "0 0 20px cyan, 0 0 50px rgba(0,255,255,0.4)",
          zIndex: 2,
        }}
      >
        INITIATE EXPERIENCE
      </motion.button>

      <div
        style={{
          position: "absolute",
          bottom: "30px",
          color: "#555",
          fontSize: "0.9rem",
        }}
      >
        TECHFEST • BEYOND DIMENSIONS
      </div>
    </section>
  );
}