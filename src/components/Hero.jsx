import { Link } from "react-scroll";
import Resume from "../assets/Fareen_Mallik_Resume.pdf";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import hero from "../assets/hero.png";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen bg-[#050816] overflow-hidden flex items-center"
    >
      {/* Background Glow */}

      <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500/20 blur-[150px] rounded-full"></div>

      <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500/20 blur-[180px] rounded-full"></div>

      <div className="container mx-auto px-10 grid md:grid-cols-2 gap-10 items-center z-10">
        {/* LEFT */}

        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="text-cyan-400 font-semibold text-xl mb-3">
            Hello, I'm
          </p>

          <div className="mb-8">
  <div className="flex flex-wrap">
    {"FAREEN".split("").map((letter, index) => (
      <motion.span
        key={index}
        animate={{
          y: [0, -15, 0],
        }}
        transition={{
          duration: 2,
          delay: index * 0.1,
          repeat: Infinity,
        }}
        whileHover={{
          scale: 1.4,
          rotate: 10,
          color: "#22d3ee",
        }}
       className="text-white text-5xl md:text-7xl font-black cursor-pointer"
      >
        {letter}
      </motion.span>
    ))}
  </div>

  <div className="flex flex-wrap">
    {"MALLIK".split("").map((letter, index) => (
      <motion.span
        key={index}
        animate={{
          y: [0, -15, 0],
        }}
        transition={{
          duration: 2,
          delay: index * 0.1 + 0.5,
          repeat: Infinity,
        }}
        whileHover={{
          scale: 1.4,
          rotate: -10,
          color: "#ffffff",
        }}
        className="text-cyan-400 text-5xl md:text-7xl font-black cursor-pointer"
      >
        {letter}
      </motion.span>
    ))}
  </div>
</div>
          <div className="mt-6 text-cyan-300 text-3xl font-semibold">
            <TypeAnimation
              sequence={[
                "Cybersecurity Enthusiast",
                2000,
                "AI & Automation Learner",
                2000,
                "Power BI Developer",
                2000,
                "Network Security Explorer",
                2000,
              ]}
              repeat={Infinity}
            />
          </div>

          <p className="text-slate-300 mt-6 text-lg max-w-xl leading-8">
            Passionate about Cybersecurity, Networking, Artificial
            Intelligence and Data Analytics. Building secure and
            intelligent solutions through technology.
          </p>

          <div className="flex gap-5 mt-10">
           
         <Link
  to="projects"
  smooth={true}
  duration={800}
>
  <button className="px-10 py-4 rounded-xl bg-cyan-500 text-black font-bold hover:scale-105 transition-all duration-300">
    View Projects
  </button>
</Link>
            

            <motion.a
  href={Resume}
  download="Fareen_Mallik_Resume.pdf"
  whileHover={{
    scale: 1.1,
   
  }}
>
  <button className="px-10 py-4 rounded-xl border border-cyan-400 text-cyan-400 font-bold hover:bg-cyan-400 hover:text-black transition-all duration-300">
    Download Resume
  </button>
</motion.a>
          </div>
        </motion.div>

        {/* RIGHT */}

        <motion.div
          animate={{
            y: [0, -20, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 4,
          }}
          className="flex justify-center"
        >
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-cyan-400 blur-3xl opacity-40"></div>

            <img
              src={hero}
              alt="Fareen"
              className="relative w-[400px] h-[400px] object-cover rounded-full border-4 border-cyan-400 shadow-[0_0_60px_#22d3ee]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;