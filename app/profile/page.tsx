"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AuthGuard } from "@/components/ui/auth-guard"
import Link from "next/link"
import {
  validateProfileData,
  calculateProfileCompleteness,
  getProfileCompletionTips,
  formatFarmSize,
  getExperienceLevelLabel,
} from "@/lib/profile-utils"
import { karnatakaDistricts } from "@/lib/karnataka-districts"

export default function ProfilePage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { user, updateProfile, logout } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isNewUser, setIsNewUser] = useState(false)
  const [signupData, setSignupData] = useState<any>(null)

  // Form state
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    location: user?.location || "",
    district: user?.district || "",
    bio: user?.bio || "",
    crops: user?.crops || [],
    farmSize: user?.farmSize || "",
    farmSizeUnit: user?.farmSizeUnit || ("acres" as const),
    experience: user?.experience || "",
    preferredLanguage: user?.preferredLanguage || "english",
  })

  // Check for new user signup
  useEffect(() => {
    const isNew = searchParams.get("new") === "true"
    setIsNewUser(isNew)
    
    if (isNew && user) {
      setSignupData(user)
    }
  }, [searchParams, user])

  const { percentage: completeness, missing } = calculateProfileCompleteness(user)
  const tips = getProfileCompletionTips(missing)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }))
    }
  }

  const handleCropToggle = (crop: string) => {
    setFormData((prev) => ({
      ...prev,
      crops: prev.crops.includes(crop) ? prev.crops.filter((c) => c !== crop) : [...prev.crops, crop],
    }))
  }

  const handleSaveProfile = async () => {
    const validation = validateProfileData({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      location: formData.location,
      district: formData.district,
      bio: formData.bio,
      crops: formData.crops,
      farmSize: formData.farmSize,
      farmSizeUnit: formData.farmSizeUnit,
      experience: (formData.experience as "beginner" | "intermediate" | "expert" | undefined) || undefined,
      preferredLanguage: formData.preferredLanguage as "english" | "hindi" | "kannada" | "local",
    })

    if (!validation.isValid) {
      setErrors(validation.errors)
      return
    }

    setIsSaving(true)
    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const success = updateProfile({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        location: formData.location,
        district: formData.district,
        bio: formData.bio,
        crops: formData.crops,
        farmSize: formData.farmSize,
        farmSizeUnit: formData.farmSizeUnit,
        experience: (formData.experience as "beginner" | "intermediate" | "expert" | undefined) || undefined,
        preferredLanguage: formData.preferredLanguage as "english" | "hindi" | "kannada" | "local",
      })

      if (success) {
        setIsEditing(false)
        setErrors({})
      }
    } finally {
      setIsSaving(false)
    }
  }

  const handleLogout = async () => {
    if (confirm("Are you sure you want to logout?")) {
      logout()
      router.push("/auth")
    }
  }

  const handleCancel = () => {
    setIsEditing(false)
    setFormData({
      name: user?.name || "",
      email: user?.email || "",
      phone: user?.phone || "",
      location: user?.location || "",
      district: user?.district || "",
      bio: user?.bio || "",
      crops: user?.crops || [],
      farmSize: user?.farmSize || "",
      farmSizeUnit: user?.farmSizeUnit || ("acres" as const),
      experience: user?.experience || "",
      preferredLanguage: user?.preferredLanguage || "english",
    })
    setErrors({})
  }

  const handleConfirmSignup = async () => {
    setIsSaving(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500))
      setIsNewUser(false)
      router.push("/")
    } finally {
      setIsSaving(false)
    }
  }

  const handleEditSignupData = () => {
    setIsEditing(true)
    setIsNewUser(false)
  }

  if (!user) {
    return null
  }

  // Show signup confirmation view for new users
  if (isNewUser && signupData) {
    return (
      <AuthGuard>
        <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
          {/* Header */}
          <header className="bg-white/80 backdrop-blur-sm border-b border-green-100 sticky top-0 z-50">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between h-16">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold">K</span>
                  </div>
                  <h1 className="text-xl font-bold text-primary">Welcome to Krishi Sakhi!</h1>
                </div>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="space-y-6">
              {/* Success Banner */}
              <div className="bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-lg p-6 shadow-lg">
                <div className="flex items-center gap-4">
                  <div className="text-4xl">🎉</div>
                  <div>
                    <h2 className="text-2xl font-bold">Registration Successful!</h2>
                    <p className="text-white/90">Here's a summary of your profile information</p>
                  </div>
                </div>
              </div>

              {/* Profile Summary Cards */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span>👤</span> Personal Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Full Name</p>
                      <p className="font-semibold text-lg">{signupData.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Phone Number</p>
                      <p className="font-semibold text-lg">{signupData.phone}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Location</p>
                      <p className="font-semibold text-lg">{signupData.location || "Not provided"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Preferred Language</p>
                      <p className="font-semibold text-lg capitalize">{signupData.preferredLanguage}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Farm Information Card */}
              {signupData.crops && signupData.crops.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <span>🌾</span> Farm Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <p className="text-sm text-gray-500 mb-2">Primary Crops</p>
                        <div className="flex flex-wrap gap-2">
                          {signupData.crops.map((crop: string) => (
                            <Badge key={crop} className="bg-green-100 text-green-800">
                              {crop}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Farm Size</p>
                        <p className="font-semibold text-lg">
                          {signupData.farmSize || "Not provided"} {signupData.farmSizeUnit}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Action Buttons */}
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-6">
                  <p className="text-gray-700 mb-4">
                    Your profile has been created successfully. You can edit your information anytime.
                  </p>
                  <div className="flex gap-3">
                    <Button
                      onClick={handleConfirmSignup}
                      disabled={isSaving}
                      className="flex-1 bg-green-600 hover:bg-green-700"
                    >
                      {isSaving ? "Setting up..." : "✅ Go to Dashboard"}
                    </Button>
                    <Button
                      onClick={handleEditSignupData}
                      disabled={isSaving}
                      variant="outline"
                      className="flex-1"
                    >
                      ✏️ Edit Information
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </main>

          {/* Bottom padding */}
          <div className="h-20" />
        </div>
      </AuthGuard>
    )
  }

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
        {/* Header */}
        <header className="bg-white/80 backdrop-blur-sm border-b border-green-100 sticky top-0 z-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">K</span>
                </div>
                <h1 className="text-xl font-bold text-primary">Profile</h1>
              </div>
              <div className="flex items-center gap-2">
                <Link href="/">
                  <Button variant="ghost" size="sm">
                    ← Back to Home
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="space-y-6">
            {/* Profile Header Card */}
            <Card className="bg-gradient-to-r from-green-500 to-blue-500 text-white border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-6">
                    <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center border-2 border-white/40">
                      <span className="text-4xl">👨‍🌾</span>
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold">{user.name}</h2>
                      <p className="text-white/80">
                        {user.location} • {user.district}
                      </p>
                      <p className="text-sm text-white/60">Joined {new Date(user.joinDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                  {!isEditing && (
                    <Button
                      onClick={() => setIsEditing(true)}
                      className="bg-white text-green-600 hover:bg-white/90"
                    >
                      ✏️ Edit Profile
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Profile Completeness */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Profile Completeness</span>
                  <span className="text-2xl font-bold text-green-600">{completeness}%</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div
                    className="bg-gradient-to-r from-green-500 to-blue-500 h-2.5 rounded-full transition-all duration-300"
                    style={{ width: `${completeness}%` }}
                  ></div>
                </div>
                {missing.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-gray-700">Missing fields:</p>
                    <ul className="space-y-1">
                      {tips.map((tip, index) => (
                        <li key={index} className="text-sm text-gray-600 flex items-center gap-2">
                          <span>•</span> {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </CardContent>
            </Card>

            {isEditing ? (
              // Edit Form
              <Card>
                <CardHeader>
                  <CardTitle>Edit Profile Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Name and Phone */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Full Name *</label>
                      <Input
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Enter your full name"
                        className={errors.name ? "border-red-500" : ""}
                      />
                      {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Phone Number *</label>
                      <Input
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="10-digit phone number"
                        className={errors.phone ? "border-red-500" : ""}
                      />
                      {errors.phone && <p className="text-sm text-red-500">{errors.phone}</p>}
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Email (Optional)</label>
                    <Input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="your.email@example.com"
                      className={errors.email ? "border-red-500" : ""}
                    />
                    {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
                  </div>

                  {/* Location and District */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Location *</label>
                      <Input
                        name="location"
                        value={formData.location}
                        onChange={handleInputChange}
                        placeholder="Village, Taluk"
                        className={errors.location ? "border-red-500" : ""}
                      />
                      {errors.location && <p className="text-sm text-red-500">{errors.location}</p>}
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">District *</label>
                      <select
                        name="district"
                        value={formData.district}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
                      >
                        <option value="">Select a district</option>
                        {karnatakaDistricts.map((district) => (
                          <option key={district.name} value={district.name}>
                            {district.name} ({district.region})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Bio */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Bio (Optional)</label>
                    <Textarea
                      name="bio"
                      value={formData.bio}
                      onChange={handleInputChange}
                      placeholder="Tell us about yourself and your farming journey..."
                      rows={3}
                    />
                  </div>

                  {/* Primary Crops */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Primary Crops *</label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                      {["Rice", "Coconut", "Pepper", "Cardamom", "Rubber", "Coffee", "Tea", "Sugarcane", "Wheat"].map(
                        (crop) => (
                          <Button
                            key={crop}
                            variant={formData.crops.includes(crop) ? "default" : "outline"}
                            size="sm"
                            onClick={() => handleCropToggle(crop)}
                            className={
                              formData.crops.includes(crop) ? "bg-green-600 hover:bg-green-700" : ""
                            }
                          >
                            {crop}
                          </Button>
                        )
                      )}
                    </div>
                  </div>

                  {/* Farm Size */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Farm Size *</label>
                      <Input
                        name="farmSize"
                        value={formData.farmSize}
                        onChange={handleInputChange}
                        placeholder="e.g., 2.5"
                        type="number"
                        step="0.1"
                        className={errors.farmSize ? "border-red-500" : ""}
                      />
                      {errors.farmSize && <p className="text-sm text-red-500">{errors.farmSize}</p>}
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Unit</label>
                      <select
                        name="farmSizeUnit"
                        value={formData.farmSizeUnit}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
                      >
                        <option value="acres">Acres</option>
                        <option value="hectares">Hectares</option>
                        <option value="cents">Cents</option>
                      </select>
                    </div>
                  </div>

                  {/* Experience Level */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Experience Level (Optional)</label>
                      <select
                        name="experience"
                        value={formData.experience}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
                      >
                        <option value="">Not specified</option>
                        <option value="beginner">Beginner (0-3 years)</option>
                        <option value="intermediate">Intermediate (3-10 years)</option>
                        <option value="expert">Expert (10+ years)</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Preferred Language</label>
                      <select
                        name="preferredLanguage"
                        value={formData.preferredLanguage}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
                      >
                        <option value="english">English</option>
                        <option value="hindi">Hindi</option>
                        <option value="local">Local Language</option>
                      </select>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4">
                    <Button
                      onClick={handleSaveProfile}
                      disabled={isSaving}
                      className="flex-1 bg-green-600 hover:bg-green-700"
                    >
                      {isSaving ? "Saving..." : "💾 Save Changes"}
                    </Button>
                    <Button onClick={handleCancel} variant="outline" disabled={isSaving} className="flex-1">
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              // View Mode
              <>
                {/* Basic Information */}
                <Card>
                  <CardHeader>
                    <CardTitle>Basic Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Full Name</p>
                        <p className="font-medium text-lg">{user.name}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Phone Number</p>
                        <p className="font-medium text-lg">{user.phone}</p>
                      </div>
                      {user.email && (
                        <div>
                          <p className="text-sm text-gray-500 mb-1">Email</p>
                          <p className="font-medium text-lg">{user.email}</p>
                        </div>
                      )}
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Location</p>
                        <p className="font-medium text-lg">{user.location}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 mb-1">District</p>
                        <p className="font-medium text-lg">{user.district}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Preferred Language</p>
                        <p className="font-medium text-lg capitalize">{user.preferredLanguage}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Farm Information */}
                <Card>
                  <CardHeader>
                    <CardTitle>Farm Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Farm Size</p>
                        <p className="font-medium text-lg">
                          {formatFarmSize(user.farmSize, user.farmSizeUnit)}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Experience Level</p>
                        <p className="font-medium text-lg">{getExperienceLevelLabel(user.experience)}</p>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500 mb-2">Primary Crops</p>
                      <div className="flex flex-wrap gap-2">
                        {user.crops.map((crop) => (
                          <Badge key={crop} className="bg-green-100 text-green-800">
                            {crop}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {user.bio && (
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Bio</p>
                        <p className="text-gray-700">{user.bio}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Account Actions */}
                <Card className="border-red-200 bg-red-50">
                  <CardHeader>
                    <CardTitle className="text-red-900">Account Actions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-3">
                      <Button onClick={handleLogout} variant="destructive">
                        🚪 Logout
                      </Button>
                      <Button variant="outline">
                        🔐 Change Password
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </>
            )}
          </div>
        </main>

        {/* Bottom padding to account for fixed navigation */}
        <div className="h-20" />
      </div>
    </AuthGuard>
  )
}
