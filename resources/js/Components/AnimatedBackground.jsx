import { motion } from "framer-motion";

const AnimatedBackground = () => {
  return (
    <>
      <motion.div
        className="absolute top-[-100px] left-[20%] -z-10 blur-3xl w-[400px] aspect-square rounded-full bg-gradient-to-tr from-purple-400 to-indigo-400 opacity-50"
        animate={{ x: [0, 80, -80, 0], y: [0, -60, 60, 0] }}
        transition={{ repeat: Infinity, duration: 14, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[-150px] left-[50%] -translate-x-1/2 -z-10 blur-3xl w-[500px] h-[250px] rounded-full bg-gradient-to-tr from-purple-300 to-indigo-300 opacity-40"
        animate={{ x: [0, -60, 60, 0], y: [0, 40, -40, 0] }}
        transition={{ repeat: Infinity, duration: 16, ease: "easeInOut" }}
      />
    </>
  );
};

export default AnimatedBackground;
