import React, { createContext, useContext, useState, useEffect } from 'react'
import { useSupabase } from './SupabaseContext'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const supabase = useSupabase()

  useEffect(() => {
    // Simulate authentication check
    const checkAuth = async () => {
      try {
        // In a real app, this would check with Supabase
        const savedUser = localStorage.getItem('reddit-pulse-user')
        if (savedUser) {
          setUser(JSON.parse(savedUser))
        }
      } catch (error) {
        console.error('Auth check failed:', error)
      } finally {
        setLoading(false)
      }
    }

    checkAuth()
  }, [])

  const signIn = async (email, password) => {
    // Simulate sign in
    const mockUser = {
      id: '1',
      email,
      subscriptionTier: 'free',
      createdAt: new Date().toISOString(),
    }
    setUser(mockUser)
    localStorage.setItem('reddit-pulse-user', JSON.stringify(mockUser))
    return { user: mockUser, error: null }
  }

  const signUp = async (email, password) => {
    // Simulate sign up
    const mockUser = {
      id: Math.random().toString(36),
      email,
      subscriptionTier: 'free',
      createdAt: new Date().toISOString(),
    }
    setUser(mockUser)
    localStorage.setItem('reddit-pulse-user', JSON.stringify(mockUser))
    return { user: mockUser, error: null }
  }

  const signOut = async () => {
    setUser(null)
    localStorage.removeItem('reddit-pulse-user')
  }

  const value = {
    user,
    loading,
    signIn,
    signUp,
    signOut,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}