import { useState } from "react";
import { 
  FaMapMarkerAlt, 
  FaPhone, 
  FaEnvelope, 
  FaUser, 
  FaDownload,
  FaGift,
  FaPaperPlane,
} from "react-icons/fa";

const ProjectLeadCard = () => {
  const [mobile, setMobile] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");

  const highlights = [];

  return (
    <div className="relative" style={{ paddingTop: '1.5rem', paddingBottom: '1.5rem' }}>
      {/* Glassmorphism Card with Light Colors */}
      <div 
        style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0.15) 100%)',
          backdropFilter: 'blur(25px)',
          WebkitBackdropFilter: 'blur(25px)',
          boxShadow: `
            0 40px 80px -12px rgba(0, 0, 0, 0.3),
            0 20px 40px -8px rgba(0, 0, 0, 0.2),
            0 8px 16px -4px rgba(0, 0, 0, 0.15),
            0 0 0 1px rgba(255,255,255,0.4),
            inset 0 2px 4px rgba(255,255,255,0.5),
            inset 0 -2px 4px rgba(0,0,0,0.05)
          `,
          border: '1px solid rgba(255,255,255,0.4)',
          borderRadius: '1.5rem',
          width: '380px',
          maxWidth: '26rem',
          overflow: 'hidden',
          position: 'relative',
          padding: '1.25rem'
        }}
      >
        {/* Decorative Light Elements */}
        <div 
          style={{
            position: 'absolute',
            top: '0',
            right: '0',
            width: '8rem',
            height: '8rem',
            background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.15), rgba(147, 51, 234, 0.15))',
            borderRadius: '50%',
            transform: 'translate(4rem, -4rem)',
            animation: 'pulse 3s infinite',
            filter: 'blur(2px)'
          }}
        ></div>
        <div 
          style={{
            position: 'absolute',
            bottom: '0',
            left: '0',
            width: '6rem',
            height: '6rem',
            background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.15), rgba(59, 130, 246, 0.15))',
            borderRadius: '50%',
            transform: 'translate(-3rem, 3rem)',
            animation: 'pulse 3s infinite 1s',
            filter: 'blur(2px)'
          }}
        ></div>
        
        {/* Header */}
        <div style={{ position: 'relative', zIndex: '10', textAlign: 'center', marginBottom: '1.25rem' }}>
          <h1 
            style={{
              fontSize: '1.375rem',
              fontWeight: 'bold',
              color: '#1e40af',
              marginBottom: '0.375rem',
              textShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}
          >
            JENU'S GROUPS
          </h1>
          <p style={{ color: '#3b82f6', fontSize: '0.875rem', fontWeight: '600' }}>
            BUILDERS & LAND DEVELOPERS
          </p>
        </div>

        {/* Highlights */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem', marginBottom: '1.5rem', position: 'relative', zIndex: '10' }}>
          {highlights.map((item, index) => (
            <div 
              key={index} 
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.4), rgba(255,255,255,0.2))',
                backdropFilter: 'blur(15px)',
                borderRadius: '0.75rem',
                padding: '0.75rem',
                textAlign: 'center',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
                border: '1px solid rgba(255,255,255,0.4)',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'linear-gradient(135deg, rgba(255,255,255,0.5), rgba(255,255,255,0.3))';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'linear-gradient(135deg, rgba(255,255,255,0.4), rgba(255,255,255,0.2))';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              <div 
                style={{
                  width: '2.5rem',
                  height: '2.5rem',
                  backgroundColor: item.bg,
                  borderRadius: '0.75rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 0.5rem auto',
                  boxShadow: '0 4px 12px rgba(59, 130, 246, 0.2)'
                }}
              >
                <item.icon style={{ fontSize: '1rem', color: item.color }} />
              </div>
              <p style={{ fontSize: '0.75rem', color: '#1e40af', fontWeight: '600' }}>
                {item.text}
              </p>
            </div>
          ))}
        </div>

        {/* Download Button */}
        <button 
          style={{
            width: '100%',
            background: 'linear-gradient(135deg, #f97316, #ea580c)',
            color: 'white',
            fontWeight: 'bold',
            padding: '0.625rem',
            borderRadius: '0.625rem',
            marginBottom: '1rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.375rem',
            transition: 'all 0.3s ease',
            transform: 'scale(1)',
            boxShadow: '0 8px 25px rgba(249, 115, 22, 0.3)',
            border: 'none',
            cursor: 'pointer',
            position: 'relative',
            zIndex: '10',
            fontSize: '0.875rem'
          }}
          onMouseEnter={(e) => {
            e.target.style.background = 'linear-gradient(135deg, #ea580c, #dc2626)';
            e.target.style.transform = 'scale(1.02)';
            e.target.style.boxShadow = '0 12px 35px rgba(249, 115, 22, 0.4)';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'linear-gradient(135deg, #f97316, #ea580c)';
            e.target.style.transform = 'scale(1)';
            e.target.style.boxShadow = '0 8px 25px rgba(249, 115, 22, 0.3)';
          }}
        >
          <FaDownload style={{ fontSize: '0.875rem' }} />
          <span>Download Brochure</span>
        </button>

        {/* Form Section */}
        <div style={{ position: 'relative', zIndex: '10' }}>
          <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
            <div 
              style={{
                background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.15), rgba(59, 130, 246, 0.15))',
                backdropFilter: 'blur(15px)',
                borderRadius: '0.625rem',
                padding: '1rem',
                boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                border: '1px solid rgba(255,255,255,0.3)'
              }}
            >
              <h3 
                style={{
                  fontSize: '1.125rem',
                  fontWeight: 'bold',
                  color: '#1e40af',
                  marginBottom: '0.375rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.375rem'
                }}
              >
                <FaGift style={{ color: '#f59e0b', fontSize: '1.125rem' }} />
                <span>Get Exclusive Offers</span>
              </h3>
              <p style={{ color: '#1e3a8a', fontSize: '0.875rem' }}>
                Register for special pricing
              </p>
            </div>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {/* Name Fields */}
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{ color: '#3b82f6', flexShrink: '0' }}>
                  <FaUser style={{ fontSize: '1rem' }} />
                </div>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="First Name"
                  style={{ 
                    width: '130px', 
                    height: '45px',
                    paddingLeft: '10px',
                    paddingRight: '10px',
                    border: 'none',
                    outline: 'none',
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.4), rgba(255,255,255,0.2))',
                    backdropFilter: 'blur(15px)',
                    borderRadius: '0.625rem',
                    color: '#1e40af',
                    fontSize: '0.875rem',
                    fontWeight: '500',
                    boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
                    transition: 'all 0.3s ease'
                  }}
                  onFocus={(e) => {
                    e.target.style.background = 'linear-gradient(135deg, rgba(255,255,255,0.6), rgba(255,255,255,0.4))';
                    e.target.style.boxShadow = '0 8px 25px rgba(59, 130, 246, 0.2)';
                  }}
                  onBlur={(e) => {
                    e.target.style.background = 'linear-gradient(135deg, rgba(255,255,255,0.4), rgba(255,255,255,0.2))';
                    e.target.style.boxShadow = '0 4px 16px rgba(0,0,0,0.1)';
                  }}
                />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                <div style={{ color: '#3b82f6', flexShrink: '0' }}>
                  <FaUser style={{ fontSize: '1rem' }} />
                </div>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Last Name"
                  style={{ 
                    width: '130px', 
                    height: '45px',
                    paddingLeft: '10px',
                    paddingRight: '10px',
                    border: 'none',
                    outline: 'none',
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.4), rgba(255,255,255,0.2))',
                    backdropFilter: 'blur(15px)',
                    borderRadius: '0.625rem',
                    color: '#1e40af',
                    fontSize: '0.875rem',
                    fontWeight: '500',
                    boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
                    transition: 'all 0.3s ease'
                  }}
                  onFocus={(e) => {
                    e.target.style.background = 'linear-gradient(135deg, rgba(255,255,255,0.6), rgba(255,255,255,0.4))';
                    e.target.style.boxShadow = '0 8px 25px rgba(59, 130, 246, 0.2)';
                  }}
                  onBlur={(e) => {
                    e.target.style.background = 'linear-gradient(135deg, rgba(255,255,255,0.4), rgba(255,255,255,0.2))';
                    e.target.style.boxShadow = '0 4px 16px rgba(0,0,0,0.1)';
                  }}
                />
              </div>
            </div>

            {/* Mobile Number */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
              <div style={{ color: '#3b82f6', flexShrink: '0' }}>
                <FaPhone style={{ fontSize: '1rem' }} />
              </div>
              <div style={{ position: 'relative' }}>
                <input
                  type="tel"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="Mobile Number*"
                  maxLength="10"
                  style={{ 
                    width: '280px', 
                    height: '45px',
                    paddingLeft: '14px',
                    paddingRight: '55px',
                    border: 'none',
                    outline: 'none',
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.4), rgba(255,255,255,0.2))',
                    backdropFilter: 'blur(15px)',
                    borderRadius: '0.625rem',
                    color: '#1e40af',
                    fontSize: '0.875rem',
                    fontWeight: '500',
                    boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
                    transition: 'all 0.3s ease'
                  }}
                  onFocus={(e) => {
                    e.target.style.background = 'linear-gradient(135deg, rgba(255,255,255,0.6), rgba(255,255,255,0.4))';
                    e.target.style.boxShadow = '0 8px 25px rgba(59, 130, 246, 0.2)';
                  }}
                  onBlur={(e) => {
                    e.target.style.background = 'linear-gradient(135deg, rgba(255,255,255,0.4), rgba(255,255,255,0.2))';
                    e.target.style.boxShadow = '0 4px 16px rgba(0,0,0,0.1)';
                  }}
                />
                <button 
                  style={{
                    position: 'absolute',
                    right: '8px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
                    color: 'white',
                    fontSize: '0.75rem',
                    fontWeight: '600',
                    padding: '0.375rem 0.625rem',
                    borderRadius: '0.5rem',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)',
                    border: 'none',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = 'linear-gradient(135deg, #1d4ed8, #1e3a8a)';
                    e.target.style.transform = 'translateY(-50%) scale(1.05)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'linear-gradient(135deg, #3b82f6, #1d4ed8)';
                    e.target.style.transform = 'translateY(-50%) scale(1)';
                  }}
                >
                  OTP
                </button>
              </div>
            </div>

            {/* Email */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
              <div style={{ color: '#3b82f6', flexShrink: '0' }}>
                <FaEnvelope style={{ fontSize: '1rem' }} />
              </div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                style={{ 
                  width: '280px', 
                  height: '45px',
                  paddingLeft: '14px',
                  paddingRight: '14px',
                  border: 'none',
                  outline: 'none',
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.4), rgba(255,255,255,0.2))',
                  backdropFilter: 'blur(15px)',
                  borderRadius: '0.625rem',
                  color: '#1e40af',
                  fontSize: '0.875rem',
                  fontWeight: '500',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
                  transition: 'all 0.3s ease'
                }}
                onFocus={(e) => {
                  e.target.style.background = 'linear-gradient(135deg, rgba(255,255,255,0.6), rgba(255,255,255,0.4))';
                  e.target.style.boxShadow = '0 8px 25px rgba(59, 130, 246, 0.2)';
                }}
                onBlur={(e) => {
                  e.target.style.background = 'linear-gradient(135deg, rgba(255,255,255,0.4), rgba(255,255,255,0.2))';
                  e.target.style.boxShadow = '0 4px 16px rgba(0,0,0,0.1)';
                }}
              />
            </div>

            {/* Submit Button */}
            <div style={{ paddingTop: '0.75rem' }}>
              <button 
                style={{ 
                  width: 'calc(100% - 1rem)', 
                  height: '45px',
                  margin: '0 0.5rem',
                  background: 'linear-gradient(135deg, #10b981, #059669)',
                  color: 'white',
                  fontWeight: 'bold',
                  borderRadius: '0.625rem',
                  fontSize: '0.875rem',
                  transition: 'all 0.3s ease',
                  transform: 'scale(1)',
                  boxShadow: '0 8px 25px rgba(16, 185, 129, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.375rem',
                  border: 'none',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'linear-gradient(135deg, #059669, #047857)';
                  e.target.style.transform = 'scale(1.02)';
                  e.target.style.boxShadow = '0 12px 35px rgba(16, 185, 129, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'linear-gradient(135deg, #10b981, #059669)';
                  e.target.style.transform = 'scale(1)';
                  e.target.style.boxShadow = '0 8px 25px rgba(16, 185, 129, 0.3)';
                }}
              >
                <FaPaperPlane style={{ fontSize: '0.875rem' }} />
                <span>Submit Details</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProjectLeadCard;