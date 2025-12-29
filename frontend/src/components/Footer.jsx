import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Mom Premium</h3>
            <p>Trusted Premium Medicines Delivered Safely</p>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/medicines">Medicines</a></li>
              <li><a href="/cart">Cart</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Contact</h4>
            <p>Email: support@mompremium.com</p>
            <p>Phone: +1 234 567 8900</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 Mom Premium. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

