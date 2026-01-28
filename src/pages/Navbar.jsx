import logo from "../assets/JENUS_logo.png";

export default function Navbar() {
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        backgroundColor: "rgba(255, 255, 255, 0.95)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid rgba(30, 58, 138, 0.1)",
        padding: "1rem 2rem",
        transition: "all 0.3s ease"
      }}
    >
      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* LOGO SECTION */}
        <div style={{ 
          display: "flex", 
          alignItems: "center", 
          gap: "0.75rem",
          cursor: "pointer"
        }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <img 
            src={logo} 
            alt="JENU'S GROUPS" 
            style={{ 
              height: "60px",
              width: "60px",
              objectFit: "contain",
              filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.1))"
            }} 
          />
          <div style={{
            display: "flex",
            flexDirection: "column"
          }}>
            <span style={{
              fontSize: "1.5rem",
              fontWeight: "900",
              color: "#1e3a8a",
              lineHeight: "1.2",
              letterSpacing: "-0.025em"
            }}>
              JENU'S GROUPS
            </span>
            <span style={{
              fontSize: "0.75rem",
              color: "#64748b",
              fontWeight: "500",
              letterSpacing: "0.05em"
            }}>
              BUILDERS & DEVELOPERS
            </span>
          </div>
        </div>

        {/* NAVIGATION MENU */}
        <ul
          style={{
            display: "flex",
            gap: "2.5rem",
            listStyle: "none",
            margin: 0,
            padding: 0,
            alignItems: "center"
          }}
        >
          {[
            { label: "Home", id: "home" },
            { label: "About", id: "about" },
            { label: "Gallery", id: "gallery" },
            { label: "FAQ", id: "faq" },
            { label: "Location", id: "location" },
            { label: "Contact", id: "contact" }
          ].map((item, index) => (
            <li 
              key={index}
              onClick={() => scrollToSection(item.id)}
              style={{
                fontSize: "1rem",
                fontWeight: "600",
                color: "#374151",
                cursor: "pointer",
                padding: "0.5rem 1rem",
                borderRadius: "0.5rem",
                transition: "all 0.3s ease",
                position: "relative"
              }}
              onMouseEnter={(e) => {
                e.target.style.color = "#1e3a8a";
                e.target.style.backgroundColor = "rgba(59, 130, 246, 0.1)";
                e.target.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.target.style.color = "#374151";
                e.target.style.backgroundColor = "transparent";
                e.target.style.transform = "translateY(0)";
              }}
            >
              {item.label}
            </li>
          ))}
        </ul>

        {/* CTA BUTTON */}
        <div>
          <button
            onClick={() => scrollToSection("contact")}
            style={{
              background: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
              color: "white",
              border: "none",
              padding: "0.75rem 1.5rem",
              borderRadius: "0.75rem",
              fontSize: "1rem",
              fontWeight: "600",
              cursor: "pointer",
              boxShadow: "0 4px 15px rgba(59, 130, 246, 0.3)",
              transition: "all 0.3s ease",
              letterSpacing: "0.025em"
            }}
            onMouseEnter={(e) => {
              e.target.style.background = "linear-gradient(135deg, #1d4ed8, #1e3a8a)";
              e.target.style.transform = "translateY(-2px)";
              e.target.style.boxShadow = "0 8px 25px rgba(59, 130, 246, 0.4)";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "linear-gradient(135deg, #3b82f6, #1d4ed8)";
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "0 4px 15px rgba(59, 130, 246, 0.3)";
            }}
          >
            Get In Touch
          </button>
        </div>
      </div>
    </nav>
  );
}
