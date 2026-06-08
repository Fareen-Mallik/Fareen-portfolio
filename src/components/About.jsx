import { motion } from "framer-motion";

const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen bg-[#0B1120] flex items-center justify-center px-8 py-20"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}

        <motion.h1
          initial={{ opacity: 0, y: -80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          whileHover={{
            scale: 1.1,
            textShadow: "0px 0px 40px #22d3ee",
          }}
          className="text-center text-6xl font-bold text-cyan-400 mb-20 cursor-pointer"
        >
          About Me
        </motion.h1>

        {/* Cards */}

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            whileHover={{
              y: -15,
              scale: 1.03,
            }}
            className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10"
          >
            <h2 className="text-cyan-400 text-3xl font-bold mb-5">
              Who Am I?
            </h2>

            <p className="text-slate-300 leading-8">
              I am Fareen Mallik, a Bachelor of Computer Applications
              student passionate about Cybersecurity, Networking,
              Artificial Intelligence and Data Analytics.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            whileHover={{
              y: -15,
              scale: 1.03,
            }}
            className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10"
          >
            <h2 className="text-cyan-400 text-3xl font-bold mb-5">
              Experience
            </h2>

            <p className="text-slate-300 leading-8">
              Internships at NTTF Bangalore and IPSR Solutions gave me
              hands-on experience in VLANs, Routing, Switching,
              Automation, AI Workflows and Power BI.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            whileHover={{
              y: -15,
              scale: 1.03,
            }}
            className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10"
          >
            <h2 className="text-cyan-400 text-3xl font-bold mb-5">
              Mission
            </h2>

            <p className="text-slate-300 leading-8">
              My goal is to create secure, intelligent and data-driven
              solutions that solve real-world challenges.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            whileHover={{
              y: -15,
              scale: 1.03,
            }}
            className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10"
          >
            <h2 className="text-cyan-400 text-3xl font-bold mb-5">
              Interests
            </h2>

            <p className="text-slate-300 leading-8">
              Cybersecurity • AI • Automation • Networking • Data
              Analytics • Power BI
            </p>
          </motion.div>
        </div>

        {/* Stats */}

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
        >
          {[
            ["2+", "Internships"],
            ["4+", "Projects"],
            ["5+", "Certifications"],
            ["100%", "Passion"],
          ].map(([num, label], index) => (
            <motion.div
              key={index}
              whileHover={{
                scale: 1.1,
              }}
              className="bg-cyan-500/10 border border-cyan-500/20 rounded-2xl p-6 text-center"
            >
              <h2 className="text-cyan-400 text-4xl font-bold">{num}</h2>
              <p className="text-slate-300 mt-2">{label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;