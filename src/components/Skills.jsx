import { motion } from "framer-motion";

const skills = [
  {
    icon: "🛡️",
    title: "Cybersecurity",
    desc: "Burp Suite, Threat Analysis, Security Concepts, Network Protection",
  },
  {
    icon: "🌐",
    title: "Networking",
    desc: "TCP/IP, VLANs, Routing, Switching, Cisco Packet Tracer",
  },
  {
    icon: "🤖",
    title: "AI & Automation",
    desc: "n8n Workflows, Chatbots, AI Automation, Process Optimization",
  },
  {
    icon: "📊",
    title: "Power BI",
    desc: "Dashboards, KPI Tracking, Data Visualization, Business Analytics",
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="min-h-screen bg-[#050816] px-8 py-24"
    >
      <motion.h1
        initial={{ opacity: 0, y: -80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        whileHover={{
          scale: 1.1,
          textShadow: "0px 0px 30px #22d3ee",
        }}
        className="text-center text-6xl font-bold text-cyan-400 mb-20"
      >
        Skills & Expertise
      </motion.h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              y: 100,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: index * 0.2,
            }}
            whileHover={{
              y: -20,
              scale: 1.05,
            }}
            className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-8 text-center relative overflow-hidden"
          >
            <motion.div
              animate={{
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 4,
              }}
              className="text-6xl mb-6"
            >
              {skill.icon}
            </motion.div>

            <h2 className="text-cyan-400 text-2xl font-bold mb-4">
              {skill.title}
            </h2>

            <p className="text-slate-300 leading-7">
              {skill.desc}
            </p>

            <div className="absolute inset-0 bg-cyan-400/0 hover:bg-cyan-400/5 transition-all duration-500"></div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;