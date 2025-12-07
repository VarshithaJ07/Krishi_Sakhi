// Profile management utilities
import type { User } from "@/hooks/use-auth"

export interface ProfileUpdatePayload {
  name?: string
  email?: string
  phone?: string
  location?: string
  district?: string
  bio?: string
  crops?: string[]
  farmSize?: string
  farmSizeUnit?: "acres" | "hectares" | "cents"
  experience?: "beginner" | "intermediate" | "expert"
  preferredLanguage?: "english" | "hindi" | "kannada" | "local"
}

export interface ValidationResult {
  isValid: boolean
  errors: Record<string, string>
}

export function validateProfileData(data: ProfileUpdatePayload): ValidationResult {
  const errors: Record<string, string> = {}

  if (data.name !== undefined && data.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters"
  }

  if (data.email !== undefined && data.email && !isValidEmail(data.email)) {
    errors.email = "Please enter a valid email address"
  }

  if (data.phone !== undefined && !isValidPhone(data.phone)) {
    errors.phone = "Please enter a valid phone number (10 digits)"
  }

  if (data.location !== undefined && data.location.trim().length < 3) {
    errors.location = "Location must be at least 3 characters"
  }

  if (data.farmSize !== undefined && data.farmSize) {
    const size = parseFloat(data.farmSize)
    if (isNaN(size) || size <= 0) {
      errors.farmSize = "Please enter a valid farm size"
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}

export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function isValidPhone(phone: string): boolean {
  const phoneRegex = /^[0-9]{10}$/
  return phoneRegex.test(phone.replace(/\D/g, ""))
}

export function formatFarmSize(size: string, unit: "acres" | "hectares" | "cents"): string {
  return `${size} ${unit}`
}

export function convertFarmSize(
  size: number,
  fromUnit: "acres" | "hectares" | "cents",
  toUnit: "acres" | "hectares" | "cents"
): number {
  // Conversion factors to hectares as base
  const toHectares: Record<string, number> = {
    acres: 0.404686,
    hectares: 1,
    cents: 0.004047,
  }

  const hectares = size * toHectares[fromUnit]
  return hectares / toHectares[toUnit]
}

export function getExperienceLevelLabel(level?: string): string {
  switch (level) {
    case "beginner":
      return "Beginner (0-3 years)"
    case "intermediate":
      return "Intermediate (3-10 years)"
    case "expert":
      return "Expert (10+ years)"
    default:
      return "Not specified"
  }
}

export function calculateProfileCompleteness(user: User | null): {
  percentage: number
  missing: string[]
} {
  if (!user) return { percentage: 0, missing: [] }

  const requiredFields = ["name", "phone", "location", "district", "crops", "farmSize"]
  const optionalFields = ["email", "bio", "experience"]

  let completedFields = 0
  const missing: string[] = []

  for (const field of requiredFields) {
    const value = user[field as keyof User]
    if (
      value === undefined ||
      value === null ||
      value === "" ||
      (Array.isArray(value) && value.length === 0)
    ) {
      missing.push(field)
    } else {
      completedFields++
    }
  }

  // Optional fields
  for (const field of optionalFields) {
    const value = user[field as keyof User]
    if (value !== undefined && value !== null && value !== "") {
      completedFields++
    }
  }

  const totalFields = requiredFields.length + optionalFields.length
  const percentage = Math.round((completedFields / totalFields) * 100)

  return { percentage, missing }
}

export function getProfileCompletionTips(missing: string[]): string[] {
  const tips: Record<string, string> = {
    email: "Add your email to receive important updates about your crops and farm",
    bio: "Write a short bio to connect better with the farming community",
    experience: "Tell us about your farming experience so we can provide better guidance",
  }

  return missing.map((field) => tips[field] || `Complete your ${field}`)
}
