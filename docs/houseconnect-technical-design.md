# HouseConnect - Technical Product Design Document

## App Structure

### Core Screens
1. **Onboarding Flow**
   - Welcome/Splash Screen
   - Role Selection (Tenant/Agent/Owner)
   - Account Setup
   - Profile Creation
   - Verification Process

2. **Authentication**
   - Login Screen
   - Registration Screen
   - Password Reset
   - Phone/Email Verification

3. **Main Application**
   - Home Feed
   - Property Search & Discovery
   - Property Details
   - Apartment Details
   - Roommate Matching
   - Chat & Messaging
   - Profile Management
   - My Properties Management
   - Facility Management
   - Notifications

4. **Role-Specific Dashboards**
   - Agent Dashboard
   - Owner Dashboard
   - Admin Panel

5. **Supporting Screens**
   - Settings
   - Help & Support
   - Legal/Terms
   - Payment Integration

---

## Screen Wireframe Descriptions

### 1. Onboarding Flow

#### Welcome/Splash Screen
**Layout:**
- Full-screen purple gradient background (purple to pink gradients)
- Centered HouseConnect logo with purple accents
- Animated floating property icons with purple highlights
- Bottom action area with purple primary buttons

**Components:**
- Large logo with subtle purple animation
- Tagline: "Connect. Live. Thrive."
- "Get Started" primary button (purple gradient, rounded, elevated)
- "Already have an account?" link in purple accent

**Behaviors:**
- Auto-advance after 3 seconds or user tap
- Smooth fade transitions
- Floating icons gentle movement

#### Role Selection Screen
**Layout:**
- Header with back button and progress indicator
- Three large role cards in vertical stack
- Footer with continue button

**Components:**
- Role cards with icons, titles, descriptions
- Radio button selection
- Animated card highlighting on selection
- Progress bar (step 1 of 4)

**Behaviors:**
- Card selection with smooth animation
- Continue button enables after selection
- Role-specific onboarding flow branches

### 2. Home Feed

#### Layout Structure
**Header:**
- HouseConnect logo (left)
- Location selector with dropdown
- Notification bell with badge
- Profile avatar (right)

**Body:**
- Sticky tab navigation (Properties, Roommates, Facilities)
- Content area with infinite scroll
- Floating action button (bottom right)

**Footer:**
- Bottom navigation (5 tabs: Discover, Add, Recs, Chats, Mine)

#### Components
- **Property Cards:** Image carousel, price, location, quick stats, heart icon
- **Roommate Cards:** Profile photo, name, age, interests tags, compatibility score
- **Facility Cards:** Service type, provider info, rating, book button
- **Safe Mode Toggle:** Floating pill at top of feed
- **Filter Chips:** Horizontal scrollable filter options

#### Behaviors
- Pull-to-refresh on feed
- Infinite scroll loading
- Card tap → detail view
- Heart tap → save/unsave animation
- Safe Mode toggle → content filtering
- Swipe left/right on roommate cards → like/pass

### 3. Property Search & Discovery

#### Layout
**Header:**
- Search bar with location and filters
- Map/List toggle button
- Filter button with badge count

**Body (List View):**
- Property cards in vertical list
- Sticky filter chips
- Load more on scroll

**Body (Map View):**
- Full-screen map with property pins
- Bottom sheet with property preview
- Cluster markers for multiple properties

#### Components
- **Search Bar:** Auto-complete, recent searches, voice input
- **Filter Modal:** Price range, property type, amenities, distance
- **Property Pins:** Color-coded by price range
- **Bottom Sheet:** Draggable, property preview cards

#### Behaviors
- Real-time search suggestions
- Map pin clustering/expansion
- Bottom sheet drag interactions
- Filter application with smooth transitions

### 4. Property Details

#### Layout
**Header:**
- Image carousel with indicators
- Back button and share/save icons
- Floating price tag

**Body:**
- Property info section
- Amenities grid
- Location map
- Reviews section
- Similar properties
- Contact/Book section

#### Components
- **Image Carousel:** Full-width, swipeable, zoom capability
- **Info Cards:** Price, size, type, availability
- **Amenities Grid:** Icon + label pairs
- **Review Cards:** User avatar, rating, comment, date
- **Action Buttons:** Contact Agent, Schedule Tour, Apply

#### Behaviors
- Image carousel with smooth transitions
- Expandable description text
- Map interaction (zoom, pan)
- Review pagination
- Contact form modal

### 5. Apartment Details (Public View)

#### Layout Structure
**Hero Media Gallery:**
- High-impact media carousel with professional presentation
- Price and status badges with gradient overlay
- Thumbnail navigation (desktop) and swipe gestures (mobile)
- Media count indicator and current index display

**Content Sections:**
- Property information and specifications
- Amenities showcase with icons
- Location map integration
- Manager contact information
- Similar properties recommendations

#### Components
**Enhanced Media Gallery:**
- Support for photos, videos, and 360° tours
- Smooth transitions and loading states
- Keyboard navigation (←/→ arrows)
- Touch-friendly swipe gestures
- Graceful fallback images

**Property Information:**
- Detailed specifications with clear typography
- Amenities grid with visual icons
- Interactive location map
- Manager profile with verification badges
- Contact and booking actions

#### Behaviors
- Smooth carousel transitions
- Responsive image loading
- Interactive map functionality
- Contact form modals
- Social sharing capabilities

### 6. Chat & Messaging

#### Layout
**Header:**
- Back button
- Contact name and status
- Video call, voice call, info buttons

**Body:**
- Message list with timestamps
- Message input area
- Attachment options

#### Components
- **Message Bubbles:** Sent (right, blue), received (left, gray)
- **Timestamp Labels:** Grouped by time periods
- **Input Bar:** Text field, emoji, attachment, send buttons
- **Attachment Modal:** Camera, gallery, documents, location

#### Behaviors
- Auto-scroll to latest message
- Typing indicators
- Message status indicators (sent, delivered, read)
- Image/document preview

### 7. Facility Management

#### Layout
**Header:**
- Service category tabs
- Search bar
- Filter button

**Body:**
- Service provider cards
- Request history
- Quick actions

#### Components
- **Service Cards:** Provider photo, name, rating, services, price range
- **Request Cards:** Service type, date, status, provider info
- **Quick Action Buttons:** Emergency repair, cleaning, maintenance
- **Booking Modal:** Service selection, date/time picker, notes

#### Behaviors
- Category filtering
- Service booking flow
- Request status tracking
- Provider rating system

### 8. My Properties Management

#### Layout Structure
**Header:**
- HouseConnect logo (left)
- Property selector with dropdown
- Notification bell with badge
- Profile avatar (right)

**Body:**
- Sticky tab navigation (Overview, Tenants, Revenue, Reminders, Broadcasts)
- Content area with infinite scroll
- Floating action button (bottom right)

**Footer:**
- Bottom navigation (5 tabs: Discover, Add, Recs, Chats, Mine)

#### Components
- **Property Cards:** Image carousel, price, location, quick stats, heart icon
- **Roommate Cards:** Profile photo, name, age, interests tags, compatibility score
- **Facility Cards:** Service type, provider info, rating, book button
- **Safe Mode Toggle:** Floating pill at top of feed
- **Filter Chips:** Horizontal scrollable filter options

#### Behaviors
- Pull-to-refresh on feed
- Infinite scroll loading
- Card tap → detail view
- Heart tap → save/unsave animation
- Safe Mode toggle → content filtering
- Swipe left/right on roommate cards → like/pass

---

## Navigation Flow

### Primary Navigation (Bottom Tabs)
1. **Discover** → Feed with properties, roommates, facilities
2. **Add** → Create listings (apartments/roommate search)
3. **Recs** → Personalized recommendations
4. **Chats** → Message conversations
5. **Mine** → Profile and My Properties (dropup menu)

### Mine Dropup Navigation
- **My Profile** → Personal profile and settings
- **My Properties** → Property management dashboard

### Secondary Navigation
**Desktop Sidebar:**
- Discover
- Add Listing
- My Properties
- Recommendations
- Chats
- Profile

**Deep Links:** Property details, apartment details, roommate profiles, chat conversations
**Modal Overlays:** Filters, booking forms, image viewers, property management tools

### User Flow Examples
1. **Property Management:** Mine → My Properties → Property Details → Tenant Management
2. **Property Search:** Discover → Apartment Details → Contact Manager → Schedule Viewing
3. **Roommate Matching:** Discover → Swipe Cards → Match → Chat
4. **Listing Creation:** Add → Property Type → Property Details → Manager Setup → Publish

---

## User Roles & Views

### All Users (Universal Access)
- **My Properties Dashboard:** Complete property management suite
- **Tenant Management:** Active tenant tracking and communication
- **Revenue Reporting:** Financial analytics and payment tracking
- **Maintenance Coordination:** Service provider management
- **Broadcast Messaging:** Tenant communication tools

### Tenant View
- **Home Feed:** Properties, roommates, facilities
- **Profile:** Personal info, preferences, verification status
- **Property Management:** Can manage owned properties with manager designation

### Agent View
- **Professional Dashboard:** Enhanced property listings and analytics
- **Verification Badge:** "Verified Agent" status display
- **Advanced Tools:** Bulk upload, lead management, performance metrics

### Owner View
- **Privacy Protection:** Owner information never publicly displayed
- **Manager Designation:** Required manager assignment for public listings
- **Property Control:** Full property management capabilities

### Admin View
- **Control Panel:** User management, content moderation, system settings
- **Analytics:** Platform usage, revenue metrics, user behavior
- **Tools:** Verification management, dispute resolution

---

## Interaction Patterns

### Property Management Interface
- **Card-Based Layout:** Property cards with interactive elements
- **Tab Navigation:** Smooth transitions between management sections
- **Modal Workflows:** Property editing, tenant management, broadcast creation
- **Quick Actions:** Floating action buttons and sidebar shortcuts

### Media Gallery Interactions
- **Swipe Gestures:** Touch-friendly navigation on mobile
- **Keyboard Navigation:** Arrow key support on desktop
- **Thumbnail Previews:** Hover states and click navigation
- **Media Type Indicators:** Visual cues for photos, videos, 360° tours

### Responsive Navigation
- **Desktop:** Fixed sidebar with hover states
- **Mobile:** Bottom navigation with dropup menus
- **Tablet:** Adaptive layout with optimized touch targets

---

## Visual Style

### Enhanced Color Palette
**Primary Colors:**
- Deep Purple: #7C3AED (primary actions, CTAs, gradients)
- Vibrant Pink: #EC4899 (accent color, gradient combinations)
- Clean White: #FFFFFF (backgrounds, cards)
- Charcoal: #2D3748 (text, icons)

**Secondary Colors:**
- Light Purple: #A855F7 (hover states, secondary actions)
- Purple Gradient: from-purple-600 to-pink-600 (hero sections, headings)
- Blue-Purple: from-blue-500 to-purple-600 (secondary gradients)
- Soft Purple: #F3E8FF (light backgrounds, cards)

**Interactive States:**
- Hover: Purple scaling (1.02x) with enhanced purple shadow
- Active: Slight scale down (0.98x) with deeper purple shift
- Focus: Purple accent border with accessibility compliance

### Modern Typography System
**Primary Font:** Inter (optimized for readability across devices)
**Responsive Hierarchy:**
- H1: clamp(24px, 4vw, 32px), Bold (page titles)
- H2: clamp(20px, 3vw, 24px), SemiBold (section headers)
- H3: clamp(18px, 2.5vw, 20px), Medium (card titles)
- Body: clamp(14px, 2vw, 16px), Regular (main content)
- Caption: clamp(12px, 1.5vw, 14px), Regular (metadata)

### Enhanced Component Styling
**Cards:**
- Rounded corners (12px radius)
- Subtle shadows with hover enhancement
- Smooth transitions (200ms ease-in-out)
- Responsive padding and margins

**Buttons:**
- Minimum 44px touch targets
- Hover scaling and color transitions
- Loading states with spinners
- Disabled states with reduced opacity

**Interactive Elements:**
- Ripple effects on mobile
- Hover states on desktop
- Focus indicators for accessibility
- Smooth state transitions

### Advanced Animation System
**Micro-interactions:**
- Button press feedback (scale and haptic)
- Card hover effects (lift and shadow)
- Loading states with skeleton screens
- Success animations (checkmarks, confetti)
- Toast notifications with slide-in effects

**Page Transitions:**
- Smooth slide animations between screens
- Modal overlays with backdrop blur
- Tab switching with fade/slide combinations
- Parallax scrolling effects

**Performance Optimizations:**
- All animations under 300ms
- GPU-accelerated transforms
- Reduced motion support
- Mobile-optimized interactions

### Accessibility Enhancements
**WCAG AA Compliance:**
- Minimum 4.5:1 contrast ratios
- 44px minimum touch targets
- Keyboard navigation support
- Screen reader compatibility

**Responsive Design:**
- Mobile-first approach
- Breakpoints: 480px, 768px, 1024px, 1200px
- Flexible layouts with CSS Grid and Flexbox
- Touch-friendly interactions

**Motion Sensitivity:**
- Reduced motion media queries
- Alternative static states
- User preference detection

---

## Technical Implementation Notes

### Enhanced State Management
- Property management state persistence
- Media gallery state synchronization
- Tab navigation state management
- User preference caching

### Performance Optimizations
- Image lazy loading with intersection observer
- Virtual scrolling for large property lists
- Media gallery optimization with preloading
- Skeleton loading states for perceived performance

### Advanced Accessibility
- ARIA labels and roles throughout
- Keyboard navigation patterns
- Screen reader announcements
- High contrast mode support
- Reduced motion preferences

### Modern Platform Features
- Progressive Web App capabilities
- Offline functionality for core features
- Push notifications for property updates
- Camera integration for property photos
- Location services for property mapping
- Touch gestures and haptic feedback

This updated technical design document reflects the current state of HouseConnect with modern property management capabilities, enhanced user experience patterns, and comprehensive accessibility features that provide a professional, polished platform for all users.
