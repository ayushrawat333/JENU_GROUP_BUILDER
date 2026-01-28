import { useState } from "react";

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);
  
  const faqs = [
    {
      question: "Where is JENU'S GROUPS located?",
      answer: "JENU'S GROUPS is strategically located on Nelamangala - Tumkur Road, offering excellent connectivity to Bangalore city center and major IT hubs."
    },
    {
      question: "How many units are available in the project?",
      answer: "The project comprises 735 thoughtfully planned residential plots with various sizes to suit different requirements."
    },
    {
      question: "What are the plot sizes available?",
      answer: "Plot sizes range from 1200 sq.ft to 2400 sq.ft, offering flexibility for different housing needs with clear titles and RERA compliance."
    },
    {
      question: "How far is it from Tumkur Road?",
      answer: "The project is conveniently located just 2 km from the main Tumkur Road, ensuring easy connectivity while maintaining a peaceful environment."
    },
    {
      question: "What amenities are provided?",
      answer: "Comprehensive amenities including wide internal roads, underground utilities, street lighting, landscaped parks, and 24/7 security."
    },
    {
      question: "Is the project RERA approved?",
      answer: "Yes, JENU'S GROUPS is fully RERA compliant with all necessary approvals and transparent documentation."
    },
    {
      question: "What is the payment structure?",
      answer: "We offer flexible payment plans including construction-linked schedules, easy EMI options, and special discounts for early bookings."
    },
    {
      question: "When will the project be ready?",
      answer: "The first phase is expected to be ready within 18-24 months with infrastructure work in advanced stages."
    }
  ];

  const handleClick = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section style={{ padding: '4rem 2rem', backgroundColor: '#f8fafc' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h1 style={{ 
            fontSize: '2.5rem', 
            fontWeight: '700', 
            color: '#1e3a8a', 
            marginBottom: '1rem' 
          }}>
            Frequently Asked Questions
          </h1>
          <p style={{ 
            fontSize: '1.1rem', 
            color: '#64748b', 
            maxWidth: '600px', 
            margin: '0 auto' 
          }}>
            Everything you need to know about JENU'S GROUPS
          </p>
        </div>

        {/* FAQ Items */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {faqs.map((faq, index) => (
            <div
              key={index}
              style={{
                backgroundColor: 'white',
                borderRadius: '12px',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                overflow: 'hidden',
                transition: 'all 0.3s ease'
              }}
            >
              {/* Question */}
              <div
                onClick={() => handleClick(index)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '1.5rem',
                  cursor: 'pointer',
                  backgroundColor: activeIndex === index ? '#f1f5f9' : 'white',
                  transition: 'background-color 0.2s ease'
                }}
              >
                <h3 style={{
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  color: '#1f2937',
                  margin: '0',
                  paddingRight: '1rem',
                  flex: '1'
                }}>
                  {faq.question}
                </h3>
                <div style={{
                  width: '32px',
                  height: '32px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#3b82f6',
                  borderRadius: '50%',
                  flexShrink: '0',
                  minWidth: '32px',
                  minHeight: '32px',
                  color: 'white',
                  fontSize: '18px',
                  fontWeight: 'bold',
                }}>
                  {activeIndex === index ? '−' : '+'}
                </div>
              </div>

              {/* Answer */}
              {activeIndex === index && (
                <div style={{
                  padding: '0 1.5rem 1.5rem 1.5rem',
                  backgroundColor: '#f1f5f9'
                }}>
                  <div style={{
                    borderTop: '1px solid #e2e8f0',
                    paddingTop: '1rem'
                  }}>
                    <p style={{
                      color: '#4b5563',
                      lineHeight: '1.6',
                      margin: '0',
                      fontSize: '1rem'
                    }}>
                      {faq.answer}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}