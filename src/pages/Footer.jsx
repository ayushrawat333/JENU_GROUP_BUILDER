import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaGithub, FaHeart, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import { SiTailwindcss, SiReact } from 'react-icons/si';

const Footer = () => {
  return (
    <footer 
      style={{
        background: 'linear-gradient(to right, #121316ff, #082061ff, #374151)',
        color: 'white',
        paddingTop: '4rem',
        paddingBottom: '2rem',
        paddingLeft: '1rem',
        paddingRight: '1rem',
        width: '100%'
      }}
    >
      <div 
        style={{
          maxWidth: '80rem',
          marginLeft: 'auto',
          marginRight: 'auto'
        }}
      >
        {/* Main Footer Content */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '2.5rem',
            marginBottom: '3rem'
          }}
        >
          
          {/* Brand Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div 
                style={{
                  padding: '0.5rem',
                  background: 'linear-gradient(to right, #9333ea, #ec4899)',
                  borderRadius: '0.5rem'
                }}
              >
                <SiReact style={{ fontSize: '1.5rem' }} />
              </div>
              <span 
                style={{
                  fontSize: '1.5rem',
                  fontWeight: 'bold',
                  background: 'linear-gradient(to right, #f472b6, #a855f7)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                JENU'S GROUPS
              </span>
            </div>
            <p style={{ color: '#d1d5db', lineHeight: '1.6' }}>
              Creating beautiful digital experiences with cutting-edge technology and innovative design.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              {[FaTwitter, FaFacebook, FaInstagram, FaLinkedin, FaGithub].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  style={{
                    padding: '0.75rem',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    borderRadius: '50%',
                    transition: 'all 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
                    e.target.style.transform = 'scale(1.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                    e.target.style.transform = 'scale(1)';
                  }}
                >
                  <Icon style={{ fontSize: '1.125rem' }} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 
              style={{
                fontSize: '1.25rem',
                fontWeight: 'bold',
                marginBottom: '1.5rem',
                position: 'relative',
                display: 'inline-block'
              }}
            >
              Quick Links
              <span 
                style={{
                  position: 'absolute',
                  bottom: '0',
                  left: '0',
                  width: '50%',
                  height: '2px',
                  background: 'linear-gradient(to right, #ec4899, #a855f7)'
                }}
              ></span>
            </h3>
            <ul style={{ listStyle: 'none', padding: '0', margin: '0' }}>
              {['Home', 'About Us', 'Projects', 'Gallery', 'Contact'].map((item, idx) => (
                <li key={idx} style={{ marginBottom: '1rem' }}>
                  <a
                    href="#"
                    style={{
                      color: '#d1d5db',
                      textDecoration: 'none',
                      transition: 'color 0.3s ease'
                    }}
                    onMouseEnter={(e) => e.target.style.color = 'white'}
                    onMouseLeave={(e) => e.target.style.color = '#d1d5db'}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 
              style={{
                fontSize: '1.25rem',
                fontWeight: 'bold',
                marginBottom: '1.5rem',
                position: 'relative',
                display: 'inline-block'
              }}
            >
              Services
              <span 
                style={{
                  position: 'absolute',
                  bottom: '0',
                  left: '0',
                  width: '50%',
                  height: '2px',
                  background: 'linear-gradient(to right, #ec4899, #a855f7)'
                }}
              ></span>
            </h3>
            <ul style={{ listStyle: 'none', padding: '0', margin: '0' }}>
              {['Villa Plots', 'Land Development', 'Construction', 'Property Investment', 'Legal Support'].map((item, idx) => (
                <li key={idx} style={{ marginBottom: '1rem' }}>
                  <a 
                    href="#" 
                    style={{
                      color: '#d1d5db',
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      transition: 'color 0.3s ease'
                    }}
                    onMouseEnter={(e) => e.target.style.color = 'white'}
                    onMouseLeave={(e) => e.target.style.color = '#d1d5db'}
                  >
                    <span 
                      style={{
                        width: '8px',
                        height: '8px',
                        backgroundColor: '#a855f7',
                        borderRadius: '50%',
                        marginRight: '0.75rem'
                      }}
                    ></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 
              style={{
                fontSize: '1.25rem',
                fontWeight: 'bold',
                marginBottom: '1.5rem',
                position: 'relative',
                display: 'inline-block'
              }}
            >
              Contact Info
              <span 
                style={{
                  position: 'absolute',
                  bottom: '0',
                  left: '0',
                  width: '50%',
                  height: '2px',
                  background: 'linear-gradient(to right, #ec4899, #a855f7)'
                }}
              ></span>
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <FaPhone style={{ color: '#a855f7' }} />
                <span style={{ color: '#d1d5db' }}>+91 98765 43210</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <FaEnvelope style={{ color: '#a855f7' }} />
                <span style={{ color: '#d1d5db' }}>info@jenusgroups.com</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <FaMapMarkerAlt style={{ color: '#a855f7' }} />
                <span style={{ color: '#d1d5db' }}>Bangalore, Karnataka</span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div 
          style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            margin: '2rem 0'
          }}
        ></div>

        {/* Bottom Footer */}
        <div 
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1.5rem'
          }}
        >
          <div style={{ color: '#9ca3af', textAlign: 'center' }}>
            <p style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              Made with <FaHeart style={{ color: '#ef4444', animation: 'pulse 2s infinite' }} /> using
              <SiReact style={{ color: '#3b82f6' }} />
              <SiTailwindcss style={{ color: '#06b6d4' }} />
            </p>
          </div>
          <div style={{ color: '#9ca3af' }}>
            <p>&copy; {new Date().getFullYear()} JENU'S GROUPS. All rights reserved.</p>
          </div>
          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <a 
              href="#" 
              style={{ 
                color: '#9ca3af', 
                textDecoration: 'none',
                transition: 'color 0.3s ease'
              }}
              onMouseEnter={(e) => e.target.style.color = 'white'}
              onMouseLeave={(e) => e.target.style.color = '#9ca3af'}
            >
              Privacy Policy
            </a>
            <a 
              href="#" 
              style={{ 
                color: '#9ca3af', 
                textDecoration: 'none',
                transition: 'color 0.3s ease'
              }}
              onMouseEnter={(e) => e.target.style.color = 'white'}
              onMouseLeave={(e) => e.target.style.color = '#9ca3af'}
            >
              Terms of Service
            </a>
            <a 
              href="#" 
              style={{ 
                color: '#9ca3af', 
                textDecoration: 'none',
                transition: 'color 0.3s ease'
              }}
              onMouseEnter={(e) => e.target.style.color = 'white'}
              onMouseLeave={(e) => e.target.style.color = '#9ca3af'}
            >
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
export const images = [
    "../../",
    "/img2.jpg",
    "/img3.jpg",
    "/img4.jpg",
    "/img5.jpg",
];
