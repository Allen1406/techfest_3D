import { motion } from "framer-motion";

export default function Innovation() {
  const cards = [
    "Artificial Intelligence",
    "Robotics",
    "Cyber Security",
    "Space Technology",
  ];

  return (
    <section
      style={{
        minHeight: "100vh",
        background: "#050816",
        color: "white",
        padding: "100px 40px",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          fontSize: "4rem",
          color: "#00ffff",
          marginBottom: "20px",
        }}
      >
        Innovation Pillars
      </h1>

      <p
        style={{
          textAlign: "center",
          color: "#aaa",
          maxWidth: "700px",
          margin: "0 auto 60px",
        }}
      >
        Exploring the technologies shaping the future of humanity.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
        }}
      >
        {cards.map((card) => (
          <motion.div
            key={card}
            whileHover={{
              scale: 1.05,
              y: -10,
            }}
            initial={{
              opacity: 0,
              y: 50,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
            }}
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(0,255,255,0.3)",
              borderRadius: "20px",
              padding: "40px",
              textAlign: "center",
              backdropFilter: "blur(10px)",
              boxShadow: "0 0 20px rgba(0,255,255,0.15)",
              cursor: "pointer",
            }}
          >
            <h2
              style={{
                color: "#00ffff",
                marginBottom: "15px",
              }}
            >
              {card}
            </h2>

            <p
              style={{
                color: "#bbb",
                lineHeight: "1.6",
              }}
            >
              Discover cutting-edge innovations and breakthrough
              technologies driving the next generation of progress.
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}