import "./Hero.css";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

export default function Hero() {
  const navigate = useNavigate();
  return (
    <>
    <Navbar></Navbar>
    <section className="hero">

     
<motion.div
 initial={{ opacity: 0, scale: 0.9 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.4, ease: "easeOut" }}
>



      <div className="hero-content">
        <h1>
          WE PROVIDE BEST <br /> HEALTHCARE
        </h1>
        <p>
          Explicabo esse amet tempora quibusdam laudantium, laborum eaque
          magnam fugiat hic? Esse dicta aliquid error repudiandae.
        </p>
        <motion.button
  whileHover={{ scale: 1.08 }}
  whileTap={{ scale: 0.95 }}
  transition={{ type: "spring", stiffness: 300 }}
>
 


        <button onClick={() => navigate("/more")}>Start Chat!</button>
        </motion.button>
      </div>
      </motion.div>

      {/* WAVE */}
   <svg
  className="wave"
  viewBox="0 0 1440 240"
  preserveAspectRatio="none"
>
  <path
    d="
      M0,60
      C120,160 280,20 420,90
      C560,160 720,40 860,110
      C1000,180 1180,120 1320,70
      C1380,50 1410,40 1440,20
      L1440,240
      L0,240
      Z
    "
    fill="#ffffff"
  />
</svg>



    </section>
    </>
  );
}
