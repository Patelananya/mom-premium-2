import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { getMedicines } from '../utils/storage'
import MedicineCard from '../components/MedicineCard'
import './Medicines.css'

const Medicines = () => {
  const [searchParams] = useSearchParams()
  const [medicines, setMedicines] = useState([])
  const [filteredMedicines, setFilteredMedicines] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [priceSort, setPriceSort] = useState('none')
  const [prescriptionFilter, setPrescriptionFilter] = useState('all')

  useEffect(() => {
    const loadMedicines = () => {
      const allMedicines = getMedicines()
      setMedicines(allMedicines)
      setFilteredMedicines(allMedicines)
    }

    loadMedicines()

    // Listen for storage changes
    const handleStorageChange = () => {
      loadMedicines()
    }

    window.addEventListener('storage', handleStorageChange)
    window.addEventListener('medicinesUpdated', handleStorageChange)

    return () => {
      window.removeEventListener('storage', handleStorageChange)
      window.removeEventListener('medicinesUpdated', handleStorageChange)
    }
  }, [])

  // Handle search from URL params
  useEffect(() => {
    const searchFromUrl = searchParams.get('search')
    if (searchFromUrl) {
      setSearchTerm(searchFromUrl)
    }
  }, [searchParams])

  useEffect(() => {
    let filtered = [...medicines]

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(medicine =>
        medicine.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        medicine.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        medicine.category.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Category filter
    if (categoryFilter !== 'all') {
      filtered = filtered.filter(medicine => medicine.category === categoryFilter)
    }

    // Prescription filter
    if (prescriptionFilter === 'required') {
      filtered = filtered.filter(medicine => medicine.prescriptionRequired)
    } else if (prescriptionFilter === 'not-required') {
      filtered = filtered.filter(medicine => !medicine.prescriptionRequired)
    }

    // Price sort
    if (priceSort === 'low-high') {
      filtered.sort((a, b) => a.price - b.price)
    } else if (priceSort === 'high-low') {
      filtered.sort((a, b) => b.price - a.price)
    }

    setFilteredMedicines(filtered)
  }, [medicines, searchTerm, categoryFilter, priceSort, prescriptionFilter])

  const categories = ['all', ...new Set(medicines.map(m => m.category))]

  return (
    <div className="medicines-page">
      <div className="container">
        <h1 className="page-title">All Medicines</h1>

        {/* Filters Section */}
        <div className="filters-section">
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search medicines, brands, or categories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="filters-grid">
            <div className="filter-group">
              <label>Category</label>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="filter-select"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Price</label>
              <select
                value={priceSort}
                onChange={(e) => setPriceSort(e.target.value)}
                className="filter-select"
              >
                <option value="none">None</option>
                <option value="low-high">Low → High</option>
                <option value="high-low">High → Low</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Prescription</label>
              <select
                value={prescriptionFilter}
                onChange={(e) => setPrescriptionFilter(e.target.value)}
                className="filter-select"
              >
                <option value="all">All</option>
                <option value="required">Required</option>
                <option value="not-required">Not Required</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="results-info">
          <p>
            Showing {filteredMedicines.length} of {medicines.length} medicines
          </p>
        </div>

        {/* Medicines Grid */}
        {filteredMedicines.length > 0 ? (
          <div className="medicines-grid">
            {filteredMedicines.map(medicine => (
              <MedicineCard key={medicine.id} medicine={medicine} />
            ))}
          </div>
        ) : (
          <div className="no-results">
            <p>No medicines found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Medicines

