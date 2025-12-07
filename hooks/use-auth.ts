"use client"

import { useState, useEffect } from "react"

export interface User {
  id: string
  name: string
  phone: string
  email?: string
  location: string
  district: string
  crops: string[]
  farmSize: string
  farmSizeUnit: "acres" | "hectares" | "cents"
  bio?: string
  avatar?: string
  joinDate: string
  experience?: "beginner" | "intermediate" | "expert"
  preferredLanguage: "english" | "hindi" | "kannada" | "local"
  notifications: {
    email: boolean
    sms: boolean
    push: boolean
  }
  socialProfiles?: {
    facebook?: string
    whatsapp?: string
  }
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Mock authentication check
    const authToken = localStorage.getItem("krishi-auth-token")
    const userData = localStorage.getItem("krishi-user-data")

    if (authToken && userData) {
      setUser(JSON.parse(userData))
    }
    setIsLoading(false)
  }, [])

  const login = (userData: User) => {
    localStorage.setItem("krishi-auth-token", "mock-token-123")
    localStorage.setItem("krishi-user-data", JSON.stringify(userData))
    setUser(userData)
  }

  const logout = () => {
    localStorage.removeItem("krishi-auth-token")
    localStorage.removeItem("krishi-user-data")
    setUser(null)
  }

  const updateProfile = (updatedData: Partial<User>) => {
    if (!user) return false

    const updatedUser = { ...user, ...updatedData }
    localStorage.setItem("krishi-user-data", JSON.stringify(updatedUser))
    setUser(updatedUser)
    return true
  }

  const updateNotificationSettings = (settings: Partial<User["notifications"]>) => {
    if (!user) return false

    const updatedUser = {
      ...user,
      notifications: { ...user.notifications, ...settings },
    }
    localStorage.setItem("krishi-user-data", JSON.stringify(updatedUser))
    setUser(updatedUser)
    return true
  }

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    logout,
    updateProfile,
    updateNotificationSettings,
  }
}
