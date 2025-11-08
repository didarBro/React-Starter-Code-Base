import { useState, useEffect } from 'react'
import api from '../utils/api'
import { STORAGE_KEYS } from '../utils/constants'

export const useAuth = () => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN)
    if (token) {
      // Fetch user profile
      api
        .get('/auth/profile')
        .then((response) => {
          setUser(response.data)
        })
        .catch(() => {
          localStorage.removeItem(STORAGE_KEYS.TOKEN)
        })
        .finally(() => {
          setLoading(false)
        })
    } else {
      setLoading(false)
    }
  }, [])

  const login = async (credentials) => {
    const response = await api.post('/auth/login', credentials)
    const { token, ...userData } = response.data
    localStorage.setItem(STORAGE_KEYS.TOKEN, token)
    setUser(userData)
    return response.data
  }

  const logout = () => {
    localStorage.removeItem(STORAGE_KEYS.TOKEN)
    setUser(null)
  }

  return { user, loading, login, logout }
}

