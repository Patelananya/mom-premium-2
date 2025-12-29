import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { getMedicineById, addToCart } from '../utils/storage'
import './MedicineDetails.css'

const MedicineDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [medicine, setMedicine] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [addedToCart, setAddedToCart] = useState(false)

  useEffect(() => {
    const loadMedicine = () => {
      const med = getMedicineById(id)
      if (med) {
        setMedicine(med)
      } else {
        navigate('/medicines')
      }
    }

    loadMedicine()

    window.addEventListener('storage', loadMedicine)
    window.addEventListener('medicinesUpdated', loadMedicine)

    return () => {
      window.removeEventListener('storage', loadMedicine)
      window.removeEventListener('medicinesUpdated', loadMedicine)
    }
  }, [id, navigate])

  const handleAddToCart = () => {
    if (medicine) {
      addToCart(medicine, quantity)
      setAddedToCart(true)
      
      // Dispatch custom event to update cart count in header
      window.dispatchEvent(new Event('cartUpdated'))
      
      setTimeout(() => {
        setAddedToCart(false)
      }, 2000)
    }
  }

  const handleQuantityChange = (delta) => {
    setQuantity(prev => Math.max(1, prev + delta))
  }

  if (!medicine) {
    return <div className="loading">Loading...</div>
  }

  return (
    <div className="medicine-details-page">
      <div className="container">
        <button onClick={() => navigate(-1)} className="back-button">
          ← Back
        </button>

        <div className="medicine-details-content">
          <div className="medicine-image-section">
            <img 
              src={medicine.image || 'https://via.placeholder.com/500x500?text=Medicine'} 
              alt={medicine.name}
              className="medicine-detail-image"
            />
            <div className="badges-container">
              {medicine.isPremium && (
                <span className="badge badge-premium">Premium</span>
              )}
              {medicine.prescriptionRequired && (
                <span className="badge badge-prescription">Prescription Required</span>
              )}
            </div>
          </div>

          <div className="medicine-info-section">
            <span className="medicine-brand">{medicine.brand}</span>
            <h1 className="medicine-detail-name">{medicine.name}</h1>
            <span className="badge badge-category">{medicine.category}</span>

            <div className="medicine-price-section">
              <span className="price-label">Price</span>
              <div className="medicine-detail-price">
                ₹{medicine.price.toLocaleString('en-IN')}
              </div>
            </div>

            <div className="medicine-description">
              <h3>Description</h3>
              <p>{medicine.description}</p>
            </div>

            {medicine.composition && (
              <div className="medicine-composition">
                <h3>Composition</h3>
                <p>{medicine.composition}</p>
              </div>
            )}

            <div className="add-to-cart-section">
              <div className="quantity-controls">
                <label>Quantity:</label>
                <div className="quantity-input-group">
                  <button 
                    onClick={() => handleQuantityChange(-1)}
                    className="quantity-btn"
                  >
                    −
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    min="1"
                    className="quantity-input"
                  />
                  <button 
                    onClick={() => handleQuantityChange(1)}
                    className="quantity-btn"
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                onClick={handleAddToCart}
                className={`btn btn-primary add-to-cart-btn ${addedToCart ? 'added' : ''}`}
              >
                {addedToCart ? '✓ Added to Cart' : 'Add to Cart'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MedicineDetails

