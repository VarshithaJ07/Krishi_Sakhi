import { NextRequest, NextResponse } from "next/server"

// In-memory OTP storage (for demo purposes)
// In production, use a database with TTL (time-to-live)
const otpStore: Record<string, { otp: string; expiresAt: number }> = {}

/**
 * Generate a unique 6-digit OTP based on phone number
 * Same phone number always generates same OTP (for demo)
 */
function generateOTPForPhone(phone: string): string {
  let hash = 0
  for (let i = 0; i < phone.length; i++) {
    const char = phone.charCodeAt(i)
    hash = (hash << 5) - hash + char
    hash = hash & hash // Convert to 32-bit integer
  }
  const otp = Math.abs(hash % 900000) + 100000 // Ensure 6-digit number
  return otp.toString()
}

/**
 * Simulate sending OTP via SMS
 * In production, integrate with Twilio, AWS SNS, or similar service
 */
async function sendOTPViaSMS(phoneNumber: string, otp: string): Promise<boolean> {
  try {
    // In production, use actual SMS service:
    // const twilio = require('twilio')(accountSid, authToken)
    // await twilio.messages.create({
    //   body: `Your Krishi Sakhi verification code is: ${otp}. Do not share this code.`,
    //   from: process.env.TWILIO_PHONE_NUMBER,
    //   to: `+91${phoneNumber}`,
    // })

    // For demo, just log it
    console.log(`📱 [SMS] OTP sent to +91${phoneNumber}: ${otp}`)
    console.log(`⏰ [DEMO] OTP valid for 5 minutes`)

    // Store OTP with 5-minute expiry
    const expiresAt = Date.now() + 5 * 60 * 1000 // 5 minutes
    otpStore[phoneNumber] = { otp, expiresAt }

    return true
  } catch (error) {
    console.error("Failed to send OTP:", error)
    return false
  }
}

/**
 * POST /api/send-otp
 * Send OTP to phone number
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { phoneNumber } = body

    if (!phoneNumber || phoneNumber.length !== 10) {
      return NextResponse.json(
        { error: "Invalid phone number. Must be 10 digits." },
        { status: 400 }
      )
    }

    // Generate unique OTP for this phone number
    const otp = generateOTPForPhone(phoneNumber)

    // Send OTP via SMS (simulated for now)
    const sent = await sendOTPViaSMS(phoneNumber, otp)

    if (!sent) {
      return NextResponse.json(
        { error: "Failed to send OTP. Please try again." },
        { status: 500 }
      )
    }

    return NextResponse.json(
      {
        success: true,
        message: `OTP sent to +91${phoneNumber}`,
        // In production, don't return OTP in response
        // For demo only:
        otp: otp,
      },
      { status: 200 }
    )
  } catch (error) {
    console.error("OTP API error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

/**
 * POST /api/send-otp?action=verify
 * Verify OTP entered by user
 */
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const action = searchParams.get("action")

  if (action === "verify") {
    const phoneNumber = searchParams.get("phoneNumber")
    const userOtp = searchParams.get("otp")

    if (!phoneNumber || !userOtp) {
      return NextResponse.json(
        { error: "Missing phone number or OTP" },
        { status: 400 }
      )
    }

    // Check if OTP exists and is valid
    const storedData = otpStore[phoneNumber]

    if (!storedData) {
      return NextResponse.json(
        { valid: false, message: "OTP not found. Please request a new OTP." },
        { status: 400 }
      )
    }

    if (Date.now() > storedData.expiresAt) {
      delete otpStore[phoneNumber]
      return NextResponse.json(
        { valid: false, message: "OTP expired. Please request a new OTP." },
        { status: 400 }
      )
    }

    if (userOtp === storedData.otp) {
      // OTP is valid, delete it from store
      delete otpStore[phoneNumber]
      return NextResponse.json(
        { valid: true, message: "OTP verified successfully" },
        { status: 200 }
      )
    } else {
      return NextResponse.json(
        { valid: false, message: "Invalid OTP. Please try again." },
        { status: 400 }
      )
    }
  }

  return NextResponse.json(
    { error: "Unknown action" },
    { status: 400 }
  )
}
