# Food Delivery App - Features

## 🎨 Design Features

### Professional UI/UX
- **Modern Typography**: Bold headings with proper font weights and letter spacing
- **Gradient Colors**: Beautiful gradient backgrounds throughout the app
  - Home: Red-Orange gradient (`#FF6B6B` → `#FF8E53`)
  - Search: Purple gradient (`#667EEA` → `#764BA2`)
  - Orders: Amber gradient (`#F59E0B` → `#D97706`)
  - Profile: Purple gradient (`#667EEA` → `#764BA2`)
- **Smooth Shadows**: Elevated cards with subtle shadows for depth
- **Rounded Corners**: Modern 15-30px border radius on all cards

### Animation Features
- **React Native Reanimated 2**: Production-ready animations
- **FadeInDown**: Staggered fade-in animations for content loading
- **FadeInRight**: Slide-in animations for categories and menu items
- **FadeInLeft**: Slide-in animations for order cards
- **Spring Physics**: Natural bouncy animations with `springify()`
- **Interactive Press**: Scale animations on card press (0.95-1.0)
- **Delayed Entrance**: Sequential animations with custom delays

## 📱 Pages

### 1. Home Page (index.tsx)
**Features:**
- Personalized greeting header with notification badge
- Search bar placeholder
- Horizontal scrollable categories with gradient indicators
- Food items grid with:
  - Large emoji icons
  - Food name, description, price
  - Rating with star icon
  - Prep time and calories
  - Favorite heart button
  - Gradient "Add" button
- Filter by category functionality
- Press animations on food cards

**Gradient:** Red-Orange (`#FF6B6B` → `#FF8E53`)

### 2. Search Page (search.tsx)
**Features:**
- Working search input field
- Real-time search filtering
- Horizontal category filter chips
- Grid layout (2 columns) for compact view
- Results counter
- Empty state with emoji when no results
- Clear search button (X icon)
- Animated food cards with gradient add buttons

**Gradient:** Purple (`#667EEA` → `#764BA2`)

### 3. Orders Page (orders.tsx)
**Features:**
- Stats cards showing:
  - Delivered orders count
  - Processing orders count
  - Total spent amount
- Order history with:
  - Order ID and date
  - Status badges (Delivered/Processing/Cancelled)
  - Item list with emojis
  - Total amount
  - Reorder and Details buttons
- Color-coded status indicators:
  - Green for delivered
  - Amber for processing
  - Red for cancelled

**Gradient:** Amber (`#F59E0B` → `#D97706`)

### 4. Profile Page (profile.tsx)
**Features:**
- Profile header with:
  - Avatar with initial
  - Name and email
  - Gold membership badge
  - Edit button
- Stats grid showing:
  - Favorites count
  - Total orders
  - Loyalty points
- Account settings menu:
  - Edit Profile
  - Addresses
  - Payment Methods
- Preferences with toggles:
  - Push Notifications (Switch)
  - Dark Mode (Switch)
- Support menu:
  - Help Center
  - Contact Us
  - About
- Gradient logout button

**Gradient:** Purple (`#667EEA` → `#764BA2`)

## 🎯 Navigation

### Bottom Tab Bar
- 4 tabs with icons:
  - Home (house icon)
  - Search (search icon)
  - Orders (receipt icon)
  - Profile (person icon)
- Active tab: `#FF6B6B` red color
- Inactive tabs: `#999` gray
- Elevated tab bar with shadow
- 70px height with padding
- Custom font weight (600)

## 📊 Static Data

### Food Items (8 items)
- Pizza: Margherita, Pepperoni
- Burgers: Cheeseburger, Veggie Burger
- Sushi: Salmon Roll, Tuna Sashimi
- Desserts: Chocolate Cake
- Drinks: Iced Coffee

### Categories (6 categories)
- All
- Pizza
- Burger
- Sushi
- Dessert
- Drinks

### Orders (3 orders)
- Sample order history with different statuses
- Multiple items per order
- Date tracking

## 🛠 Technical Stack

- **Framework**: React Native with Expo Router
- **Navigation**: Expo Router with Tabs
- **Animations**: React Native Reanimated 2
- **Gradients**: expo-linear-gradient
- **Icons**: @expo/vector-icons (Ionicons)
- **TypeScript**: Full type safety
- **Styling**: StyleSheet API with dynamic styles

## 🚀 Running the App

```bash
# Install dependencies
npm install

# Start the app
npm start

# Run on specific platform
npm run ios
npm run android
npm run web
```

## 📝 Code Quality

- **TypeScript**: Fully typed interfaces for data
- **Component Reusability**: Reusable FoodCard and MenuButton components
- **Clean Architecture**: Separated data layer in constants folder
- **Performance**: Optimized with React Native Reanimated
- **Responsive**: Flexbox layouts that adapt to screen sizes
