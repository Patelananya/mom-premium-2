import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { addToCart } from '../utils/storage'
import './MedicineCard.css'

const MedicineCard = ({ medicine }) => {
  const { isAuthenticated } = useAuth()

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    
    if (!isAuthenticated) {
      alert('Please login to add items to cart')
      return
    }
    
    addToCart(medicine, 1)
    
    // Dispatch custom event to update cart count
    window.dispatchEvent(new Event('cartUpdated'))
    
    // Show success message
    const button = e.target
    const originalText = button.textContent
    button.textContent = 'Added!'
    button.style.background = '#2ecc71'
    
    setTimeout(() => {
      button.textContent = originalText
      button.style.background = ''
    }, 1500)
  }

  return (
    <div className="medicine-card">
      <Link to={`/medicine/${medicine.id}`} className="medicine-card-link">
        <div className="medicine-image-container">
          <img 
            src={medicine.image || 'https://via.placeholder.com/300x300?text=Medicine'} 
            alt={medicine.name}
            className="medicine-image"
          />
          {medicine.isPremium && (
            <span className="badge badge-premium">Premium</span>
          )}
          {medicine.prescriptionRequired && (
            <span className="badge badge-prescription">Rx Required</span>
          )}
        </div>
        
        <div className="medicine-info">
          <span className="medicine-brand">{medicine.brand}</span>
          <h3 className="medicine-name">{medicine.name}</h3>
          <span className="badge badge-category">{medicine.category}</span>
          <div className="medicine-price">
            ₹{medicine.price.toLocaleString('en-IN')}
          </div>
        </div>
      </Link>
      
      <button 
        className="add-to-cart-btn"
        onClick={handleAddToCart}
        disabled={!isAuthenticated}
      >
        {isAuthenticated ? 'Add to Cart' : 'Login to Add'}
      </button>
    </div>
  )
}

export default MedicineCard

