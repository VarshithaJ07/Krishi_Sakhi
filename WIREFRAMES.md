# Krishi Sakhi - UI/UX Wireframes

## 📐 Wireframe Overview

Complete wireframe design for all screens of the Krishi Sakhi AI-Powered Farming Companion Application.

---

## 🔐 1. Authentication & Registration Flow

### Screen 1.1: Welcome / Language Selection Screen

```
┌─────────────────────────────────┐
│                                 │
│     HEADER (Dark Green)         │
│    🌾 Krishi Sakhi 🌾          │
│    [🌙 Dark Mode Toggle]        │
│                                 │
├─────────────────────────────────┤
│                                 │
│         [Logo Circle]           │
│           🟢 K 🟢              │
│                                 │
│    Krishi Sakhi                 │
│    (ಕೃಷಿ ಸಖಿ)                   │
│                                 │
│  Your AI-Powered Farming        │
│  Companion for Karnataka        │
│                                 │
├─────────────────────────────────┤
│     LANGUAGE SELECTION          │
│                                 │
│  ┌─────────────────────────┐   │
│  │ 🇬🇧 English (English)   │   │
│  └─────────────────────────┘   │
│                                 │
│  ┌─────────────────────────┐   │
│  │ 🇮🇳 Kannada (ಕನ್ನಡ)     │   │
│  └─────────────────────────┘   │
│                                 │
├─────────────────────────────────┤
│     FEATURE HIGHLIGHTS          │
│                                 │
│  ✓ 🤖 AI Guidance              │
│  ✓ 📸 Plant Scanner            │
│  ✓ 🌦️ Weather Alerts           │
│  ✓ 💰 Market Prices            │
│                                 │
├─────────────────────────────────┤
│  [✓ Get Started] [English]      │
│                                 │
└─────────────────────────────────┘
```

**Elements:**
- Header: Dark green background with app name
- Logo: Circular green badge with "K"
- Language toggle buttons (styled, centered)
- Feature badges (green with checkmarks)
- Call-to-action button (green gradient)
- Theme toggle in top-right

**Typography:**
- Title: Large, bold (24px)
- Subtitle: Medium (16px)
- Body: Regular (14px)

**Colors:**
- Primary: Green (#16a34a)
- Secondary: Blue (#3b82f6)
- Background: Light cream/white

---

### Screen 1.2: Phone Number Entry Screen

```
┌─────────────────────────────────┐
│                                 │
│     Progress Bar: 1/4           │
│  [====>         ] 25%           │
│                                 │
├─────────────────────────────────┤
│                                 │
│   Enter Your Phone Number       │
│   We'll send you a code         │
│                                 │
│                                 │
│   [< Back]           [Skip]     │
│                                 │
├─────────────────────────────────┤
│  PHONE NUMBER INPUT             │
│                                 │
│  Country Code: +91 🇮🇳 (Fixed)  │
│                                 │
│  ┌─────────────────────────┐   │
│  │ Phone Number (10 digits)│   │
│  │                         │   │
│  │ [  _  _  _  _  _  _   ]│   │
│  └─────────────────────────┘   │
│                                 │
│  Hint: 9876543210              │
│                                 │
│  Length Indicator: 0/10         │
│                                 │
├─────────────────────────────────┤
│  [        Send OTP       ]      │
│  (Button: Disabled until 10)    │
│                                 │
└─────────────────────────────────┘
```

**Elements:**
- Progress indicator (visual bar)
- Large title
- Subtitle text
- Back/Skip navigation buttons
- Phone country code selector (preset to +91)
- Phone number input field (10 digits)
- Hint text
- Character counter
- Send OTP button (green, disabled state)

**States:**
- Default: Empty input, disabled button
- Focused: Input has blue border
- Filled: 10 digits entered, button enabled (green)
- Loading: Button shows spinner

---

### Screen 1.3: OTP Verification Screen

```
┌─────────────────────────────────┐
│                                 │
│     Progress Bar: 2/4           │
│  [=========>   ] 50%            │
│                                 │
├─────────────────────────────────┤
│                                 │
│   Verify Your Phone             │
│                                 │
│   Enter the 6-digit code        │
│   sent to +91 9876543210        │
│                                 │
├─────────────────────────────────┤
│  OTP INPUT                      │
│                                 │
│  ┌──┐┌──┐┌──┐┌──┐┌──┐┌──┐     │
│  │  ││  ││  ││  ││  ││  │     │
│  └──┘└──┘└──┘└──┘└──┘└──┘     │
│                                 │
│  Demo OTP: 547832              │
│  (for testing in development)   │
│                                 │
│  Error Message (if invalid):    │
│  ❌ Invalid OTP. Try again.     │
│                                 │
├─────────────────────────────────┤
│  [   Verify & Continue    ]    │
│  (Green button)                 │
│                                 │
│  [     Resend OTP (30s)    ]   │
│  (Outline button, countdown)    │
│                                 │
│  [< Back to Phone Number]       │
│                                 │
└─────────────────────────────────┘
```

**Elements:**
- Progress indicator (2/4 - 50%)
- OTP instruction text
- Phone number display
- 6 separate OTP input boxes (auto-focus next)
- Demo OTP display (development only)
- Error message area (red text)
- Verify button (green, full-width)
- Resend button (outline, countdown timer)
- Back link

**States:**
- Default: Empty boxes, resend disabled
- Typing: Active box highlighted with blue border
- Complete: All 6 digits filled, verify button enabled
- Error: Red border on boxes, error message shown
- Resend Active: Timer counting down (30s → 0s)
- Resend Ready: Button enabled after 30s

**Timer Display:**
- "Resend OTP (30s)"
- "Resend OTP (29s)"
- ...
- "Resend OTP" (clickable)

---

### Screen 1.4: Profile Setup Screen

```
┌─────────────────────────────────┐
│                                 │
│     Progress Bar: 3/4           │
│  [=============>  ] 75%         │
│                                 │
├─────────────────────────────────┤
│                                 │
│   Complete Your Profile         │
│   Tell us about your farm       │
│                                 │
├─────────────────────────────────┤
│  FORM FIELDS                    │
│                                 │
│  📝 Full Name *                 │
│  ┌─────────────────────────┐   │
│  │ [Enter your name      ] │   │
│  └─────────────────────────┘   │
│                                 │
│  📍 Location *                  │
│  ┌─────────────────────────┐   │
│  │ [Village, District    ] │   │
│  └─────────────────────────┘   │
│                                 │
│  🌾 Primary Crops *             │
│  (Select at least one)          │
│                                 │
│  ┌──────────┐  ┌──────────┐   │
│  │   Rice   │  │ Coconut  │   │
│  └──────────┘  └──────────┘   │
│                                 │
│  ┌──────────┐  ┌──────────┐   │
│  │  Pepper  │  │Cardamom  │   │
│  └──────────┘  └──────────┘   │
│                                 │
│  ┌──────────┐  ┌──────────┐   │
│  │  Rubber  │  │   Other  │   │
│  └──────────┘  └──────────┘   │
│                                 │
│  📏 Farm Size *                 │
│  ┌──────────────────────────┐  │
│  │ [2.5        ] [acres   ▼]│  │
│  └──────────────────────────┘  │
│                                 │
├─────────────────────────────────┤
│  [   Continue to Profile  ]    │
│  [ Skip for now (outline) ]    │
│                                 │
└─────────────────────────────────┘
```

**Elements:**
- Progress bar (3/4 - 75%)
- Title and subtitle
- Full Name input field
- Location input field (village/district)
- Crop selection buttons (6 options, multi-select)
- Farm size input with unit dropdown
- Continue button (green, full-width)
- Skip link (optional)

**Crop Buttons:**
- Unselected: Gray border, white background
- Hovered: Light gray background
- Selected: Green background, white text, checkmark

**Validation:**
- Red border on required fields that are empty
- Error messages below fields
- Continue button disabled until required fields filled

---

### Screen 1.5: Signup Confirmation Screen

```
┌─────────────────────────────────┐
│                                 │
│     Progress Bar: 4/4           │
│  [================] 100%        │
│                                 │
├─────────────────────────────────┤
│                                 │
│     🎉 Registration Success!    │
│                                 │
│  Here's a summary of your       │
│  profile information            │
│                                 │
├─────────────────────────────────┤
│  PERSONAL INFORMATION CARD      │
│                                 │
│  ┌────────────────────────────┐│
│  │ 👤 Personal Information    ││
│  ├────────────────────────────┤│
│  │ Name: Ramesh Kumar         ││
│  │ Phone: +91 9876543210      ││
│  │ Location: Bengaluru, KA    ││
│  │ Language: Kannada (ಕನ್ನಡ)   ││
│  └────────────────────────────┘│
│                                 │
│  FARM INFORMATION CARD          │
│                                 │
│  ┌────────────────────────────┐│
│  │ 🌾 Farm Information        ││
│  ├────────────────────────────┤│
│  │ Crops:                     ││
│  │ [Rice] [Coconut] [Pepper]  ││
│  │                            ││
│  │ Farm Size: 2.5 acres       ││
│  └────────────────────────────┘│
│                                 │
├─────────────────────────────────┤
│  [✓  Go to Dashboard    ]      │
│  (Green button)                 │
│                                 │
│  [✏️  Edit Information   ]      │
│  (Outline button)               │
│                                 │
└─────────────────────────────────┘
```

**Elements:**
- Success banner (🎉)
- Personal Information card
  - Name
  - Phone
  - Location
  - Language preference
- Farm Information card
  - Crops (as badges)
  - Farm size
- "Go to Dashboard" button (green)
- "Edit Information" button (outline)

**Card Design:**
- White background (light mode) or dark gray (dark mode)
- Gray header section with icon
- Light gray divider
- Information displayed as key-value pairs
- Crop badges: Green with white text

---

## 🏠 2. Home / Dashboard Screen

```
┌─────────────────────────────────────────┐
│                                         │
│  HEADER                                 │
│  [Krishi Sakhi] [≡ Menu] [👤 Profile] │
│  [🌙 Theme Toggle]                     │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│  Welcome, Ramesh! 🙏                   │
│  Monday, 7 December 2025                │
│                                         │
├─────────────────────────────────────────┤
│  WEATHER WIDGET                         │
│                                         │
│  ┌─────────────────────────────────┐  │
│  │  🌤️ Weather for Bengaluru       │  │
│  ├─────────────────────────────────┤  │
│  │  District: [Bengaluru Urban ▼]  │  │
│  │                                 │  │
│  │  Temperature: 28°C              │  │
│  │  Condition: Partly Cloudy       │  │
│  │  Humidity: 65%                  │  │
│  │  Wind Speed: 12 km/h            │  │
│  │  UV Index: 7 (High)             │  │
│  │  Rain Chance: 20%               │  │
│  └─────────────────────────────────┘  │
│                                         │
├─────────────────────────────────────────┤
│  FEATURE GRID                           │
│                                         │
│  ┌──────────────┐  ┌──────────────┐   │
│  │   🤖 Chat    │  │  📸 Scanner  │   │
│  │      AI      │  │    Plant     │   │
│  │ Assistant    │  │  Diseases    │   │
│  └──────────────┘  └──────────────┘   │
│                                         │
│  ┌──────────────┐  ┌──────────────┐   │
│  │ 💰 Market    │  │ 👥 Community │   │
│  │   Prices     │  │    Forum     │   │
│  └──────────────┘  └──────────────┘   │
│                                         │
│  ┌──────────────┐  ┌──────────────┐   │
│  │  🌦️ Weather  │  │ ⚙️ Settings  │   │
│  │   Detailed   │  │   Profile    │   │
│  └──────────────┘  └──────────────┘   │
│                                         │
├─────────────────────────────────────────┤
│  NAVIGATION BAR                         │
│  [🏠 Home] [💬 Chat] [📸 Scanner]     │
│  [💰 Market] [👥 Community]             │
│                                         │
└─────────────────────────────────────────┘
```

**Elements:**
- Header: App name, menu, profile button, theme toggle
- Welcome greeting with user's name
- Current date and time
- Weather card
  - District selector dropdown
  - Current weather information
  - Weather details (temp, humidity, wind, UV, rain)
- Feature grid (6 buttons: Chat, Scanner, Market, Community, Weather, Settings)
- Bottom navigation bar

**Layout:**
- Header: Fixed/sticky at top
- Scrollable content area
- Bottom navigation: Fixed at bottom
- Weather card: Prominent, full-width
- Feature grid: 2 columns on mobile, 3 columns on tablet/desktop

---

## 👤 3. Profile Management Screen

### View Mode

```
┌─────────────────────────────────────┐
│                                     │
│  Profile Settings                   │
│  [Edit Button] [🔔 Notifications]  │
│                                     │
├─────────────────────────────────────┤
│                                     │
│  PROFILE COMPLETION                 │
│                                     │
│  ╔═════════════════════════════╗   │
│  ║ Profile Completeness: 85%   ║   │
│  ║ [==================>  ]     ║   │
│  ╚═════════════════════════════╝   │
│                                     │
│  📋 Complete these for 100%:       │
│  - Add profile picture              │
│  - Verify email address             │
│                                     │
├─────────────────────────────────────┤
│  PERSONAL INFORMATION               │
│                                     │
│  ┌─────────────────────────────┐  │
│  │ Name: Ramesh Kumar          │  │
│  │ Phone: +91 9876543210       │  │
│  │ Email: ramesh@email.com     │  │
│  │ Location: Bengaluru, KA     │  │
│  │ Preferred Language: ಕನ್ನಡ     │  │
│  │ Member Since: 7 Dec 2025    │  │
│  └─────────────────────────────┘  │
│                                     │
├─────────────────────────────────────┤
│  FARM INFORMATION                   │
│                                     │
│  ┌─────────────────────────────┐  │
│  │ Primary Crops:              │  │
│  │ [Rice] [Coconut] [Pepper]   │  │
│  │                             │  │
│  │ Farm Size: 2.5 acres        │  │
│  │ Experience: Intermediate    │  │
│  │ Farm Region: South Region   │  │
│  └─────────────────────────────┘  │
│                                     │
├─────────────────────────────────────┤
│  NOTIFICATION SETTINGS              │
│                                     │
│  ┌─────────────────────────────┐  │
│  │ ✓ Email Notifications       │  │
│  │ ✓ SMS Notifications         │  │
│  │ ✓ Push Notifications        │  │
│  │ □ Marketing Emails          │  │
│  └─────────────────────────────┘  │
│                                     │
├─────────────────────────────────────┤
│  ACCOUNT                            │
│                                     │
│  [Change Password] [Privacy]        │
│  [Logout]          [Delete Account] │
│                                     │
└─────────────────────────────────────┘
```

**Elements:**
- Page title with action buttons
- Profile completion progress bar
- Completion suggestions
- Personal Information section (read-only)
- Farm Information section (read-only)
- Notification settings (toggles)
- Account actions (buttons)

**Sections:**
- Each section in card/container
- Icons next to section titles
- Data displayed as read-only text
- Toggles for notification settings
- Action buttons (Change Password, Logout, etc.)

### Edit Mode

```
┌─────────────────────────────────────┐
│                                     │
│  Edit Profile                       │
│  [Cancel] [Save Changes]            │
│                                     │
├─────────────────────────────────────┤
│                                     │
│  PERSONAL INFORMATION (Editable)    │
│                                     │
│  📝 Full Name *                     │
│  ┌─────────────────────────────┐  │
│  │ Ramesh Kumar                │  │
│  └─────────────────────────────┘  │
│                                     │
│  ✉️ Email                           │
│  ┌─────────────────────────────┐  │
│  │ ramesh@email.com            │  │
│  └─────────────────────────────┘  │
│                                     │
│  📍 Location *                      │
│  ┌─────────────────────────────┐  │
│  │ Bengaluru, Karnataka        │  │
│  └─────────────────────────────┘  │
│                                     │
│  🌾 Primary Crops *                 │
│  ┌──────────┐  ┌──────────┐       │
│  │ ✓ Rice   │  │ Coconut  │       │
│  └──────────┘  └──────────┘       │
│                                     │
│  📏 Farm Size *                     │
│  ┌──────────────────────────────┐ │
│  │ 2.5        [acres ▼]         │ │
│  └──────────────────────────────┘ │
│                                     │
│  📊 Experience                      │
│  [Beginner] [Intermediate] [Expert]│
│                                     │
├─────────────────────────────────────┤
│  [        Save Changes       ]     │
│  [  Cancel    ]  [  Reset   ]     │
│                                     │
└─────────────────────────────────────┘
```

**Elements:**
- Editable input fields for all profile sections
- Required field indicators (*)
- Crop selection buttons (multi-select)
- Experience level buttons
- Farm size input with unit dropdown
- Save/Cancel buttons
- Reset button (optional)

**States:**
- Default: Populated with current data
- Editing: Input borders highlighted
- Error: Red border, error message below field
- Save state: Button shows spinner while saving
- Success: Brief success message, auto-return to view mode

---

## 📱 4. Additional Screens

### Weather Details Page

```
┌─────────────────────────────────────┐
│  Weather Details                    │
│  [< Back]            [Refresh]     │
│                                     │
├─────────────────────────────────────┤
│  District: [Bengaluru Urban ▼]     │
│                                     │
│  CURRENT CONDITIONS                 │
│  ┌─────────────────────────────┐  │
│  │ Temperature: 28°C           │  │
│  │ Feels Like: 32°C            │  │
│  │ Condition: Partly Cloudy    │  │
│  │ Weather Icon: [🌤️]          │  │
│  └─────────────────────────────┘  │
│                                     │
│  DETAILED METRICS                   │
│                                     │
│  ┌─────────┐ ┌─────────┐          │
│  │ Humidity│ │Wind Spd │          │
│  │ 65%     │ │12 km/h  │          │
│  └─────────┘ └─────────┘          │
│                                     │
│  ┌─────────┐ ┌─────────┐          │
│  │UV Index │ │Rain Chn │          │
│  │ 7 High  │ │  20%    │          │
│  └─────────┘ └─────────┘          │
│                                     │
│  PRESSURE & VISIBILITY              │
│  Pressure: 1013 mb                  │
│  Visibility: 10 km                  │
│                                     │
└─────────────────────────────────────┘
```

---

### AI Chat Screen

```
┌─────────────────────────────────────┐
│  Krishi Sakhi Chat Assistant        │
│  [< Back]                           │
│                                     │
├─────────────────────────────────────┤
│  💬 MESSAGES                        │
│                                     │
│  [Bot] "Hello! I'm Krishi Sakhi.   │
│  How can I help you today?"        │
│                                     │
│                                     │
│  [You] "Best time to plant rice?"   │
│                                     │
│                                     │
│  [Bot] "Based on your location...  │
│  The best time is June-July..."     │
│                                     │
├─────────────────────────────────────┤
│  MESSAGE INPUT                      │
│  ┌─────────────────────────────┐  │
│  │ Type your question...     [📤]│  │
│  └─────────────────────────────┘  │
│                                     │
│  💡 Suggested Questions:            │
│  [Best crop for my location?]      │
│  [How to prevent plant diseases?]  │
│                                     │
└─────────────────────────────────────┘
```

---

### Plant Scanner Screen

```
┌─────────────────────────────────────┐
│  Plant Disease Scanner              │
│  [< Back]                           │
│                                     │
├─────────────────────────────────────┤
│  SCANNER                            │
│                                     │
│  ┌─────────────────────────────┐  │
│  │                             │  │
│  │      [📷 Take Photo]        │  │
│  │                             │  │
│  │   OR                        │  │
│  │                             │  │
│  │    [🖼️ Upload Image]        │  │
│  │                             │  │
│  └─────────────────────────────┘  │
│                                     │
│  ANALYSIS RESULTS (if image loaded)│
│                                     │
│  Plant: Tomato                      │
│  Disease: Early Blight (85%)        │
│                                     │
│  RECOMMENDED TREATMENT:             │
│  - Use fungicide spray              │
│  - Improve drainage                 │
│  - Remove infected leaves           │
│                                     │
└─────────────────────────────────────┘
```

---

### Market Prices Screen

```
┌─────────────────────────────────────┐
│  Market Prices & Trends             │
│  [< Back]          [Your Crops]    │
│                                     │
├─────────────────────────────────────┤
│  PRICE TICKER                       │
│                                     │
│  ┌─────────────────────────────┐  │
│  │ Crop: Rice                  │  │
│  │ Price: ₹2,500/quintal       │  │
│  │ Change: ↑ +5% (vs last week)│  │
│  │ Last Updated: 30 mins ago   │  │
│  └─────────────────────────────┘  │
│                                     │
│  ┌─────────────────────────────┐  │
│  │ Crop: Coconut               │  │
│  │ Price: ₹1,200/piece         │  │
│  │ Change: ↓ -2% (vs last week)│  │
│  │ Last Updated: 45 mins ago   │  │
│  └─────────────────────────────┘  │
│                                     │
│  📊 PRICE TRENDS (Select Crop)     │
│  [Line Chart showing price over   │
│   last 30 days]                   │
│                                     │
└─────────────────────────────────────┘
```

---

### Community Forum Screen

```
┌─────────────────────────────────────┐
│  Krishi Community Forum              │
│  [< Back]      [+ New Post]         │
│                                     │
├─────────────────────────────────────┤
│  DISCUSSION THREADS                 │
│                                     │
│  ┌─────────────────────────────┐  │
│  │ 💬 Best practices for       │  │
│  │    rice cultivation         │  │
│  │ By: Farmer John             │  │
│  │ Replies: 12 | Views: 345    │  │
│  │ Last reply: 2 hours ago     │  │
│  └─────────────────────────────┘  │
│                                     │
│  ┌─────────────────────────────┐  │
│  │ 🤔 How to deal with pests?  │  │
│  │ By: Sarah Kumar             │  │
│  │ Replies: 8 | Views: 210     │  │
│  │ Last reply: 4 hours ago     │  │
│  └─────────────────────────────┘  │
│                                     │
│  ┌─────────────────────────────┐  │
│  │ ✓ Government schemes for    │  │
│  │   small farmers             │  │
│  │ By: Admin                   │  │
│  │ Replies: 25 | Views: 1.2K   │  │
│  │ Last reply: 1 day ago       │  │
│  └─────────────────────────────┘  │
│                                     │
└─────────────────────────────────────┘
```

---

## 🎨 5. Design System

### Color Palette

```
PRIMARY COLORS:
├── Green:     #16a34a (Primary action, success)
├── Blue:      #3b82f6 (Secondary action, info)
├── Red:       #ef4444 (Error, danger)
└── Yellow:    #eab308 (Warning, attention)

NEUTRAL COLORS:
├── White:     #ffffff (Light background)
├── Gray-50:   #f9fafb (Light gray background)
├── Gray-100:  #f3f4f6 (Light gray background)
├── Gray-200:  #e5e7eb (Light gray border)
├── Gray-500:  #6b7280 (Disabled text)
├── Gray-700:  #374151 (Secondary text)
├── Gray-900:  #111827 (Primary text)
└── Black:     #000000 (Dark background)

SEMANTIC COLORS:
├── Success:   #10b981 (Confirmation, success)
├── Error:     #ef4444 (Errors, validation)
├── Warning:   #f59e0b (Warnings)
└── Info:      #3b82f6 (Information)
```

### Typography

```
FONT FAMILY: Inter, system-ui, sans-serif

HEADING 1 (h1):
├── Font Size: 32px / 2rem
├── Font Weight: 700 (Bold)
├── Line Height: 40px (1.25)
└── Letter Spacing: -0.02em

HEADING 2 (h2):
├── Font Size: 24px / 1.5rem
├── Font Weight: 700 (Bold)
├── Line Height: 32px (1.33)
└── Letter Spacing: -0.01em

HEADING 3 (h3):
├── Font Size: 20px / 1.25rem
├── Font Weight: 600 (Semibold)
├── Line Height: 28px (1.4)
└── Letter Spacing: 0

BODY TEXT (p):
├── Font Size: 16px / 1rem
├── Font Weight: 400 (Regular)
├── Line Height: 24px (1.5)
└── Letter Spacing: 0

SMALL TEXT (small):
├── Font Size: 14px / 0.875rem
├── Font Weight: 400 (Regular)
├── Line Height: 20px (1.43)
└── Letter Spacing: 0

LABELS & BUTTONS:
├── Font Size: 14px / 0.875rem
├── Font Weight: 500 (Medium)
├── Line Height: 20px (1.43)
└── Letter Spacing: 0.02em
```

### Component Spacing

```
PADDING:
├── xs: 4px (0.25rem)
├── sm: 8px (0.5rem)
├── md: 16px (1rem)
├── lg: 24px (1.5rem)
├── xl: 32px (2rem)
└── 2xl: 48px (3rem)

MARGIN:
├── Same as padding values
└── Used for vertical spacing between sections

BORDER RADIUS:
├── sm: 4px (0.25rem) - inputs
├── md: 8px (0.5rem) - buttons, cards
├── lg: 12px (0.75rem) - large components
└── full: 9999px - pill buttons, avatars

GAP (between flex/grid items):
├── xs: 4px
├── sm: 8px
├── md: 16px
├── lg: 24px
└── xl: 32px
```

### Button Styles

```
PRIMARY BUTTON (Green)
├── Background: #16a34a
├── Text Color: White
├── Hover: #15803d (darker green)
├── Padding: 12px 24px
├── Border Radius: 8px
├── Font Weight: 600
└── Cursor: pointer

SECONDARY BUTTON (Outline)
├── Background: Transparent
├── Border: 2px solid #d1d5db
├── Text Color: #374151
├── Hover: #f3f4f6 (light gray bg)
├── Padding: 12px 24px
├── Border Radius: 8px
├── Font Weight: 600
└── Cursor: pointer

DISABLED BUTTON
├── Background: #d1d5db (light gray)
├── Text Color: #9ca3af (gray)
├── Opacity: 0.6
└── Cursor: not-allowed

LOADING STATE
├── Show spinner icon
├── Disable interactions
└── Change text to "Loading..."
```

### Card/Container Styles

```
CARD
├── Background: White (#ffffff) / Dark Gray (#1f2937)
├── Border: 1px solid #e5e7eb / #374151
├── Border Radius: 12px
├── Padding: 24px
├── Box Shadow: 0 1px 3px rgba(0,0,0,0.1)
├── Hover Shadow: 0 4px 6px rgba(0,0,0,0.15)
└── Transition: 0.2s

FORM INPUT
├── Background: White / Dark Gray
├── Border: 1px solid #d1d5db / #4b5563
├── Border Radius: 8px
├── Padding: 12px 16px
├── Focus Border: 2px solid #3b82f6 (blue)
├── Font Size: 14px
└── Transition: 0.2s
```

---

## 📐 6. Responsive Breakpoints

```
MOBILE (320px - 639px):
├── Single column layout
├── Full-width cards
├── Stacked buttons
├── Navigation: Bottom tabs
└── Font sizes: Slightly reduced

TABLET (640px - 1023px):
├── 2-column grid for features
├── Side-by-side inputs
├── Navigation: Top bar
└── Feature grid: 2 columns

DESKTOP (1024px+):
├── 3-column grid for features
├── Multi-column layouts
├── Large form layouts
├── Navigation: Top bar with menu
└── Feature grid: 3-4 columns
```

---

## 🔄 7. User Interaction Flows

### Registration Flow Diagram

```
START
  ↓
[Welcome] → Select Language → English/Kannada?
  ↓                              ↓
[Phone] → Enter 10 digits → Send OTP
  ↓                              ↓
[OTP] → Enter 6 digits → Verify OTP
  ↓          ↓                    ↓
Resend?  Invalid? ← ← ← ← ← ← ← ↓
  ↓                              ↓
[Profile] → Fill Form → Complete Setup
  ↓                              ↓
[Confirmation] → Show Summary → Go to Home
  ↓
[Dashboard] → Access All Features
```

### Profile Edit Flow Diagram

```
[View Mode]
  ↓
Click "Edit"
  ↓
[Edit Mode]
  ├─ Fill/Modify Fields
  ├─ Validate Input
  └─ Show Errors (if any)
  ↓
Save Changes
  ├─ Submit to API/localStorage
  ├─ Show Loading
  └─ Show Success
  ↓
[View Mode] (Updated)
```

---

## ✅ Checklist for Implementation

### Components to Build
- [ ] Header component (nav, logo, theme toggle)
- [ ] Footer component (bottom nav, links)
- [ ] Form input component (with validation)
- [ ] Button component (primary, secondary, loading states)
- [ ] Card component (reusable container)
- [ ] Badge component (crop labels, status)
- [ ] Progress bar component
- [ ] Modal/Dialog component (confirmations)
- [ ] Toast/Notification component
- [ ] Dropdown/Select component
- [ ] Textarea component (multi-line input)
- [ ] OTP input component (6-digit boxes)

### Pages to Build
- [x] Auth page (Welcome, Phone, OTP, Profile, Confirmation)
- [x] Home/Dashboard page
- [x] Profile management page (view & edit)
- [ ] Weather details page
- [ ] AI Chat page
- [ ] Plant Scanner page
- [ ] Market prices page
- [ ] Community forum page
- [ ] Settings page
- [ ] Notifications page

### Features to Implement
- [x] Language switching (English/Kannada)
- [x] OTP verification system
- [x] Profile data storage (localStorage)
- [x] Form validation
- [ ] Real weather API integration
- [ ] Real market data integration
- [ ] AI chat integration
- [ ] Image upload for plant scanner
- [ ] Community backend
- [ ] Push notifications
- [ ] Email notifications

---

This wireframe document provides a complete visual representation of the Krishi Sakhi application, guiding developers in implementing consistent, user-friendly interfaces across all screens.
