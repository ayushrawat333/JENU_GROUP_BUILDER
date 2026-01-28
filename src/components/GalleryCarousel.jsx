import { useState, useEffect } from "react";
import LobbyFive from '../assets/LobbyOne/LobbyFive.jpg'
import LobbyFour from '../assets/LobbyOne/LobbyFour.jpg'
import LobbyThree from '../assets/LobbyOne/LobbyThree.jpg'
import LobbyTwo from '../assets/LobbyOne/LobbyTwo.jpg'
import LobbyOne from '../assets/LobbyOne/LobbyOne.jpg'

const images = [
  LobbyFive,
  LobbyFour,
  LobbyThree,
  LobbyTwo,
  LobbyOne,
];

export default function GalleryCarousel() {
  const [current, setCurrent] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleTransition = (newIndex) => {
    if (isTransitioning) return;
    
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrent(newIndex);
      setTimeout(() => {
        setIsTransitioning(false);
      }, 100);
    }, 150);
  };

  const prev = () => {
    const newIndex = current === 0 ? images.length - 1 : current - 1;
    handleTransition(newIndex);
  };

  const next = () => {
    const newIndex = current === images.length - 1 ? 0 : current + 1;
    handleTransition(newIndex);
  };

  const goToSlide = (index) => {
    if (index !== current) {
      handleTransition(index);
    }
  };

  const getIndex = (offset) => {
    return (current + offset + images.length) % images.length;
  };

  return (
    <section style={{ 
      padding: "4rem 2rem", 
      textAlign: "center",
      backgroundColor: "#f8fafc",
      minHeight: "600px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center"
    }}>
      <h2 style={{ 
        fontSize: "2.5rem", 
        marginBottom: "3rem",
        color: "#1e3a8a",
        fontWeight: "700",
        textShadow: "0 2px 4px rgba(0,0,0,0.1)"
      }}>
        Gallery
      </h2>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "2rem",
          position: "relative",
          maxWidth: "1200px",
          margin: "0 auto"
        }}
      >
        {/* LEFT IMAGE */}
        <div 
          style={{ 
            width: "350px", 
            opacity: 0.6,
            transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
            transform: "scale(0.85)",
            cursor: "pointer"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.opacity = "0.8";
            e.currentTarget.style.transform = "scale(0.9)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.opacity = "0.6";
            e.currentTarget.style.transform = "scale(0.85)";
          }}
          onClick={prev}
        >
          <img
            src={images[getIndex(-1)]}
            alt="Previous"
            style={{
              width: "100%",
              height: "250px",
              objectFit: "cover",
              borderRadius: "20px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
              transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)"
            }}
          />
        </div>

        {/* CENTER IMAGE */}
        <div style={{ 
          width: "600px", 
          position: "relative",
          transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)"
        }}>
          <img
            src={images[current]}
            alt="Current"
            style={{
              width: "100%",
              height: "400px",
              objectFit: "cover",
              borderRadius: "25px",
              boxShadow: "0 20px 50px rgba(0,0,0,0.3)",
              transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s ease-in-out",
              transform: "scale(1)",
              opacity: isTransitioning ? 0.3 : 1
            }}
            onMouseEnter={(e) => {
              if (!isTransitioning) {
                e.target.style.transform = "scale(1.02)";
                e.target.style.boxShadow = "0 25px 60px rgba(0,0,0,0.4)";
              }
            }}
            onMouseLeave={(e) => {
              if (!isTransitioning) {
                e.target.style.transform = "scale(1)";
                e.target.style.boxShadow = "0 20px 50px rgba(0,0,0,0.3)";
              }
            }}
          />

          {/* LEFT ARROW */}
          <button
            onClick={prev}
            style={{
              position: "absolute",
              top: "50%",
              left: "-25px",
              transform: "translateY(-50%)",
              width: "50px",
              height: "50px",
              borderRadius: "50%",
              border: "none",
              cursor: "pointer",
              background: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
              color: "white",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 8px 25px rgba(59, 130, 246, 0.4)",
              transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
              fontSize: "20px",
              fontWeight: "bold",
              zIndex: 10
            }}
            onMouseEnter={(e) => {
              e.target.style.background = "linear-gradient(135deg, #1d4ed8, #1e3a8a)";
              e.target.style.transform = "translateY(-50%) scale(1.1)";
              e.target.style.boxShadow = "0 12px 35px rgba(59, 130, 246, 0.6)";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "linear-gradient(135deg, #3b82f6, #1d4ed8)";
              e.target.style.transform = "translateY(-50%) scale(1)";
              e.target.style.boxShadow = "0 8px 25px rgba(59, 130, 246, 0.4)";
            }}
          >
            ‹
          </button>

          {/* RIGHT ARROW */}
          <button
            onClick={next}
            style={{
              position: "absolute",
              top: "50%",
              right: "-25px",
              transform: "translateY(-50%)",
              width: "50px",
              height: "50px",
              borderRadius: "50%",
              border: "none",
              cursor: "pointer",
              background: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
              color: "white",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 8px 25px rgba(59, 130, 246, 0.4)",
              transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
              fontSize: "20px",
              fontWeight: "bold",
              zIndex: 10
            }}
            onMouseEnter={(e) => {
              e.target.style.background = "linear-gradient(135deg, #1d4ed8, #1e3a8a)";
              e.target.style.transform = "translateY(-50%) scale(1.1)";
              e.target.style.boxShadow = "0 12px 35px rgba(59, 130, 246, 0.6)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "translateY(-50%) scale(1)";
              e.target.style.background = "linear-gradient(135deg, #3b82f6, #1d4ed8)";
              e.target.style.boxShadow = "0 8px 25px rgba(59, 130, 246, 0.4)";
            }}
          >
            ›
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div 
          style={{ 
            width: "350px", 
            opacity: 0.6,
            transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
            transform: "scale(0.85)",
            cursor: "pointer"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.opacity = "0.8";
            e.currentTarget.style.transform = "scale(0.9)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.opacity = "0.6";
            e.currentTarget.style.transform = "scale(0.85)";
          }}
          onClick={next}
        >
          <img
            src={images[getIndex(1)]}
            alt="Next"
            style={{
              width: "100%",
              height: "250px",
              objectFit: "cover",
              borderRadius: "20px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
              transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)"
            }}
          />
        </div>
      </div>

      {/* Dots Indicator */}
      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "0.5rem",
        marginTop: "2rem"
      }}>
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            style={{
              width: current === index ? "24px" : "12px",
              height: "12px",
              borderRadius: "6px",
              border: "none",
              background: current === index 
                ? "linear-gradient(135deg, #3b82f6, #1d4ed8)" 
                : "#cbd5e1",
              cursor: "pointer",
              transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
              boxShadow: current === index 
                ? "0 4px 12px rgba(59, 130, 246, 0.4)" 
                : "none"
            }}
            onMouseEnter={(e) => {
              if (current !== index) {
                e.target.style.background = "#94a3b8";
                e.target.style.transform = "scale(1.2)";
              }
            }}
            onMouseLeave={(e) => {
              if (current !== index) {
                e.target.style.background = "#cbd5e1";
                e.target.style.transform = "scale(1)";
              }
            }}
          />
        ))}
      </div>
    </section>
  );
}