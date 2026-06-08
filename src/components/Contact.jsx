import Resume from "../assets/Fareen_Mallik_Resume.pdf";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaWhatsapp,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section
      id="contact"
      className="min-h-screen bg-[#050816] flex items-center justify-center px-8 py-24"
    >
      <div className="max-w-4xl w-full text-center">
        {/* Heading */}

        <motion.h1
          initial={{ opacity: 0, y: -80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          whileHover={{
            scale: 1.15,
            rotateX: 15,
            rotateY: 15,
            textShadow: "0px 0px 40px #22d3ee",
          }}
          className="text-6xl font-bold text-cyan-400 mb-10 cursor-pointer"
        >
          Let's Connect
        </motion.h1>

        {/* Description */}

        <p className="text-slate-300 text-xl mb-12">
          Open to Jobs, Internships, Collaborations and Exciting Opportunities.
        </p>

        {/* Social Icons */}

        <div className="flex justify-center gap-10 flex-wrap mb-12">
          {/* GitHub */}

          <motion.a
            whileHover={{
              scale: 1.4,
              y: -15,
              rotate: 15,
            }}
            href="https://github.com/Fareen-Mallik"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-400 text-5xl"
          >
            <FaGithub />
          </motion.a>

          {/* LinkedIn */}

          <motion.a
            whileHover={{
              scale: 1.4,
              y: -15,
              rotate: 15,
            }}
            href="https://www.linkedin.com/in/fareenmallik17/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-400 text-5xl"
          >
            <FaLinkedin />
          </motion.a>

          {/* Email */}

          <motion.a
            whileHover={{
              scale: 1.4,
              y: -15,
              rotate: 15,
            }}
            href="mailto:fareen.mallik2005@gmail.com"
            className="text-cyan-400 text-5xl"
          >
            <FaEnvelope />
          </motion.a>

          {/* WhatsApp */}

          <motion.a
            whileHover={{
              scale: 1.4,
              y: -15,
              rotate: 15,
            }}
            href="https://wa.me/916364101324"
            target="_blank"
            rel="noopener noreferrer"
            className="text-green-400 text-5xl"
          >
            <FaWhatsapp />
          </motion.a>
        </div>

        {/* Contact Details */}

        <div className="space-y-3 text-slate-300 text-lg mb-12">
          <p>📧 fareen.mallik2005@gmail.com</p>
          <p>📱 +91 63641 01324</p>
          <p>📍 Bangalore, India</p>
        </div>

        {/* Resume Button */}

        <motion.a
          href={Resume}
          download="Fareen_Mallik_Resume.pdf"
          whileHover={{
            scale: 1.1,
            boxShadow: "0px 0px 30px #00E5FF",
          }}
          whileTap={{
            scale: 0.95,
          }}
        >
          <button
            className="px-10 py-4 rounded-xl bg-cyan-500 text-black font-bold hover:bg-cyan-400 transition-all duration-300"
          >
            Download Resume
          </button>
        </motion.a>
      </div>
    </section>
  );
};

export default Contact;