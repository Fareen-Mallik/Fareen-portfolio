import { motion } from "framer-motion";
import { Link } from "react-scroll";

const navItems = [
  "home",
  "about",
  "experience",
  "skills",
  "projects",
  "contact",
];

const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1 }}
      style={{
        position: "fixed",
        top: 0,
        width: "100%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 60px",
        background: "rgba(5,8,22,0.6)",
        backdropFilter: "blur(25px)",
        WebkitBackdropFilter: "blur(25px)",
        zIndex: 999,
        borderBottom: "1px solid rgba(0,229,255,0.1)",
      }}
    >
      {/* Logo */}

      <motion.div
        whileHover={{
          scale: 1.05,
          textShadow: "0px 0px 20px #00E5FF",
        }}
      >
        <h2
          style={{
            color: "#00E5FF",
            margin: 0,
            fontWeight: "700",
          }}
        >
          Fareen Mallik
        </h2>

        <p
          style={{
            color: "#94A3B8",
            margin: 0,
            fontSize: "12px",
          }}
        >
          Cybersecurity • AI • Power BI
        </p>
      </motion.div>

      {/* Nav Links */}

      <div
        style={{
          display: "flex",
          gap: "35px",
        }}
      >
        {navItems.map((item) => (
          <motion.div
            key={item}
            whileHover={{
              y: -5,
              scale: 1.15,
            }}
            transition={{
              type: "spring",
              stiffness: 300,
            }}
          >
            <Link
              activeClass="active-link"
              to={item}
              spy={true}
              smooth={true}
              duration={600}
              offset={-80}
              style={{
                cursor: "pointer",
                color: "white",
                textTransform: "capitalize",
                fontWeight: "600",
                transition: "all 0.3s ease",
              }}
            >
              {item}
            </Link>
          </motion.div>
        ))}
      </div>
    </motion.nav>
  );
};

export default Navbar;