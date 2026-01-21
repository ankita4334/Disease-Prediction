import { motion } from "framer-motion";
import i from "../assets/bbb.jpg";

const About = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "60px 8%",
        background: "#f8fafa"
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "60px",
          maxWidth: "1100px",
          width: "100%",
          flexWrap: "wrap"
        }}
      >
        {/* Image Side */}
        <motion.img
          src={i}
          alt="about"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          style={{
            width: "100%",
            maxWidth: "500px",
            borderRadius: "20px"
          }}
        />

        {/* Text Side */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          style={{ flex: 1 }}
        >
          <h2 style={{ fontSize: "36px", marginBottom: "16px" }}>
            About MediCare+
          </h2>

          <p
            style={{
              fontSize: "16px",
              lineHeight: "1.8",
              color: "#444",
              marginBottom: "20px"
            }}
          >
            MediCare+ is a modern healthcare platform that connects patients with
            experienced doctors and reliable medical services. We aim to make
            healthcare simple, fast, and accessible for everyone.
          </p>

          <p
            style={{
              fontSize: "16px",
              lineHeight: "1.8",
              color: "#444"
            }}
          >
            With digital appointments, trusted specialists, and patient-focused
            care, we ensure your health remains our top priority.
          </p>

          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            style={{
              marginTop: "30px",
              fontWeight: "bold",
              color: "#1f9ea8"
            }}
          >
            Your Health, Our Priority 
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default About;
