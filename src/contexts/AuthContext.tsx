import React, { createContext, useContext, useEffect, useState } from 'react'
import * as auth from '../services/auth'

type User = { userId?: string; email?: string } | null

type AuthContextType = {
  token: string | null
  user: User
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string, name: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setTokenState] = useState<string | null>(auth.getToken())
  const [user, setUser] = useState<User>(() => auth.decodeToken(auth.getToken()))

  useEffect(() => {
    const t = auth.getToken()
    setTokenState(t)
    setUser(auth.decodeToken(t))
  }, [])

  const login = async (email: string, password: string) => {
    const token = await auth.login({ email, password })
    auth.setToken(token)
    setTokenState(token)
    setUser(auth.decodeToken(token))
  }

  const register = async (email: string, password: string, name: string) => {
    await auth.register({ email, password, name })
  }

  const logout = () => {
    auth.clearToken()
    setTokenState(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ token, user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

export default AuthContext
