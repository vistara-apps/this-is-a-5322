import React, { createContext, useContext } from 'react'
import { createClient } from '@supabase/supabase-js'

// For demo purposes, using dummy values - in production these would be environment variables
const supabaseUrl = 'https://demo.supabase.co'
const supabaseAnonKey = 'demo-key'

const supabase = createClient(supabaseUrl, supabaseAnonKey)

const SupabaseContext = createContext()

export function SupabaseProvider({ children }) {
  return (
    <SupabaseContext.Provider value={supabase}>
      {children}
    </SupabaseContext.Provider>
  )
}

export function useSupabase() {
  const context = useContext(SupabaseContext)
  if (!context) {
    throw new Error('useSupabase must be used within a SupabaseProvider')
  }
  return context
}

export { supabase }