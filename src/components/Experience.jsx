import { motion } from "framer-motion";

const experiences = [
  {
    year: "2026",
    title: "Cybersecurity Intern",
    company: "NTTF Bangalore",
    description:
      "Worked on VLAN configuration, routing, switching, TCP/IP networking and troubleshooting. Configured secure communication between VLANs using Cisco Packet Tracer.",
  },
  {
    year: "2025",
    title: "AI Intern",
    company: "IPSR Solutions",
    description:
      "Developed AI chatbot workflows using n8n, built Power BI dashboards, performed automation tasks and worked on business analytics solutions.",
  },
  {
    year: "2026",
    title: "BCA Graduate",
    company: "IFIM College",
    description:
      "Completed Bachelor of Computer Applications with focus on Cybersecurity, Artificial Intelligence, Networking and Data Analytics.",
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      style={{
        minHeight: "100vh",
        background: "#050816",
        color: "white",
        padding: "120px 20px",
        position: "relative",
      }}
    >
      {/* Animated Heading */}

      <motion.h1
        initial={{ opacity: 0, y: -100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          duration: 1,
          ease: "easeOut",
        }}
        whileHover={{
          scale: 1.1,
          textShadow: "0px 0px 30px #00E5FF",
        }}
        style={{
          textAlign: "center",
          color: "#00E5FF",
          fontSize: "4rem",
          marginBottom: "100px",
          cursor: "pointer",
        }}
      >
        Experience Journey
      </motion.h1>

      <div
        style={{
          maxWidth: "1200px",
          margin: "auto",
          position: "relative",
        }}
      >
        {/* Animated Timeline */}

        <motion.div
          initial={{ height: 0 }}
          whileInView={{ height: "100%" }}
          transition={{ duration: 2 }}
          style={{
            position: "absolute",
            left: "50%",
            top: 0,
            width: "4px",
            background: "#00E5FF",
            transform: "translateX(-50%)",
            borderRadius: "10px",
          }}
        />

        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              x: index % 2 === 0 ? -100 : 100,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.8,
            }}
            viewport={{ once: true }}
            whileHover={{
              scale: 1.05,
              y: -10,
              boxShadow: "0px 0px 40px rgba(0,229,255,0.4)",
            }}
            style={{
              width: "45%",
              marginBottom: "80px",
              marginLeft: index % 2 === 0 ? "0" : "55%",
              background: "rgba(255,255,255,0.05)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "25px",
              padding: "30px",
              position: "relative",
              transition: "all 0.3s ease",
            }}
          >
            {/* Glowing Dot */}

            <div
              style={{
                position: "absolute",
                top: "40px",
                width: "20px",
                height: "20px",
                borderRadius: "50%",
                background: "#00E5FF",
                boxShadow: "0px 0px 20px #00E5FF",
                right: index % 2 === 0 ? "-55px" : "auto",
                left: index % 2 !== 0 ? "-55px" : "auto",
              }}
            />

            <h2
              style={{
                color: "#00E5FF",
                marginBottom: "10px",
              }}
            >
              {exp.year}
            </h2>

            <h3
              style={{
                fontSize: "1.5rem",
              }}
            >
              {exp.title}
            </h3>

            <h4
              style={{
                color: "#94A3B8",
                marginTop: "10px",
                marginBottom: "15px",
              }}
            >
              {exp.company}
            </h4>

            <p
              style={{
                lineHeight: "1.8",
                color: "#E2E8F0",
              }}
            >
              {exp.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;