import { createContext, useContext, useState, useEffect } from 'react'
import api from '../utils/api'
import { STORAGE_KEYS } from '../utils/constants'

const AuthContext = createContext()

export const useAuthContext = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuthContext must be used within AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN)
    if (token) {
      fetchUser()
    } else {
      setLoading(false)
    }
  }, [])

  const fetchUser = async () => {
    try {
      const response = await api.get('/auth/profile')
      setUser(response.data)
    } catch (error) {
      localStorage.removeItem(STORAGE_KEYS.TOKEN)
    } finally {
      setLoading(false)
    }
  }

  const login = async (credentials) => {
    const response = await api.post('/auth/login', credentials)
    const { token, ...userData } = response.data
    localStorage.setItem(STORAGE_KEYS.TOKEN, token)
    setUser(userData)
    return response.data
  }

  const register = async (userData) => {
    const response = await api.post('/auth/register', userData)
    const { token, ...userInfo } = response.data
    localStorage.setItem(STORAGE_KEYS.TOKEN, token)
    setUser(userInfo)
    return response.data
  }

  const logout = () => {
    localStorage.removeItem(STORAGE_KEYS.TOKEN)
    setUser(null)
  }

  const value = {
    user,
    loading,
    login,
    register,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

