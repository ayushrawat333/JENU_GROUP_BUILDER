import { useState } from "react";

export default function EnquireNow() {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: ""
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    // Phone validation
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[0-9]{10}$/.test(formData.phone.replace(/\s/g, ""))) {
      newErrors.phone = "Please enter a valid 10-digit phone number";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ""
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Success - you can add your API call here
      alert("Thank you for your enquiry! We will contact you soon.");
      
      // Reset form
      setFormData({ name: "", email: "", phone: "" });
      setOpen(false);
      
    } catch (error) {
      alert("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* FIXED BUTTON - Always visible for testing */}
      <button
        onClick={() => setOpen(true)}
        style={{
          position: "fixed",
          right: "0px",
          top: "50%",
          transform: "translateY(-50%) rotate(-90deg)",
          backgroundColor: "#1e3a8a",
          color: "white",
          padding: "0.75rem 1.5rem",
          borderRadius: "8px",
          border: "none",
          cursor: "pointer",
          fontWeight: "600",
          letterSpacing: "1px",
          zIndex: 1000,
          boxShadow: "0 4px 15px rgba(30, 58, 138, 0.3)",
          transition: "all 0.3s ease"
        }}
        onMouseEnter={(e) => {
          e.target.style.backgroundColor = "#1d4ed8";
          e.target.style.boxShadow = "0 6px 20px rgba(30, 58, 138, 0.4)";
        }}
        onMouseLeave={(e) => {
          e.target.style.backgroundColor = "#1e3a8a";
          e.target.style.boxShadow = "0 4px 15px rgba(30, 58, 138, 0.3)";
        }}
      >
        ENQUIRE NOW
      </button>

      {/* OVERLAY */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.6)",
            zIndex: 999,
          }}
        />
      )}

      {/* MODAL */}
      {open && (
        <div
          style={{
            position: "fixed",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            backgroundColor: "#fff",
            width: "400px",
            borderRadius: "16px",
            padding: "2rem",
            zIndex: 1001,
            boxShadow: "0 20px 50px rgba(0,0,0,0.3)",
          }}
        >
          {/* CLOSE BUTTON */}
          <button
            onClick={() => setOpen(false)}
            style={{
              position: "absolute",
              top: "12px",
              right: "12px",
              background: "none",
              border: "none",
              fontSize: "22px",
              cursor: "pointer",
              color: "#666"
            }}
          >
            ×
          </button>

          {/* FORM */}
          <h2
            style={{
              textAlign: "center",
              marginBottom: "1.5rem",
              fontWeight: "700",
              color: "#1e293b",
            }}
          >
            ENQUIRE NOW
          </h2>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {/* Name Field */}
            <div>
              <input
                type="text"
                placeholder="Full Name *"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                style={{
                  ...inputStyle,
                  borderColor: errors.name ? "#ef4444" : "#cbd5f5"
                }}
              />
              {errors.name && (
                <p style={{ color: "#ef4444", fontSize: "0.75rem", marginTop: "0.25rem" }}>
                  {errors.name}
                </p>
              )}
            </div>

            {/* Email Field */}
            <div>
              <input
                type="email"
                placeholder="Email Address *"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                style={{
                  ...inputStyle,
                  borderColor: errors.email ? "#ef4444" : "#cbd5f5"
                }}
              />
              {errors.email && (
                <p style={{ color: "#ef4444", fontSize: "0.75rem", marginTop: "0.25rem" }}>
                  {errors.email}
                </p>
              )}
            </div>

            {/* Phone Field */}
            <div>
              <input
                type="tel"
                placeholder="Phone Number *"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                maxLength="10"
                style={{
                  ...inputStyle,
                  borderColor: errors.phone ? "#ef4444" : "#cbd5f5"
                }}
              />
              {errors.phone && (
                <p style={{ color: "#ef4444", fontSize: "0.75rem", marginTop: "0.25rem" }}>
                  {errors.phone}
                </p>
              )}
            </div>

            {/* Privacy Policy */}
            <label style={{ fontSize: "0.85rem", color: "#475569", display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <input type="checkbox" defaultChecked /> 
              <span>I agree to the Privacy Policy & Terms.</span>
            </label>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              style={{
                marginTop: "1rem",
                padding: "0.75rem",
                backgroundColor: isSubmitting ? "#9ca3af" : "#1e293b",
                color: "white",
                border: "none",
                borderRadius: "8px",
                fontWeight: "600",
                cursor: isSubmitting ? "not-allowed" : "pointer",
                transition: "background-color 0.3s ease"
              }}
            >
              {isSubmitting ? "Submitting..." : "Submit Enquiry"}
            </button>
          </form>
        </div>
      )}
    </>
  );
}

const inputStyle = {
  width: "100%",
  padding: "0.75rem",
  borderRadius: "8px",
  border: "1px solid",
  fontSize: "1rem",
  transition: "border-color 0.3s ease"
};
