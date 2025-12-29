import { Link } from 'react-router-dom'
import { getMedicines } from '../utils/storage'
import MedicineCard from '../components/MedicineCard'
import './Home.css'

const Home = () => {
  const medicines = getMedicines()
  const featuredMedicines = medicines.filter(m => m.isPremium).slice(0, 6)

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Trusted Premium Medicines Delivered Safely</h1>
            <p className="hero-subtitle">
              Your trusted partner for specialty and premium medicines. 
              Authentic products, fast delivery, and uncompromising safety.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-us">
        <div className="container">
          <h2 className="section-title">Why Choose Us</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">✓</div>
              <h3>100% Authentic</h3>
              <p>All medicines are sourced directly from authorized distributors and verified for authenticity.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🚚</div>
              <h3>Fast Delivery</h3>
              <p>Express delivery options available. Your medicines delivered safely and on time.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Safe & Secure</h3>
              <p>Your health data and prescriptions are handled with the utmost care and security.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">👨‍⚕️</div>
              <h3>Expert Support</h3>
              <p>Our team of pharmacists is available to assist you with any queries.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Medicines */}
      <section className="featured-medicines">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Featured Premium Medicines</h2>
            <Link to="/medicines" className="btn btn-outline">
              View All
            </Link>
          </div>
          
          {featuredMedicines.length > 0 ? (
            <div className="medicines-grid">
              {featuredMedicines.map(medicine => (
                <MedicineCard key={medicine.id} medicine={medicine} />
              ))}
            </div>
          ) : (
            <p className="no-medicines">No featured medicines available.</p>
          )}
        </div>
      </section>
    </div>
  )
}

export default Home

