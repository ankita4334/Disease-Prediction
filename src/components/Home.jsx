//import { motion } from "framer-motion";
import "./Home.css";

const Home = () => {
  return (
    <section className="home">
      <motion.div
        className="home-content"
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <h1>Your Health, Our Priority</h1>
        <p>
          Trusted medical care with experienced doctors and modern facilities,
          tailored for your well-being.
        </p>
        <div className="home-buttons">
          <button className="primary-btn">Get Started</button>
          <button className="secondary-btn">Learn More</button>
        </div>
      </motion.div>

      <motion.img
        src="https://img.freepik.com/free-vector/medical-team-concept-illustration_114360-1768.jpg"
        alt="medical"
        className="home-image"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
      />
    </section>
  );
};

export default Home;
