# User Profile Management - Visual Guide

## 🎯 Quick Start Guide

### Accessing Your Profile

```
Home Page
  ↓
Click "👤 Profile" in bottom navigation
  ↓
Profile Page Loads
  ↓
View Your Information
```

---

## 📱 Profile Page Layout

### Desktop View
```
┌─────────────────────────────────────────────────────────┐
│  K Krishi Sakhi              Profile        ← Back      │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌──────────────────────────────────────────────────┐  │
│  │ 👨‍🌾 Rajesh Kumar                    ✏️ Edit Profile │
│  │ Bengaluru • Bengaluru Urban                      │
│  │ Joined 12/06/2025                               │
│  └──────────────────────────────────────────────────┘  │
│                                                         │
│  ┌──────────────────────────────────────────────────┐  │
│  │ Profile Completeness        85%                 │
│  │ ████████████████░  ← Progress Bar                │
│  │                                                 │
│  │ Missing fields:                                 │
│  │ • Add your email to receive important updates   │
│  └──────────────────────────────────────────────────┘  │
│                                                         │
│  ┌──────────────────────────────────────────────────┐  │
│  │ Basic Information                               │
│  │ ─────────────────────────────────────────────── │
│  │                                                 │
│  │ Full Name              Phone                    │
│  │ Rajesh Kumar          9876543210               │
│  │                                                 │
│  │ Email                 Location                  │
│  │ (empty)               Bengaluru                │
│  │                                                 │
│  │ District              Language                  │
│  │ Bengaluru Urban       English                  │
│  └──────────────────────────────────────────────────┘  │
│                                                         │
│  ┌──────────────────────────────────────────────────┐  │
│  │ Farm Information                                │
│  │ ─────────────────────────────────────────────── │
│  │                                                 │
│  │ Farm Size             Experience Level          │
│  │ 2.5 acres            Intermediate (3-10 years)│
│  │                                                 │
│  │ Primary Crops:                                  │
│  │ [Rice] [Coconut] [Pepper]                      │
│  └──────────────────────────────────────────────────┘  │
│                                                         │
│  ┌──────────────────────────────────────────────────┐  │
│  │ Account Actions                                 │
│  │ [🚪 Logout]  [🔐 Change Password]              │
│  └──────────────────────────────────────────────────┘  │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

## ✏️ Edit Mode Layout

### Form Fields

```
┌─────────────────────────────────────────────────────┐
│ Edit Profile Information                            │
├─────────────────────────────────────────────────────┤
│                                                     │
│ Full Name *                  │  Phone Number *      │
│ [Rajesh Kumar..........] │  [9876543210.....]      │
│                             │                      │
│ Email (Optional)                                   │
│ [rajesh@example.com.........................]      │
│ ✓ (No errors)                                      │
│                                                     │
│ Location *                  │  District *          │
│ [Bengaluru.........] │  [Bengaluru Urban▼]       │
│                             │                      │
│ Bio (Optional)                                     │
│ [Tell us about your farming journey......]       │
│                                                     │
│ Primary Crops *                                    │
│ [Rice] [Coconut✓] [Pepper✓] [Cardamom]           │
│ [Rubber] [Coffee] [Tea] [Sugarcane] [Wheat]      │
│                                                     │
│ Farm Size *                 │  Unit                │
│ [2.5................] │  [acres▼]                │
│                             │                      │
│ Experience Level            │  Preferred Language  │
│ [Intermediate▼]     │  [English▼]                │
│                             │                      │
│ [💾 Save Changes]  [Cancel]                        │
│                                                     │
└─────────────────────────────────────────────────────┘
```

---

## 📊 Completeness Tracking

### Progress Bar States

```
0% Complete (New User)
│[░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░]

30% Complete (Partially Filled)
│[████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░]

70% Complete (Well Filled)
│[███████████████████████░░░░░░░░░░░░░░░░░░░░░░░░]

100% Complete (Fully Filled)
│[██████████████████████████████████████████████]
```

---

## 🔄 Validation Feedback

### Valid Input
```
Full Name: Rajesh Kumar
└─ ✅ No error message
```

### Invalid Input
```
Full Name: K
└─ ❌ Name must be at least 2 characters

Phone: 12345
└─ ❌ Please enter a valid phone number (10 digits)

Email: invalid-email
└─ ❌ Please enter a valid email address

Farm Size: -5
└─ ❌ Please enter a valid farm size
```

---

## 🎯 Notification Settings

### Setting Preferences

```
Notification Preferences
──────────────────────────────────────

📧 Email Notifications
   Receive updates via email
   [☑] Toggle

📱 SMS Notifications
   Receive alerts via SMS
   [☐] Toggle

🔔 Push Notifications
   Receive in-app notifications
   [☑] Toggle

[💾 Save Preferences]
```

---

## 🔐 Privacy & Security

### Privacy Controls

```
Privacy & Security
──────────────────────────────────────

🔒 Profile Visibility
   Your profile is visible to community members
   [☑] Toggle

📍 Location Privacy
   Show your location to other farmers
   [☑] Toggle

🌾 Farm Data Privacy
   Allow sharing farm statistics (anonymized)
   [☑] Toggle
```

---

## 🌾 Crop Selection

### Available Crops

```
Select Primary Crops (Multiple Selection)

[Rice]      [Coconut✓]    [Pepper✓]
[Cardamom]  [Rubber]      [Coffee]
[Tea]       [Sugarcane]   [Wheat]

Selected: Coconut, Pepper (2/9)
```

---

## 🗺️ District Selection

### Karnataka Districts Dropdown

```
Select Karnataka District

▼ [Bengaluru Urban]

Dropdown Options:
├─ North Region
│  ├─ Belagavi
│  ├─ Ballari
│  ├─ Bijapur
│  ├─ Kalaburagi
│  ├─ Raichur
│  └─ Vikarabad
├─ Central Region
│  ├─ Bengaluru Urban (selected)
│  ├─ Bengaluru Rural
│  ├─ Chikballapur
│  ├─ Kolar
│  ├─ Tumkur
│  └─ Chikkamagaluru
├─ South Region
│  ├─ Mysuru
│  ├─ Mandya
│  ├─ Chamarajanagar
│  ├─ Hassan
│  └─ Kodagu
├─ Coastal Region
│  ├─ Uttara Kannada
│  ├─ Dakshina Kannada
│  └─ Udupi
└─ Northwest Region
   ├─ Haveri
   ├─ Gadag
   ├─ Koppal
   ├─ Shivamogga
   └─ Davanagere
```

---

## 💾 Data Persistence Flow

```
User Edits Profile
    ↓
Click "Save Changes"
    ↓
Form Validation
    ├─ Valid? ✅ Continue
    └─ Invalid? ❌ Show Errors
    ↓
localStorage.setItem('krishi-user-data', userData)
    ↓
UI Updates with New Data
    ↓
User Sees Updated Profile
    ↓
Data Persists on Page Refresh ✅
```

---

## 📱 Mobile View

```
┌─────────────────────┐
│ K Krishi Sakhi      │
│           ← Back    │
├─────────────────────┤
│                     │
│ ┌─────────────────┐ │
│ │ 👨‍🌾 Rajesh K.  │ │
│ │ Edit Profile ✏️│ │
│ └─────────────────┘ │
│                     │
│ 85% Complete ██████ │
│ Missing: Add email  │
│                     │
│ ┌─────────────────┐ │
│ │ Basic Info      │ │
│ │ ─────────────── │ │
│ │ Name: Rajesh    │ │
│ │ Phone: 987654.. │ │
│ │ Location: Bengl.│ │
│ └─────────────────┘ │
│                     │
│ ┌─────────────────┐ │
│ │ Farm Info       │ │
│ │ ─────────────── │ │
│ │ Crops: Rice,    │ │
│ │ Coconut, Pepper │ │
│ │ Size: 2.5 acres │ │
│ └─────────────────┘ │
│                     │
│ [🚪 Logout]         │
│                     │
└─────────────────────┘
```

---

## 🎨 Color Scheme

```
Primary Colors:
├─ Green: #16a34a (Primary actions)
├─ Blue: #3b82f6 (Secondary elements)
└─ Gray: #6b7280 (Text, borders)

State Colors:
├─ Success: #10b981 (Valid input)
├─ Error: #ef4444 (Invalid input)
├─ Warning: #f59e0b (Warnings)
└─ Info: #3b82f6 (Information)

Background:
├─ Gradient: Green → Blue
├─ Cards: White/Semi-transparent
└─ Hover: Light overlay
```

---

## 🚀 User Journey

### New User Path
```
1. Login/Register
   ↓
2. Complete Profile Setup
   - Name, Phone, Location, District
   - Crops, Farm Size
   - Language Preference
   ↓
3. Save Profile
   ↓
4. Redirected to Home
   ↓
5. Access Profile Anytime
   - View current info
   - Edit/Update as needed
   - Manage preferences
```

### Returning User Path
```
1. Login
   ↓
2. Home Page
   ↓
3. Click "👤 Profile"
   ↓
4. View/Edit Profile
   ↓
5. Save Changes
```

---

## ✨ Key Features Visual Summary

```
┌────────────────────────────────────────┐
│     PROFILE MANAGEMENT FEATURES        │
├────────────────────────────────────────┤
│                                        │
│ ✅ Profile Information                │
│    • Name, Phone, Email               │
│    • Location, District               │
│    • Bio, Language Preference          │
│                                        │
│ ✅ Farm Details                       │
│    • Crops (Multiple)                 │
│    • Farm Size (with units)           │
│    • Experience Level                 │
│                                        │
│ ✅ Completeness Tracking              │
│    • Progress Bar                     │
│    • Missing Fields                   │
│    • Helpful Tips                     │
│                                        │
│ ✅ Notifications                      │
│    • Email, SMS, Push                 │
│    • Individual Toggles               │
│    • Persistent Settings              │
│                                        │
│ ✅ Privacy & Security                 │
│    • Profile Visibility               │
│    • Location Privacy                 │
│    • Data Sharing Options             │
│                                        │
│ ✅ Input Validation                   │
│    • Real-time Feedback               │
│    • Error Messages                   │
│    • Field-specific Rules             │
│                                        │
│ ✅ Responsive Design                  │
│    • Desktop                          │
│    • Tablet                           │
│    • Mobile                           │
│                                        │
└────────────────────────────────────────┘
```

---

## 📊 User Experience Timeline

```
Time  │ Action              │ Feedback
──────┼────────────────────┼──────────────────
 0:00 │ Click Profile       │ Loading...
 0:50 │ Page Opens          │ Profile visible
 1:00 │ Click Edit          │ Form mode active
 1:50 │ Edit Fields         │ Real-time validation
 2:30 │ Select Crops        │ Visual feedback
 3:00 │ Click Save          │ Loading spinner
 3:50 │ Changes Saved       │ Success message
 4:00 │ Auto-update View    │ New data displayed
```

---

## 🎓 Learning Path

### For New Users
1. View your profile
2. Check completeness %
3. Read missing field tips
4. Edit profile step by step
5. Save and verify changes

### For Power Users
1. Bulk edit all fields
2. Switch edit/view modes quickly
3. Use keyboard shortcuts
4. Manage notification preferences
5. Control privacy settings

---

## 🐛 Troubleshooting Visual Guide

### Problem: "Invalid Email"
```
❌ Email: john@             ← Missing domain
   Fix: john@example.com   ← Complete email
```

### Problem: "Phone Number Invalid"
```
❌ Phone: 98765             ← Too short (5 digits)
   Fix: 9876543210        ← Complete (10 digits)
```

### Problem: "Farm Size Invalid"
```
❌ Farm Size: -2.5         ← Negative number
   Fix: 2.5               ← Positive number
```

---

**This visual guide provides a comprehensive overview of the profile management system interface and user experience.**
