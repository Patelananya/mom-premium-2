# Mom Premium - Premium Medicine E-Commerce Platform

A premium medicine e-commerce website built with React (Vite) featuring localStorage-based data management. This platform focuses on high-cost and specialty medicines, similar to mrmed.in.

## 🎨 Design Features

- **Primary Color**: #00a99d (Teal)
- **Secondary Color**: #d5ece9 (Light Teal)
- **Clean, minimal, medical-grade UI**
- **Modern typography and soft shadows**
- **Fully responsive design** (mobile + desktop)

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 📁 Project Structure

```
src/
├── components/          # Reusable components
│   ├── Header.jsx      # Navigation header with cart count
│   ├── Footer.jsx      # Footer component
│   └── MedicineCard.jsx # Medicine card component
├── pages/              # Page components
│   ├── Home.jsx        # Home page with hero and featured medicines
│   ├── Medicines.jsx   # Medicines listing with filters
│   ├── MedicineDetails.jsx # Individual medicine details
│   ├── Cart.jsx        # Shopping cart
│   ├── Checkout.jsx    # Checkout form and order confirmation
│   └── Admin.jsx       # Admin panel for managing medicines
├── utils/
│   └── storage.js      # localStorage utilities
├── App.jsx             # Main app component with routing
├── main.jsx            # Entry point
└── index.css           # Global styles
```

## 🧩 Features

### Home Page
- Hero section with tagline
- "Why Choose Us" section
- Featured premium medicines grid

### Medicines Page
- Complete medicine listing
- Search functionality
- Filters:
  - Category
  - Price (Low → High, High → Low)
  - Prescription Required
- Responsive grid layout

### Medicine Details Page
- Full medicine information
- Image display
- Description and composition
- Prescription required badge
- Quantity selector
- Add to cart functionality

### Cart Page
- List of selected medicines
- Quantity controls (increase/decrease)
- Individual item removal
- Order summary with totals
- Proceed to checkout

### Checkout Page
- Shipping details form
- Optional prescription upload
- Order summary
- Order confirmation

### Admin Page
- Add new medicines
- Edit existing medicines
- Delete medicines
- View all medicines in grid layout

## 💾 Data Storage

All data is stored in localStorage using the following keys:
- `mom_premium_medicines` - Medicine catalog
- `mom_premium_cart` - Shopping cart
- `mom_premium_orders` - Order history

### Sample Data

The app automatically initializes with 10 sample premium medicines on first load, including:
- Oncology medicines (Imatinib, Trastuzumab, Rituximab, etc.)
- Rheumatology medicines (Adalimumab, Infliximab, etc.)
- Endocrinology medicines (Insulin Glargine)

## 🛣️ Routes

- `/` - Home page
- `/medicines` - All medicines with filters
- `/medicine/:id` - Medicine details
- `/cart` - Shopping cart
- `/checkout` - Checkout and order placement
- `/admin` - Admin panel

## 🎯 Key Features

- ✅ No backend required - all data in localStorage
- ✅ Cart persists on page refresh
- ✅ Admin can add/edit/delete medicines
- ✅ Responsive design for all screen sizes
- ✅ Premium UI with smooth animations
- ✅ Search and filter functionality
- ✅ Order management system

## 🔧 Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router DOM** - Routing
- **localStorage** - Data persistence
- **CSS3** - Styling with custom properties

## 📝 Notes

- This is a frontend-only application
- All data is stored in browser localStorage
- Data persists across sessions but is browser-specific
- Ready to be connected to a MERN backend in the future
- Sample images use Unsplash placeholders

## 🚀 Future Enhancements

- Connect to MERN backend
- User authentication
- Payment gateway integration
- Order tracking
- Email notifications
- Prescription verification system
- Advanced search and filters
- Medicine reviews and ratings

## 📄 License

This project is created for demonstration purposes.

