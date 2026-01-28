import JENUSLOGO from "../assets/JENUS_logo.png";
import backgroundHeader from "../assets/backgroundHeader1.jpg";
import ProjectLeadCard from "../components/ProjectLeadCard";
import PhotoLobbyOne from "../compnent/PhotoLobbyOne";
import About from "./About";
import GalleryCarousel from "../components/GalleryCarousel";
import FAQ from "./FAQ";
import LocationHighlights from "../components/LocationHighlights";
import EnquireNow from "./EnquireNow";
import { 
  FaHome, 
  FaSwimmingPool, 
  FaTree, 
  FaBolt, 
  FaCheckCircle, 
  FaBuilding,
  FaStar
} from "react-icons/fa";
import Footer from "./Footer";
export default function Home() {
  return (
    <div className="w-full" style={{ backgroundColor: '#f8fafc' }}>
      {/* ===== FULL SCREEN BACKGROUND SECTION ===== */}
      <section 
        id="home"
        className="relative w-full h-screen overflow-hidden"
        style={{ 
          backgroundImage: `url(${backgroundHeader})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          height: '100vh'
        }}
      >
        {/* Optional Overlay */}
        <div className="absolute inset-0 bg-black/20"></div>

        {/* ProjectLeadCard - RIGHT CENTER */}
        <div 
          className="absolute z-50"
          style={{ 
            top: '55%', 
            right: '120px',
            transform: 'translateY(-50%)'
          }}
        >
          {/* Localized background overlay for better card visibility */}
          <div className="absolute inset-0 bg-black/40 rounded-lg -z-10"></div>
          <ProjectLeadCard />
        </div>
      </section>
          <div id="about" style={{ backgroundColor: '#f8fafc' }}>
        <About/>
      </div>
      {/* ===== SCROLLABLE CONTENT SECTION ===== */}
      <main style={{ backgroundColor: '#f8fafc' }}>
        {/* JENU'S GROUPS Company Information Section */}
        <section className="py-16" style={{ backgroundColor: '#f8fafc' }}>
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full blur-xl"></div>
            <div className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full blur-xl"></div>
            <div className="absolute bottom-20 left-1/4 w-20 h-20 bg-gradient-to-br from-indigo-400 to-blue-500 rounded-full blur-xl"></div>
          </div>
          
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            {/* Company Header */}
            <div className="text-center mb-12">
              <h1 
                className="text-6xl md:text-7xl lg:text-8xl font-black text-blue-900 mb-8 mt-8 tracking-tight"
                style={{
                  fontSize: 'clamp(2rem, 4vw, 4rem)',
                  fontWeight: '900',
                  color: '#1e3a8a',
                  marginTop: '2rem',
                  marginBottom: '2rem',
                  letterSpacing: '-0.025em'
                }}
              >
                JENU'S GROUPS
              </h1>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mt-4 rounded-full"></div>
            </div>

            {/* Overview Section */}
            <div style={{ marginLeft: '16rem', marginRight: '16rem', marginBottom: '2rem' }}>
              <p style={{ lineHeight: '1.8', marginBottom: '1.5rem' }}>
                <span style={{ fontWeight: 'bold', color: '#1e3a8a' }}>Overview:</span> JENU'S GROUPS is a trusted name in real estate development, specializing in thoughtfully planned residential layouts, premium villa plots, and quality infrastructure development. With a strong focus on transparency, timely delivery, and customer satisfaction, JENU'S GROUPS is committed to creating well-designed living spaces that blend modern planning with long-term value.
              </p>
              <p style={{ lineHeight: '1.8', marginBottom: '1.5rem' }}>
                Each project by JENU'S GROUPS is developed with meticulous attention to layout design, road networks, green spaces, and essential amenities—ensuring a secure, comfortable, and future-ready lifestyle for homeowners and investors alike.
              </p>
            </div>

            {/* Vision & Philosophy and Location Advantage */}
            <div style={{ marginLeft: '16rem', marginRight: '16rem' }}>
              <p style={{ lineHeight: '1.8', marginBottom: '1.5rem' }}>
                <span style={{ fontWeight: 'bold', color: '#1e3a8a' }}>Vision & Philosophy:</span> At JENU'S GROUPS, our vision is to develop sustainable communities that enhance quality of life while offering excellent investment potential. We believe in ethical business practices, clear documentation, and delivering projects that stand the test of time.
              </p>
              <p style={{ lineHeight: '1.8', marginBottom: '1.5rem' }}>
                <span style={{ fontWeight: 'bold', color: '#1e3a8a' }}>Location Advantage:</span> Projects by JENU'S GROUPS are strategically located in fast-growing corridors with excellent connectivity to major highways, employment hubs, educational institutions, healthcare facilities, and daily conveniences. Carefully chosen locations ensure seamless access to city centers while offering a peaceful and green living environment.
              </p>
            </div>

            {/* Key Highlights */}
            <div 
              className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-4 md:p-6 hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-1"
              style={{ margin: '1rem' }}
            >
      
            </div>
          </div>
        </section>
      </main>
      <div id="faq" style={{ backgroundColor: '#f8fafc' }}>
        <FAQ/>
      </div>
      <div id="gallery" style={{ backgroundColor: '#f8fafc' }}>
        <GalleryCarousel/>
      </div>
      {/* <div className="my-20 my-10 md:my-16 lg:my-20" 
      style={{marginBottom:"40px"}}>
        <PhotoLobbyOne/>
      </div> */}
      <div id="location" style={{ backgroundColor: '#f8fafc' }}>
        <LocationHighlights/>
      </div>
      <div
       style={{ 
          backgroundImage: `url(${backgroundHeader})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          height: '100vh'
        }}
      >

      </div>
      <div id="contact" style={{ backgroundColor: '#f8fafc' }}>
            <Footer/>
      </div>
      
      {/* Fixed Enquire Now Button */}
      <EnquireNow />
    </div>
  );
}