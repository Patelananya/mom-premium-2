// localStorage utility functions

const STORAGE_KEYS = {
  MEDICINES: 'mom_premium_medicines',
  CART: 'mom_premium_cart',
  ORDERS: 'mom_premium_orders',
}

// Medicines storage
export const getMedicines = () => {
  const medicines = localStorage.getItem(STORAGE_KEYS.MEDICINES)
  return medicines ? JSON.parse(medicines) : []
}

export const saveMedicines = (medicines) => {
  localStorage.setItem(STORAGE_KEYS.MEDICINES, JSON.stringify(medicines))
}

export const addMedicine = (medicine) => {
  const medicines = getMedicines()
  const newId = medicines.length > 0 ? Math.max(...medicines.map(m => m.id)) + 1 : 1
  const newMedicine = { ...medicine, id: newId }
  medicines.push(newMedicine)
  saveMedicines(medicines)
  return newMedicine
}

export const updateMedicine = (id, updatedMedicine) => {
  const medicines = getMedicines()
  const index = medicines.findIndex(m => m.id === id)
  if (index !== -1) {
    medicines[index] = { ...medicines[index], ...updatedMedicine, id }
    saveMedicines(medicines)
    return medicines[index]
  }
  return null
}

export const deleteMedicine = (id) => {
  const medicines = getMedicines()
  const filtered = medicines.filter(m => m.id !== id)
  saveMedicines(filtered)
  return filtered
}

export const getMedicineById = (id) => {
  const medicines = getMedicines()
  return medicines.find(m => m.id === parseInt(id))
}

// Cart storage
export const getCart = () => {
  const cart = localStorage.getItem(STORAGE_KEYS.CART)
  return cart ? JSON.parse(cart) : []
}

export const saveCart = (cart) => {
  localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart))
}

export const addToCart = (medicine, quantity = 1) => {
  const cart = getCart()
  const existingItem = cart.find(item => item.id === medicine.id)
  
  if (existingItem) {
    existingItem.quantity += quantity
  } else {
    cart.push({ ...medicine, quantity })
  }
  
  saveCart(cart)
  return cart
}

export const updateCartItem = (id, quantity) => {
  const cart = getCart()
  const item = cart.find(item => item.id === id)
  
  if (item) {
    if (quantity <= 0) {
      return removeFromCart(id)
    }
    item.quantity = quantity
    saveCart(cart)
  }
  
  return cart
}

export const removeFromCart = (id) => {
  const cart = getCart()
  const filtered = cart.filter(item => item.id !== id)
  saveCart(filtered)
  return filtered
}

export const clearCart = () => {
  localStorage.removeItem(STORAGE_KEYS.CART)
}

// Orders storage
export const getOrders = () => {
  const orders = localStorage.getItem(STORAGE_KEYS.ORDERS)
  return orders ? JSON.parse(orders) : []
}

export const saveOrder = (order) => {
  const orders = getOrders()
  const newOrder = {
    ...order,
    id: orders.length > 0 ? Math.max(...orders.map(o => o.id)) + 1 : 1,
    date: new Date().toISOString(),
  }
  orders.push(newOrder)
  localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders))
  return newOrder
}

// Initialize sample data
export const initializeSampleData = () => {
  const existingMedicines = getMedicines()
  
  if (existingMedicines.length === 0) {
    const sampleMedicines = [
      {
        id: 1,
        name: "Imatinib Mesylate",
        brand: "Novartis",
        price: 12000,
        category: "Oncology",
        description: "Used in the treatment of chronic myeloid leukemia (CML) and gastrointestinal stromal tumors (GIST). This targeted therapy helps inhibit specific proteins that promote cancer cell growth.",
        composition: "Imatinib Mesylate 400mg",
        prescriptionRequired: true,
        isPremium: true,
        image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop"
      },
      {
        id: 2,
        name: "Trastuzumab",
        brand: "Roche",
        price: 45000,
        category: "Oncology",
        description: "Monoclonal antibody used for treating HER2-positive breast cancer. Administered via injection, this medication targets cancer cells specifically.",
        composition: "Trastuzumab 440mg",
        prescriptionRequired: true,
        isPremium: true,
        image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=400&fit=crop"
      },
      {
        id: 3,
        name: "Rituximab",
        brand: "Biogen",
        price: 35000,
        category: "Oncology",
        description: "Used for treating non-Hodgkin's lymphoma and chronic lymphocytic leukemia. This immunotherapy helps the immune system fight cancer cells.",
        composition: "Rituximab 500mg",
        prescriptionRequired: true,
        isPremium: true,
        image: "https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=400&h=400&fit=crop"
      },
      {
        id: 4,
        name: "Adalimumab",
        brand: "AbbVie",
        price: 28000,
        category: "Rheumatology",
        description: "Biologic medication for treating rheumatoid arthritis, psoriasis, and inflammatory bowel disease. Reduces inflammation and prevents joint damage.",
        composition: "Adalimumab 40mg",
        prescriptionRequired: true,
        isPremium: true,
        image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&h=400&fit=crop"
      },
      {
        id: 5,
        name: "Infliximab",
        brand: "Janssen",
        price: 32000,
        category: "Rheumatology",
        description: "Treatment for Crohn's disease, ulcerative colitis, and rheumatoid arthritis. Administered via IV infusion in clinical settings.",
        composition: "Infliximab 100mg",
        prescriptionRequired: true,
        isPremium: true,
        image: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=400&h=400&fit=crop"
      },
      {
        id: 6,
        name: "Etanercept",
        brand: "Pfizer",
        price: 25000,
        category: "Rheumatology",
        description: "Biologic therapy for rheumatoid arthritis, psoriatic arthritis, and ankylosing spondylitis. Helps reduce pain and inflammation.",
        composition: "Etanercept 50mg",
        prescriptionRequired: true,
        isPremium: true,
        image: "https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=400&h=400&fit=crop"
      },
      {
        id: 7,
        name: "Bevacizumab",
        brand: "Genentech",
        price: 50000,
        category: "Oncology",
        description: "Anti-angiogenic therapy used in treating various cancers including colorectal, lung, and kidney cancer. Prevents tumor blood vessel growth.",
        composition: "Bevacizumab 400mg",
        prescriptionRequired: true,
        isPremium: true,
        image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=400&fit=crop"
      },
      {
        id: 8,
        name: "Pembrolizumab",
        brand: "Merck",
        price: 55000,
        category: "Oncology",
        description: "Immunotherapy checkpoint inhibitor for treating melanoma, lung cancer, and other advanced cancers. Enhances immune system response.",
        composition: "Pembrolizumab 100mg",
        prescriptionRequired: true,
        isPremium: true,
        image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop"
      },
      {
        id: 9,
        name: "Insulin Glargine",
        brand: "Sanofi",
        price: 1500,
        category: "Endocrinology",
        description: "Long-acting insulin for diabetes management. Provides steady blood sugar control throughout the day.",
        composition: "Insulin Glargine 100 IU/ml",
        prescriptionRequired: true,
        isPremium: false,
        image: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=400&h=400&fit=crop"
      },
      {
        id: 10,
        name: "Tocilizumab",
        brand: "Roche",
        price: 38000,
        category: "Rheumatology",
        description: "Monoclonal antibody for treating rheumatoid arthritis and cytokine release syndrome. Blocks interleukin-6 receptors.",
        composition: "Tocilizumab 80mg",
        prescriptionRequired: true,
        isPremium: true,
        image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&h=400&fit=crop"
      }
    ]
    
    saveMedicines(sampleMedicines)
  }
}

