import { useState, useEffect } from 'react'
import { getMedicines, addMedicine, updateMedicine, deleteMedicine } from '../utils/storage'
import './Admin.css'

const Admin = () => {
  const [medicines, setMedicines] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editingMedicine, setEditingMedicine] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    price: '',
    category: '',
    description: '',
    composition: '',
    prescriptionRequired: false,
    isPremium: false,
    image: ''
  })

  useEffect(() => {
    loadMedicines()
  }, [])

  const loadMedicines = () => {
    const allMedicines = getMedicines()
    setMedicines(allMedicines)
  }

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const medicineData = {
      ...formData,
      price: parseFloat(formData.price),
      prescriptionRequired: formData.prescriptionRequired === true || formData.prescriptionRequired === 'true',
      isPremium: formData.isPremium === true || formData.isPremium === 'true'
    }

    if (editingMedicine) {
      updateMedicine(editingMedicine.id, medicineData)
    } else {
      addMedicine(medicineData)
    }

    resetForm()
    loadMedicines()
    window.dispatchEvent(new Event('medicinesUpdated'))
  }

  const handleEdit = (medicine) => {
    setEditingMedicine(medicine)
    setFormData({
      name: medicine.name,
      brand: medicine.brand,
      price: medicine.price.toString(),
      category: medicine.category,
      description: medicine.description || '',
      composition: medicine.composition || '',
      prescriptionRequired: medicine.prescriptionRequired || false,
      isPremium: medicine.isPremium || false,
      image: medicine.image || ''
    })
    setShowForm(true)
  }

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this medicine?')) {
      deleteMedicine(id)
      loadMedicines()
      window.dispatchEvent(new Event('medicinesUpdated'))
    }
  }

  const resetForm = () => {
    setFormData({
      name: '',
      brand: '',
      price: '',
      category: '',
      description: '',
      composition: '',
      prescriptionRequired: false,
      isPremium: false,
      image: ''
    })
    setEditingMedicine(null)
    setShowForm(false)
  }

  const categories = ['Oncology', 'Rheumatology', 'Endocrinology', 'Cardiology', 'Neurology', 'Other']

  return (
    <div className="admin-page">
      <div className="container">
        <div className="admin-header">
          <h1 className="page-title">Admin Panel</h1>
          <button
            onClick={() => {
              resetForm()
              setShowForm(true)
            }}
            className="btn btn-primary"
          >
            + Add New Medicine
          </button>
        </div>

        {showForm && (
          <div className="admin-form-section">
            <div className="form-card">
              <div className="form-header">
                <h2>{editingMedicine ? 'Edit Medicine' : 'Add New Medicine'}</h2>
                <button onClick={resetForm} className="close-btn">×</button>
              </div>

              <form onSubmit={handleSubmit} className="admin-form">
                <div className="form-row">
                  <div className="input-group">
                    <label>Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="input-group">
                    <label>Brand *</label>
                    <input
                      type="text"
                      name="brand"
                      value={formData.brand}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="input-group">
                    <label>Price (₹) *</label>
                    <input
                      type="number"
                      name="price"
                      value={formData.price}
                      onChange={handleInputChange}
                      min="0"
                      step="0.01"
                      required
                    />
                  </div>

                  <div className="input-group">
                    <label>Category *</label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select Category</option>
                      {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="input-group">
                  <label>Description *</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows="4"
                    required
                  />
                </div>

                <div className="input-group">
                  <label>Composition</label>
                  <input
                    type="text"
                    name="composition"
                    value={formData.composition}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="input-group">
                  <label>Image URL</label>
                  <input
                    type="url"
                    name="image"
                    value={formData.image}
                    onChange={handleInputChange}
                    placeholder="https://example.com/image.jpg"
                  />
                </div>

                <div className="form-row">
                  <div className="checkbox-group">
                    <label>
                      <input
                        type="checkbox"
                        name="prescriptionRequired"
                        checked={formData.prescriptionRequired}
                        onChange={handleInputChange}
                      />
                      Prescription Required
                    </label>
                  </div>

                  <div className="checkbox-group">
                    <label>
                      <input
                        type="checkbox"
                        name="isPremium"
                        checked={formData.isPremium}
                        onChange={handleInputChange}
                      />
                      Premium Medicine
                    </label>
                  </div>
                </div>

                <div className="form-actions">
                  <button type="submit" className="btn btn-primary">
                    {editingMedicine ? 'Update Medicine' : 'Add Medicine'}
                  </button>
                  <button type="button" onClick={resetForm} className="btn btn-outline">
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div className="medicines-list">
          <h2>All Medicines ({medicines.length})</h2>
          
          {medicines.length > 0 ? (
            <div className="admin-medicines-grid">
              {medicines.map(medicine => (
                <div key={medicine.id} className="admin-medicine-card">
                  <img
                    src={medicine.image || 'https://via.placeholder.com/200x200?text=Medicine'}
                    alt={medicine.name}
                    className="admin-medicine-image"
                  />
                  <div className="admin-medicine-info">
                    <h3>{medicine.name}</h3>
                    <p className="admin-medicine-brand">{medicine.brand}</p>
                    <p className="admin-medicine-category">{medicine.category}</p>
                    <p className="admin-medicine-price">₹{medicine.price.toLocaleString('en-IN')}</p>
                    <div className="admin-medicine-badges">
                      {medicine.isPremium && <span className="badge badge-premium">Premium</span>}
                      {medicine.prescriptionRequired && <span className="badge badge-prescription">Rx</span>}
                    </div>
                  </div>
                  <div className="admin-medicine-actions">
                    <button
                      onClick={() => handleEdit(medicine)}
                      className="btn btn-secondary"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(medicine.id)}
                      className="btn btn-danger"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="no-medicines">No medicines found. Add your first medicine!</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default Admin

