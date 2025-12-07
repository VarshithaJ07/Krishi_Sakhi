# User Profile Management System

## Overview

The Krishi Sakhi application now includes a comprehensive user profile management system that allows farmers to:
- View and edit their profile information
- Manage farm details
- Track profile completeness
- Configure notification preferences
- Manage privacy and security settings

## Features

### 1. **Profile Information Management**
- Full name, phone number, email
- Location (village/taluk) and district (Karnataka districts)
- Bio/description
- Preferred language preference

### 2. **Farm Information**
- Farm size (with flexible units: acres, hectares, cents)
- Primary crops (multiple selection)
- Experience level (beginner, intermediate, expert)
- Automatic unit conversion utilities

### 3. **Profile Completeness Tracking**
- Visual progress indicator (0-100%)
- Identifies missing required fields
- Provides helpful tips to complete profile
- Color-coded progress bar

### 4. **Notification Settings**
- Email notifications
- SMS notifications
- Push notifications
- Toggle preferences individually

### 5. **Privacy & Security**
- Profile visibility controls
- Location privacy settings
- Farm data sharing preferences
- Account security options

## File Structure

### Core Files

**`/hooks/use-auth.ts`** - Enhanced authentication hook
- `User` interface with comprehensive profile fields
- `login()` - Login with user data
- `logout()` - Logout function
- `updateProfile()` - Update profile information
- `updateNotificationSettings()` - Update notification preferences

**`/lib/profile-utils.ts`** - Profile utility functions
- `validateProfileData()` - Validate profile information
- `isValidEmail()` - Email validation
- `isValidPhone()` - Phone number validation
- `formatFarmSize()` - Format farm size display
- `convertFarmSize()` - Convert between farm size units
- `getExperienceLevelLabel()` - Get experience level description
- `calculateProfileCompleteness()` - Calculate profile completion percentage
- `getProfileCompletionTips()` - Get tips for profile completion

**`/app/profile/page.tsx`** - Main profile page
- View profile information
- Edit profile information
- Update notification settings
- Logout functionality

**`/components/ui/profile-settings.tsx`** - Settings components
- `NotificationSettings` - Notification preferences
- `PrivacySettings` - Privacy controls
- `AccountSettings` - Account management

## User Data Structure

```typescript
interface User {
  id: string                                    // Unique user identifier
  name: string                                  // Full name (required)
  phone: string                                 // Phone number (required)
  email?: string                                // Email address (optional)
  location: string                              // Village/Taluk (required)
  district: string                              // Karnataka district (required)
  crops: string[]                               // Primary crops (required)
  farmSize: string                              // Farm size (required)
  farmSizeUnit: "acres" | "hectares" | "cents" // Size unit
  bio?: string                                  // Bio/description (optional)
  avatar?: string                               // Profile avatar URL
  joinDate: string                              // Registration date
  experience?: "beginner" | "intermediate" | "expert"
  preferredLanguage: "english" | "hindi" | "local"
  notifications: {
    email: boolean                              // Email notifications
    sms: boolean                                // SMS notifications
    push: boolean                               // Push notifications
  }
  socialProfiles?: {
    facebook?: string
    whatsapp?: string
  }
}
```

## How to Use

### Accessing the Profile Page

1. **From Home Page**: Click the "👤 Profile" button in the bottom navigation
2. **From Header**: Use the profile link in the navigation menu
3. **Direct URL**: Navigate to `/profile`

### Editing Profile

1. Click the "✏️ Edit Profile" button
2. Update desired fields
3. Click "💾 Save Changes" to save
4. Changes are validated before saving
5. Success message appears after save

### Profile Completeness

- Profile completion percentage is displayed at the top
- Missing fields are highlighted with tips
- Required fields marked with *

### Supported Crops

- Rice
- Coconut
- Pepper
- Cardamom
- Rubber
- Coffee
- Tea
- Sugarcane
- Wheat

### Available Districts

All 25 Karnataka districts are supported, organized by region:

**North**: Belagavi, Ballari, Bijapur, Kalaburagi, Raichur, Vikarabad
**Central**: Bengaluru Urban/Rural, Chikballapur, Kolar, Tumkur, Chikkamagaluru
**South**: Mysuru, Mandya, Chamarajanagar, Hassan, Kodagu
**Coastal**: Uttara Kannada, Dakshina Kannada, Udupi
**Northwest**: Haveri, Gadag, Koppal, Shivamogga, Davanagere

## Validation Rules

### Required Fields
- **Name**: Minimum 2 characters
- **Phone**: 10-digit number
- **Location**: Minimum 3 characters
- **Farm Size**: Positive number
- **Crops**: At least one crop selected

### Optional Fields
- **Email**: Valid email format (if provided)
- **Bio**: Any length
- **Experience**: Not required

## API Endpoints (Future)

```
GET  /api/profile              - Get user profile
POST /api/profile              - Update user profile
GET  /api/profile/completeness - Get profile completeness
POST /api/profile/avatar       - Upload profile avatar
POST /api/notifications        - Update notification settings
```

## Farm Size Unit Conversion

Conversion factors:
- 1 Acre = 0.404686 Hectares
- 1 Hectare = 2.47105 Acres
- 1 Cent = 0.004047 Hectares
- 1 Hectare = 247.105 Cents

## Notification Settings

### Email Notifications
- Weather alerts
- Pest warnings
- Market price updates
- Community posts
- Agricultural tips

### SMS Notifications
- Urgent weather alerts
- Critical pest warnings
- Important farm notifications

### Push Notifications
- In-app messages
- Community updates
- Personal recommendations

## Privacy & Security Features

1. **Local Storage**: User data stored securely in browser
2. **Profile Visibility**: Control who can see your profile
3. **Location Privacy**: Optional location sharing
4. **Data Sharing**: Control anonymized data sharing

## Error Handling

### Validation Errors
- Real-time error messages
- Field-specific feedback
- Clear error descriptions

### Save Errors
- Graceful fallback
- Retry mechanism
- User-friendly error messages

## Best Practices

1. **Profile Completeness**: Complete at least required fields for better recommendations
2. **Accurate Information**: Keep farm details accurate for precise weather and crop advice
3. **Regular Updates**: Update farm size and crops as they change
4. **Notification Settings**: Configure based on your preference
5. **Privacy**: Review privacy settings periodically

## Future Enhancements

1. **Profile Avatar Upload**: Upload custom profile picture
2. **Social Linking**: Connect Facebook/WhatsApp accounts
3. **Farm Certification**: Add organic/other certifications
4. **Achievement Badges**: Earn badges for farming milestones
5. **Export Profile**: Export profile data
6. **Backup & Recovery**: Backup user data
7. **Two-Factor Authentication**: Enhanced security
8. **Profile History**: Track profile changes over time

## Troubleshooting

### Changes Not Saving?
- Check browser's local storage is enabled
- Ensure form validation passes
- Try refreshing the page

### Can't Edit Profile?
- Make sure you're logged in
- Check if you have permissions
- Try clearing browser cache

### Missing Profile Data?
- Complete profile on the profile page
- Return to setup from home page
- Contact support if data is lost

## Examples

### Updating Profile Programmatically

```typescript
const { updateProfile } = useAuth()

updateProfile({
  name: "Updated Name",
  farmSize: "5.5",
  crops: ["Rice", "Coconut"],
  bio: "Updated bio text"
})
```

### Validating Profile Data

```typescript
import { validateProfileData } from "@/lib/profile-utils"

const validation = validateProfileData({
  name: "John Doe",
  email: "john@example.com",
  phone: "9876543210"
})

if (validation.isValid) {
  // Save profile
} else {
  console.log(validation.errors)
}
```

### Converting Farm Size

```typescript
import { convertFarmSize } from "@/lib/profile-utils"

const hectares = convertFarmSize(2.5, "acres", "hectares")
console.log(hectares) // 1.011715
```

## Support

For issues or feature requests related to profile management, please contact the development team or use the in-app support feature.

---

**Last Updated**: December 6, 2025
**Status**: ✅ Complete and ready for use
