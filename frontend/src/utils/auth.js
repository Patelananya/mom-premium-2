// Authentication utility functions

const STORAGE_KEYS = {
  USER: 'mom_premium_user',
  USERS: 'mom_premium_users'
}

// Users storage
export const getUsers = () => {
  const users = localStorage.getItem(STORAGE_KEYS.USERS)
  return users ? JSON.parse(users) : []
}

export const saveUsers = (users) => {
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users))
}

export const addUser = (userData) => {
  const users = getUsers()
  const existingUser = users.find(u => u.email === userData.email)
  
  if (existingUser) {
    throw new Error('User with this email already exists')
  }
  
  const newUser = {
    ...userData,
    id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
    createdAt: new Date().toISOString()
  }
  
  users.push(newUser)
  saveUsers(users)
  return newUser
}

export const validateUser = (email, password) => {
  const users = getUsers()
  const user = users.find(u => u.email === email && u.password === password)
  return user || null
}

// Current user storage
export const getUser = () => {
  const user = localStorage.getItem(STORAGE_KEYS.USER)
  return user ? JSON.parse(user) : null
}

export const saveUser = (user) => {
  localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user))
}

export const removeUser = () => {
  localStorage.removeItem(STORAGE_KEYS.USER)
  localStorage.removeItem('mom_premium_token')
}

// Token storage
export const getToken = () => {
  return localStorage.getItem('mom_premium_token')
}

export const saveToken = (token) => {
  localStorage.setItem('mom_premium_token', token)
}

// Initialize sample users
export const initializeSampleUsers = () => {
  const existingUsers = getUsers()
  
  if (existingUsers.length === 0) {
    const sampleUsers = [
      {
        id: 1,
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
        phone: '1234567890',
        address: '123 Main St, City, State',
        createdAt: new Date().toISOString()
      },
      {
        id: 2,
        name: 'Jane Smith',
        email: 'jane@example.com',
        password: 'password123',
        phone: '0987654321',
        address: '456 Oak Ave, City, State',
        createdAt: new Date().toISOString()
      }
    ]
    
    saveUsers(sampleUsers)
  }
}
