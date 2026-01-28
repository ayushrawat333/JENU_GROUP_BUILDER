import aboutImage from "../assets/AboutAbou.png";

const About = () => {
  return (
    <section style={{ 
      padding: '6rem 2rem', 
      backgroundColor: '#f8fafc',
      minHeight: '80vh',
      display: 'flex',
      alignItems: 'center'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        {/* Main container */}
        <div style={{ 
          backgroundColor: 'rgba(255, 255, 255, 0.95)', 
          borderRadius: '2rem', 
          padding: '4rem',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.2)'
        }}>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '4rem',
            flexWrap: 'wrap'
          }}>
            {/* LEFT - TEXT CONTENT */}
            <div style={{ 
              flex: '1 1 500px',
              minWidth: '500px'
            }}>
              {/* Header */}
              <div style={{ marginBottom: '2.5rem' }}>
                <h2 style={{ 
                  fontSize: 'clamp(2rem, 4vw, 3rem)',
                  fontWeight: '900', 
                  color: '#1e3a8a',
                  marginBottom: '1rem',
                  lineHeight: '1.1',
                  background: 'linear-gradient(135deg, #1e3a8a, #3b82f6)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>
                  About JENU'S GROUPS
                </h2>
                <div style={{
                  width: '80px',
                  height: '4px',
                  background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                  borderRadius: '2px'
                }}></div>
              </div>

              {/* Content */}
              <div style={{ 
                fontSize: '1.1rem',
                lineHeight: '1.8',
                color: '#374151'
              }}>
                <p style={{ marginBottom: '1.5rem' }}>
                  <span style={{ 
                    fontWeight: '700', 
                    color: '#1e3a8a',
                    fontSize: '1.2rem'
                  }}>
                    JENU'S GROUPS – Builders & Land Developers
                  </span> is a growing and trusted real estate development company committed to delivering well-planned residential layouts and quality infrastructure projects.
                </p>

                <p style={{ marginBottom: '1.5rem' }}>
                  Built on the core values of <span style={{ fontWeight: '600', color: '#3b82f6' }}>trust, transparency, and long-term vision</span>, JENU'S GROUPS focuses on creating developments that offer both lifestyle value and strong investment potential.
                </p>

                <p>
                  Founded with a clear mission to bring professionalism and integrity into land development, JENU'S GROUPS has steadily expanded its presence by delivering thoughtfully designed projects in strategically chosen locations.
                </p>
              </div>
            </div>

            {/* RIGHT - PHOTO */}
            <div style={{ 
              flex: '0 0 400px',
              display: 'flex', 
              justifyContent: 'center',
              alignItems: 'center'
            }}>
              <div style={{ 
                position: 'relative',
                borderRadius: '2rem',
                overflow: 'hidden',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                transform: 'rotate(-2deg)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'rotate(0deg) scale(1.05)';
                e.currentTarget.style.boxShadow = '0 35px 70px -12px rgba(0, 0, 0, 0.35)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'rotate(-2deg) scale(1)';
                e.currentTarget.style.boxShadow = '0 25px 50px -12px rgba(0, 0, 0, 0.25)';
              }}>
                <img
                  src={aboutImage}
                  alt="JENU'S GROUPS Builders and Land Developers"
                  style={{ 
                    width: '400px', 
                    height: '400px',
                    objectFit: 'cover',
                    display: 'block'
                  }}
                />
                {/* Overlay gradient */}
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(139, 92, 246, 0.1))',
                  pointerEvents: 'none'
                }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;