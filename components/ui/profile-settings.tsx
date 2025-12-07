"use client"

import { useState } from "react"
import { useAuth } from "@/hooks/use-auth"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function NotificationSettings() {
  const { user, updateNotificationSettings } = useAuth()
  const [isSaving, setIsSaving] = useState(false)
  const [settings, setSettings] = useState({
    email: user?.notifications.email || false,
    sms: user?.notifications.sms || false,
    push: user?.notifications.push || false,
  })

  const handleToggle = (key: "email" | "sms" | "push") => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
  }

  const handleSaveSettings = async () => {
    setIsSaving(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 500))
      updateNotificationSettings(settings)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Notification Preferences</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-gray-600">Choose how you want to receive important updates about your farm</p>

        <div className="space-y-3">
          {/* Email Notifications */}
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium">📧 Email Notifications</p>
              <p className="text-sm text-gray-600">Receive updates via email</p>
            </div>
            <input
              type="checkbox"
              checked={settings.email}
              onChange={() => handleToggle("email")}
              className="w-5 h-5 rounded border-gray-300"
            />
          </div>

          {/* SMS Notifications */}
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium">📱 SMS Notifications</p>
              <p className="text-sm text-gray-600">Receive alerts via SMS</p>
            </div>
            <input
              type="checkbox"
              checked={settings.sms}
              onChange={() => handleToggle("sms")}
              className="w-5 h-5 rounded border-gray-300"
            />
          </div>

          {/* Push Notifications */}
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium">🔔 Push Notifications</p>
              <p className="text-sm text-gray-600">Receive in-app notifications</p>
            </div>
            <input
              type="checkbox"
              checked={settings.push}
              onChange={() => handleToggle("push")}
              className="w-5 h-5 rounded border-gray-300"
            />
          </div>
        </div>

        <Button
          onClick={handleSaveSettings}
          disabled={isSaving}
          className="w-full bg-green-600 hover:bg-green-700"
        >
          {isSaving ? "Saving..." : "💾 Save Preferences"}
        </Button>
      </CardContent>
    </Card>
  )
}

export function PrivacySettings() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Privacy & Security</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium">🔒 Profile Visibility</p>
              <p className="text-sm text-gray-600">Your profile is visible to community members</p>
            </div>
            <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-gray-300" />
          </div>

          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium">📍 Location Privacy</p>
              <p className="text-sm text-gray-600">Show your location to other farmers</p>
            </div>
            <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-gray-300" />
          </div>

          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium">🌾 Farm Data Privacy</p>
              <p className="text-sm text-gray-600">Allow sharing farm statistics (anonymized)</p>
            </div>
            <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-gray-300" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export function AccountSettings() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Account Settings</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <Button variant="outline" className="w-full justify-start">
          🔐 Change Password
        </Button>
        <Button variant="outline" className="w-full justify-start">
          ✉️ Change Email Address
        </Button>
        <Button variant="outline" className="w-full justify-start">
          📱 Update Phone Number
        </Button>
        <Button variant="outline" className="w-full justify-start text-red-600 hover:text-red-700">
          🗑️ Delete Account
        </Button>
      </CardContent>
    </Card>
  )
}
