import { motion } from "framer-motion";

export default function Portal() {
  return (
    <section
      style={{
        minHeight: "100vh",
        background: "#020617",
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
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background: "rgba(0,255,255,0.08)",
          filter: "blur(120px)",
        }}
      />

      {/* Animated Portal */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          rotate: [0, 360],
        }}
        transition={{
          scale: {
            repeat: Infinity,
            duration: 2,
          },
          rotate: {
            repeat: Infinity,
            duration: 20,
            ease: "linear",
          },
        }}
        style={{
          width: "250px",
          height: "250px",
          borderRadius: "50%",
          border: "8px solid cyan",
          boxShadow:
            "0 0 50px cyan, 0 0 100px cyan, 0 0 150px cyan",
          zIndex: 2,
        }}
      />

      <motion.h1
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        style={{
          marginTop: "40px",
          fontSize: "4rem",
          textAlign: "center",
          textShadow:
            "0 0 20px cyan, 0 0 40px cyan",
          zIndex: 2,
        }}
      >
        ENTER THE FUTURE
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        style={{
          marginTop: "20px",
          color: "#aaa",
          textAlign: "center",
          maxWidth: "600px",
          zIndex: 2,
        }}
      >
        Cross the portal and experience the next generation
        of innovation, technology, and limitless possibilities.
      </motion.p>
    </section>
  );
}