# Design Guidelines: Accessible Events Mobile App

## Design Approach: Accessibility-First Design System

**Selected Approach:** Material Design with enhanced accessibility features
**Justification:** Serving users with physical disabilities requires maximum usability, clarity, and consistency. Material Design provides proven mobile patterns with built-in accessibility, while allowing customization for our specific needs.

**Core Principles:**
1. **Clarity First:** Every element must be immediately understandable
2. **Accessibility is Non-Negotiable:** High contrast, large touch targets, screen reader optimization
3. **Consistency Creates Confidence:** Familiar patterns reduce cognitive load
4. **Progressive Disclosure:** Show information when needed, avoid overwhelming

---

## Color Palette

### Light Mode (Primary)
- **Primary:** 220 85% 45% (Deep Blue - trust, accessibility)
- **Primary Variant:** 220 85% 35% (Darker blue for emphasis)
- **Secondary:** 160 70% 45% (Teal - action, booking)
- **Background:** 0 0% 98% (Soft white)
- **Surface:** 0 0% 100% (Pure white cards)
- **Error:** 0 70% 50% (Clear red for warnings)
- **Success:** 140 60% 45% (Green for confirmations)

### Dark Mode (Optional for users who need it)
- **Primary:** 220 80% 60%
- **Background:** 220 15% 12%
- **Surface:** 220 15% 18%

### Accessibility Tags (Color-Coded with Icons)
- **Wheelchair Accessible:** 220 70% 50% with wheelchair icon
- **Audio Assistance:** 280 60% 55% with speaker icon
- **Visual Assistance:** 40 80% 55% with eye icon
- **Sensory-Friendly:** 160 50% 50% with leaf icon
- **Sign Language:** 200 65% 50% with hands icon

**Critical:** All colored elements must include text labels or icons, never rely on color alone.

---

## Typography

**Font Family:** System fonts (San Francisco for iOS, Roboto for Android)

**Hierarchy:**
- **H1 (Screen Titles):** 28px, Bold, 130% line-height
- **H2 (Section Headers):** 22px, Semibold, 130% line-height
- **H3 (Card Titles):** 18px, Semibold, 140% line-height
- **Body Large:** 17px, Regular, 150% line-height
- **Body:** 15px, Regular, 150% line-height
- **Caption:** 13px, Regular, 140% line-height

**Accessibility Notes:** Minimum 15px body text, high contrast ratios (minimum 4.5:1), generous line-height for readability.

---

## Layout System

**Spacing Scale:** Use multiples of 4px (4, 8, 12, 16, 24, 32, 48)
- **Standard padding:** 16px (4 units)
- **Section spacing:** 24px (6 units)
- **Large gaps:** 32px (8 units)

**Touch Targets:** Minimum 48x48px for all interactive elements (buttons, tabs, list items)

**Grid System:** 
- Single column primary layout (easier navigation)
- 2-column grid for event cards on larger screens
- 16px side margins on mobile

---

## Core Components

### Authentication Screens (Login/Signup)
- Large, centered form with generous spacing
- Single-column layout
- Primary button (full-width, 56px height)
- Clear error messages with icons
- "Sign in with Google/Apple" options below divider

### Onboarding Survey
- One question per screen with progress indicator at top
- Large checkboxes (min 24px) with generous padding
- Clear question text (H2 size)
- Multiple selection chips with icons for accessibility needs
- "Continue" button always visible at bottom

### Home Screen
**Header:**
- Greeting with user name (H2)
- Location indicator with map pin icon
- Notification bell (top-right)

**Quick Filters (Horizontal scroll):**
- Color-coded pill buttons with icons
- "Nearby," "Today," "Free," "Wheelchair Accessible," etc.
- Each 100px wide minimum

**Event Listings:**
- Card-based design with 16px corner radius
- Event image (16:9 ratio, 343px width)
- Accessibility tags row (colored pills with icons)
- Event title (H3), venue name, date/time
- Price badge (if applicable)
- "Book Now" button (Secondary color, full-width within card)
- 24px spacing between cards

**Section Headers:** "For You," "Nearby," "Popular" with "View All" links

### Search/Filter Page
**Search Bar:**
- Full-width, 56px height
- Magnifying glass icon left
- "Search events..." placeholder
- Voice search icon right (for accessibility)

**AI Chatbot Button:**
- Floating action button (FAB) in bottom-right
- Chat bubble icon with "Ask me anything" tooltip
- Opens overlay with conversational interface

**Filter Panel:**
- Expandable sections: Event Type, Price, Date, Accessibility Features
- Color-coded toggle chips for quick selection
- Large checkboxes for multi-select
- "Apply Filters" sticky button at bottom

### Event Detail Page
**Hero Section:**
- Large event image with gradient overlay
- Back button (top-left)
- Share/Save buttons (top-right)
- Accessibility badges row (overlaid at bottom of image)

**Content Section:**
- Event title (H1)
- Venue name with navigation icon
- Date/time with calendar icon
- Price (large, prominent)
- "Book Now" primary button (full-width, sticky at bottom)

**Tabs:** "Details," "Accessibility," "Reviews"
- Details: Description, organizer info
- Accessibility: Comprehensive accessibility features list with icons
- Reviews: User ratings focusing on accessibility experience

### Booking Flow
**Step 1 - Select Slot:**
- Calendar picker with available dates highlighted
- Time slot cards (2-column grid)
- Selected slot badge shows at bottom

**Step 2 - Payment:**
- Card input fields with clear labels
- Secure badge/SSL indicator
- Total price summary card
- "Complete Booking" primary button

**Step 3 - Group Chat Opt-in:**
- Card with preview of attendees count
- "Join group chat" toggle (default on)
- Skip option clearly visible

**Step 4 - Confirmation:**
- Success animation (checkmark)
- "Congratulations!" message (H1)
- Event summary card
- "Add to Calendar" secondary button
- "View Ticket" primary button
- Email confirmation notice

### Bottom Navigation (Tab Bar)
- 5 tabs: Home, Search, Calendar, Messages, Profile
- Icons with labels (always visible)
- 64px height for easy tapping
- Active state: Primary color with filled icon
- Inactive: Gray (70% opacity)

---

## Accessibility Features

### Visual
- Minimum 4.5:1 contrast ratios (7:1 for primary actions)
- Support for system font scaling
- Focus indicators on all interactive elements (2px primary color outline)

### Motor
- Large touch targets (minimum 48x48px)
- Generous spacing between interactive elements (minimum 8px)
- No time-based interactions

### Screen Readers
- Semantic HTML structure
- Alt text for all images describing accessibility features
- ARIA labels for icon-only buttons
- Announcement of booking status changes

### Color Independence
- All color-coded elements include icons AND text labels
- Never use color as the only indicator of information

---

## Images

### Hero Images
- Not applicable for mobile app (use event images in cards instead)

### Event Cards
- Each event card includes a feature image (16:9 aspect ratio)
- Images should showcase the venue/activity clearly
- Overlay accessibility badges on bottom-left of image

### Empty States
- Illustration + message for "No events found," "No bookings yet"
- Friendly, encouraging tone with clear CTAs

### Profile/Settings
- User avatar (circular, 80px diameter)
- Placeholder icon if no photo uploaded

---

## Animations

**Minimal and Purposeful Only:**
- Screen transitions: Slide left/right (300ms ease-in-out)
- Booking confirmation: Scale + fade checkmark (500ms)
- Loading: Subtle spinner on primary color
- Button press: Scale down to 0.95 (100ms)

**Avoid:** Parallax, auto-playing carousels, decorative animations that distract