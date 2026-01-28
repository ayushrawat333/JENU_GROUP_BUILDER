import { useState } from "react";

export default function LocationHighlights() {
  const [activeIndex, setActiveIndex] = useState(null);

  const highlights = [
    {
      title: "Major Landmarks",
      content:
        "Vidyaranyapura – 2 km | Yelahanka – 6 km | Hebbal – 10 km",
    },
    {
      title: "Shopping",
      content:
        "D-Mart Yelahanka – 5 km | RMZ Galleria Mall – 9 km",
    },
    {
      title: "Health",
      content:
        "Aster CMI Hospital – 9 km | Columbia Asia Hospital – 11 km",
    },
    {
      title: "Work",
      content:
        "Manyata Tech Park – 12 km | Kirloskar Tech Park – 8 km",
    },
    {
      title: "Education",
      content:
        "Kendriya Vidyalaya – 3 km | REVA University – 7 km",
    },
    {
      title: "Metro Connectivity",
      content:
        "Yelahanka Metro (Upcoming) | Existing Metro via Hebbal",
    },
  ];

  const toggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section
      style={{
        padding: "4rem 2rem",
        backgroundColor: "#f8fafc",
      }}
    >
      {/* SECTION TITLE */}
      <h2
        style={{
          textAlign: "center",
          fontSize: "2.5rem",
          fontWeight: "700",
          marginBottom: "3rem",
          color: "#1e3a8a",
        }}
      >
        Location Highlights
      </h2>

      {/* MAIN GRID */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1.2fr 1fr",
          gap: "2rem",
        }}
      >
        {/* LEFT SIDE — MAP */}
        <div
          style={{
            borderRadius: "12px",
            overflow: "hidden",
            boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
          }}
        >
          <iframe
            title="JENU'S GROUPS Location"
            src="https://www.google.com/maps?q=Parnets%20Software%20India%20Pvt%20Ltd,%20Singapura%20Main%20Rd,%20Vidyaranyapura,%20Bengaluru&output=embed"
            width="100%"
            height="450"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
          ></iframe>
        </div>

        {/* RIGHT SIDE — ACCORDION */}
        <div>
          {highlights.map((item, index) => (
            <div
              key={index}
              style={{
                borderBottom: "1px solid #e5e7eb",
                padding: "1rem 0",
              }}
            >
              {/* HEADER */}
              <div
                onClick={() => toggle(index)}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  cursor: "pointer",
                  fontSize: "1.1rem",
                  fontWeight: "600",
                  color: "#111827",
                }}
              >
                <span>{item.title}</span>
                <span
                  style={{
                    transform:
                      activeIndex === index
                        ? "rotate(180deg)"
                        : "rotate(0deg)",
                    transition: "transform 0.3s ease",
                    fontSize: "1.2rem",
                  }}
                >
                  ⌄
                </span>
              </div>

              {/* CONTENT */}
              {activeIndex === index && (
                <p
                  style={{
                    marginTop: "0.75rem",
                    color: "#4b5563",
                    lineHeight: "1.6",
                  }}
                >
                  {item.content}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
