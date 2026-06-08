import { motion } from "framer-motion";

const projects = [
  {
    title: "VLAN-Based Branch Network",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1000",
    description:
      "Designed and implemented a secure branch office network using VLAN segmentation and inter-VLAN communication.",
    tech: ["Cisco Packet Tracer", "VLAN", "TCP/IP"],

    projectLink: "https://github.com/Fareen-Mallik",
    githubLink: "https://github.com/Fareen-Mallik",
  },

  {
    title: "Dynamic Sales Dashboard",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000",
    description:
      "Interactive Power BI dashboard for KPI tracking and business intelligence reporting.",
    tech: ["Power BI", "Excel", "Python"],

    projectLink: "https://github.com/Fareen-Mallik",
    githubLink: "https://github.com/Fareen-Mallik",
  },

  {
    title: "BinBot Smart Waste Segregator",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1000",
    description:
      "IoT-powered waste segregation system using sensors and automation.",
    tech: ["Arduino", "IoT", "Sensors"],

    projectLink: "https://github.com/Fareen-Mallik",
    githubLink: "https://github.com/Fareen-Mallik",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="min-h-screen bg-[#0B1120] px-8 py-24"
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
        Featured Projects
      </motion.h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: index * 0.2,
            }}
            whileHover={{
              y: -15,
              scale: 1.03,
            }}
            className="group rounded-3xl overflow-hidden bg-white/5 backdrop-blur-xl border border-white/10"
          >
            <div className="overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-60 object-cover group-hover:scale-110 transition duration-700"
              />
            </div>

            <div className="p-6">
              <h2 className="text-cyan-400 text-2xl font-bold mb-4">
                {project.title}
              </h2>

              <p className="text-slate-300 leading-7 mb-5">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((item, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                <motion.a
                  href={project.projectLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0px 0px 25px #00E5FF",
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-cyan-400 text-black rounded-xl font-semibold"
                >
                  View Project
                </motion.a>

                <motion.a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0px 0px 25px #00E5FF",
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 border border-cyan-400 text-cyan-400 rounded-xl font-semibold"
                >
                  GitHub
                </motion.a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;