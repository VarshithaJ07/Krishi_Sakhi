"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { CheckCircle, Loader2 } from "lucide-react"
import { useRouter } from "next/navigation"
import { translations } from "@/lib/translations"

export default function AuthPage() {
  const router = useRouter()
  const [step, setStep] = useState<"welcome" | "phone" | "otp" | "profile">("welcome")
  const [phoneNumber, setPhoneNumber] = useState("")
  const [otp, setOtp] = useState("")
  const [language, setLanguage] = useState<"english" | "kannada">("english")
  const [isLoading, setIsLoading] = useState(false)
  const [resendTimer, setResendTimer] = useState(0)
  const [otpError, setOtpError] = useState("")
  const [generatedOtp, setGeneratedOtp] = useState("123456")

  const [fullName, setFullName] = useState("")  
  const [location, setLocation] = useState("")
  const [farmSize, setFarmSize] = useState("")
  const [selectedCrops, setSelectedCrops] = useState<string[]>([])

  // Get translations based on selected language
  const t = translations[language]

  // Generate unique OTP based on phone number
  const generateOTPForPhone = (phone: string) => {
    // Generate a unique 6-digit OTP based on phone number
    // Using a simple hash function for demo purposes
    let hash = 0
    for (let i = 0; i < phone.length; i++) {
      const char = phone.charCodeAt(i)
      hash = (hash << 5) - hash + char
      hash = hash & hash // Convert to 32-bit integer
    }
    const otp = Math.abs(hash % 900000) + 100000 // Ensure 6-digit number
    return otp.toString()
  }

  // Resend OTP timer
  useEffect(() => {
    if (resendTimer <= 0) return
    
    const interval = setInterval(() => {
      setResendTimer((prev) => prev - 1)
    }, 1000)
    
    return () => clearInterval(interval)
  }, [resendTimer])

  const handleSendOTP = async () => {
    if (phoneNumber.length === 10) {
      setIsLoading(true)
      setOtp("")
      setOtpError("")
      
      try {
        // Call API to send OTP
        const response = await fetch("/api/send-otp", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ phoneNumber }),
        })

        const data = await response.json()

        if (response.ok) {
          setGeneratedOtp(data.otp)
          setTimeout(() => {
            setStep("otp")
            setResendTimer(30)
            setIsLoading(false)
          }, 1500)
        } else {
          setOtpError(data.error || "Failed to send OTP")
          setIsLoading(false)
        }
      } catch (error) {
        console.error("Error sending OTP:", error)
        setOtpError("Network error. Please try again.")
        setIsLoading(false)
      }
    }
  }

  const handleVerifyOTP = () => {
    if (otp === generatedOtp) {
      setOtpError("")
      setStep("profile")
    } else {
      setOtpError("Invalid OTP. Please try again.")
    }
  }

  const handleResendOTP = async () => {
    if (resendTimer === 0) {
      setOtp("")
      setOtpError("")
      
      try {
        // Call API to resend OTP
        const response = await fetch("/api/send-otp", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ phoneNumber }),
        })

        const data = await response.json()

        if (response.ok) {
          setGeneratedOtp(data.otp)
          setResendTimer(30)
          console.log(`[INFO] OTP resent to +91${phoneNumber}: ${data.otp}`)
        } else {
          setOtpError(data.error || "Failed to resend OTP")
        }
      } catch (error) {
        console.error("Error resending OTP:", error)
        setOtpError("Network error. Please try again.")
      }
    }
  }

  const handleCompleteProfile = async () => {
    setIsLoading(true)
    console.log("[v0] Starting profile completion...")

    const userData = {
      id: `user-${Date.now()}`,
      name: fullName,
      phone: phoneNumber,
      email: "",
      location: location,
      district: "",
      crops: selectedCrops,
      farmSize: farmSize,
      farmSizeUnit: "acres" as const,
      bio: "",
      joinDate: new Date().toISOString(),
      experience: undefined,
      preferredLanguage: language,
      notifications: {
        email: true,
        sms: true,
        push: true,
      },
    }

    localStorage.setItem("krishi-auth-token", "authenticated")
    localStorage.setItem("krishi-user-data", JSON.stringify(userData))

    await new Promise((resolve) => setTimeout(resolve, 1500))

    console.log("[v0] Profile completed, navigating to profile confirmation...")
    router.push("/profile?new=true")
  }

  const handleSkipProfile = async () => {
    setIsLoading(true)
    console.log("[v0] Skipping profile setup...")

    const userData = {
      id: `user-${Date.now()}`,
      name: fullName || "Farmer",
      phone: phoneNumber,
      email: "",
      location: location || "Unknown",
      district: "",
      crops: selectedCrops,
      farmSize: farmSize || "0",
      farmSizeUnit: "acres" as const,
      bio: "",
      joinDate: new Date().toISOString(),
      experience: undefined,
      preferredLanguage: language,
      notifications: {
        email: true,
        sms: true,
        push: true,
      },
    }

    localStorage.setItem("krishi-auth-token", "authenticated")
    localStorage.setItem("krishi-user-data", JSON.stringify(userData))

    await new Promise((resolve) => setTimeout(resolve, 800))

    console.log("[v0] Navigating to dashboard...")
    router.push("/")
  }

  const toggleCrop = (crop: string) => {
    setSelectedCrops((prev) => (prev.includes(crop) ? prev.filter((c) => c !== crop) : [...prev, crop]))
  }

  if (step === "welcome") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 dark:from-green-950 dark:via-gray-900 dark:to-blue-950 flex items-center justify-center p-4 relative">
        <div className="absolute top-4 right-4">
          <ThemeToggle />
        </div>

        <div className="w-full max-w-md space-y-6">
          <div className="text-center space-y-4">
            <div className="relative w-24 h-24 bg-green-600 rounded-full flex items-center justify-center mx-auto shadow-2xl transform hover:scale-105 transition-all duration-300">
              <span className="text-white text-4xl font-bold">K</span>
            </div>
            <div className="space-y-2">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-blue-600 dark:from-green-400 dark:to-blue-400 bg-clip-text text-transparent text-balance">
                {t.welcome.title}
              </h1>
              <p className="text-lg text-muted-foreground text-balance">{t.welcome.subtitle}</p>
              <p className="text-sm text-muted-foreground text-pretty">{t.welcome.subtitle_local}</p>
            </div>
          </div>

          <div className="flex justify-center gap-2">
            <Badge className="bg-green-100 text-green-800 border-green-200 dark:bg-green-900 dark:text-green-200 dark:border-green-700">
              {t.welcome.badge1}
            </Badge>
            <Badge className="bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900 dark:text-blue-200 dark:border-blue-700">
              {t.welcome.badge2}
            </Badge>
          </div>

          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-green-100 dark:border-green-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-center text-lg">{t.welcome.selectLanguage}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button
                variant={language === "english" ? "default" : "outline"}
                className="w-full justify-start"
                onClick={() => setLanguage("english")}
              >
                English
              </Button>
              <Button
                variant={language === "kannada" ? "default" : "outline"}
                className="w-full justify-start"
                onClick={() => setLanguage("kannada")}
              >
                ಕನ್ನಡ
              </Button>
            </CardContent>
          </Card>

          <Button
            className="w-full h-12 bg-green-600 hover:bg-green-700 text-white font-medium shadow-lg transform hover:scale-105 transition-all duration-300"
            onClick={() => setStep("phone")}
            style={{ backgroundColor: "#16a34a" }}
          >
            {language === "english" ? `${t.welcome.getStarted}` : `${t.welcome.getStarted}`}
          </Button>

          <div className="grid grid-cols-2 gap-3 text-center text-sm">
            <div className="space-y-1 p-3 rounded-lg bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
              <div className="text-2xl">🤖</div>
              <div className="font-medium">{t.welcome.features.aiGuidance}</div>
            </div>
            <div className="space-y-1 p-3 rounded-lg bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
              <div className="text-2xl">📸</div>
              <div className="font-medium">{t.welcome.features.plantScanner}</div>
            </div>
            <div className="space-y-1 p-3 rounded-lg bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
              <div className="text-2xl">🌤️</div>
              <div className="font-medium">{t.welcome.features.weatherAlerts}</div>
            </div>
            <div className="space-y-1 p-3 rounded-lg bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
              <div className="text-2xl">💰</div>
              <div className="font-medium">{t.welcome.features.marketPrices}</div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (step === "phone") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 dark:from-green-950 dark:via-gray-900 dark:to-blue-950 flex items-center justify-center p-4 relative">
        <div className="absolute top-4 right-4">
          <ThemeToggle />
        </div>

        <div className="w-full max-w-md space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold text-primary">{t.phone.title}</h2>
            <p className="text-muted-foreground">{t.phone.subtitle}</p>
          </div>

          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-green-100 dark:border-green-800">
            <CardContent className="p-6 space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">{t.phone.label}</label>
                <div className="flex gap-2">
                  <div className="flex items-center gap-2 px-3 py-2 border rounded-md bg-muted">
                    <span className="text-lg">🇮🇳</span>
                    <span className="text-sm">+91</span>
                  </div>
                  <Input
                    type="tel"
                    placeholder={t.phone.placeholder}
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    maxLength={10}
                    className="flex-1"
                  />
                </div>
              </div>

              <Button
                className="w-full bg-primary hover:bg-primary/90"
                onClick={handleSendOTP}
                disabled={phoneNumber.length !== 10 || isLoading}
              >
                {isLoading ? t.phone.sendingOtp : t.phone.sendOtp}
              </Button>
              {otpError && <p className="text-sm text-red-500 text-center">{otpError}</p>}
            </CardContent>
          </Card>

          <Button variant="ghost" onClick={() => setStep("welcome")} className="w-full">
            ← {t.phone.back}
          </Button>
        </div>
      </div>
    )
  }

  if (step === "otp") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 dark:from-green-950 dark:via-gray-900 dark:to-blue-950 flex items-center justify-center p-4 relative">
        <div className="absolute top-4 right-4">
          <ThemeToggle />
        </div>

        <div className="w-full max-w-md space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold text-primary">{t.otp.title}</h2>
            <p className="text-muted-foreground">{t.otp.subtitle} +91 {phoneNumber}</p>
          </div>

          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-green-100 dark:border-green-800">
            <CardContent className="p-6 space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">{t.otp.label}</label>
                <Input
                  type="text"
                  placeholder={t.otp.placeholder}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  maxLength={6}
                  className="text-center text-lg tracking-widest"
                />
                <p className="text-xs text-muted-foreground text-center">{t.otp.demo} +91 {phoneNumber} {t.otp.is} <span className="font-bold text-green-600">{generatedOtp}</span></p>
                {otpError && <p className="text-xs text-red-500 text-center">{otpError}</p>}
              </div>

              <Button
                className="w-full bg-primary hover:bg-primary/90"
                onClick={handleVerifyOTP}
                disabled={otp.length !== 6}
              >
                {t.otp.verify}
              </Button>

              <Button 
                variant="ghost" 
                className="w-full text-sm"
                onClick={handleResendOTP}
                disabled={resendTimer > 0}
              >
                {resendTimer > 0 ? `${t.otp.resend} (${resendTimer}s)` : t.otp.resend}
              </Button>
            </CardContent>
          </Card>

          <Button variant="ghost" onClick={() => setStep("phone")} className="w-full">
            ← {t.otp.changeNumber}
          </Button>
        </div>
      </div>
    )
  }

  if (step === "profile") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 dark:from-green-950 dark:via-gray-900 dark:to-blue-950 flex items-center justify-center p-4 relative">
        <div className="absolute top-4 right-4">
          <ThemeToggle />
        </div>

        <div className="w-full max-w-md space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold text-primary">{t.profile.title}</h2>
            <p className="text-muted-foreground">{t.profile.subtitle}</p>
          </div>

          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-green-100 dark:border-green-800">
            <CardContent className="p-6 space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">{t.profile.nameLabel}</label>
                <Input
                  placeholder={t.profile.namePlaceholder}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">{t.profile.locationLabel}</label>
                <Input placeholder={t.profile.locationPlaceholder} value={location} onChange={(e) => setLocation(e.target.value)} />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">{t.profile.cropsLabel}</label>
                <div className="grid grid-cols-2 gap-2">
                  {["Rice/ಅಕ್ಕಿ", "Coconut/ತೆಂಗು", "Pepper/ಮೆಣಸು", "Cardamom/ಏಲಕ್ಕಿ", "Rubber/ರಬ್ಬರ್", "Other/ಇತರೆ"].map((crop) => (
                    <Button
                      key={crop}
                      variant={selectedCrops.includes(crop) ? "default" : "outline"}
                      size="sm"
                      className={`justify-start transition-all duration-200 ${
                        selectedCrops.includes(crop)
                          ? "bg-green-600 hover:bg-green-700 text-white shadow-md transform scale-105"
                          : "hover:bg-green-50 dark:hover:bg-green-900"
                      }`}
                      onClick={() => toggleCrop(crop)}
                      disabled={isLoading}
                    >
                      {selectedCrops.includes(crop) && <CheckCircle className="w-3 h-3 mr-1" />}
                      {crop}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">{t.profile.farmSizeLabel}</label>
                <Input placeholder="e.g., 2.5 acres" value={farmSize} onChange={(e) => setFarmSize(e.target.value)} />
              </div>

              <Button
                className="w-full bg-green-600 hover:bg-green-700 text-white shadow-lg transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                onClick={handleCompleteProfile}
                disabled={isLoading}
                style={{ backgroundColor: isLoading ? "#9ca3af" : "#16a34a" }}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Setting up your profile...
                  </>
                ) : (
                  t.profile.continueBtn
                )}
              </Button>
            </CardContent>
          </Card>

          <div className="text-center">
            <Button
              variant="link"
              className="text-sm text-muted-foreground hover:text-primary transition-colors disabled:opacity-50"
              onClick={handleSkipProfile}
              disabled={isLoading}
            >
              {isLoading ? "Please wait..." : `${t.profile.skipBtn} →`}
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return null
}
