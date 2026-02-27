# Frontend Structure - Rouppa

## 📁 Organization

```
/
├── pages/                                  # Application pages
│   ├── home/
│   │   ├── index.tsx                       # Home Page
│   │   └── components/
│   │       ├── HeroSection.tsx
│   │       └── FeaturedProducts.tsx
│   │
│   ├── auth/                               # Authentication
│   │   ├── login/
│   │   │   ├── index.tsx
│   │   │   └── components/
│   │   │       └── LoginForm.tsx
│   │   └── register/
│   │       ├── index.tsx
│   │       └── components/
│   │           └── RegisterForm.tsx
│   │
│   ├── profile/
│   │   ├── index.tsx
│   │   └── components/
│   │       ├── ProfileHeader.tsx
│   │       └── ProfileForm.tsx
│   │
│   ├── catalog/
│   │   ├── index.tsx
│   │   └── components/
│   │       ├── ProductGrid.tsx
│   │       └── FilterSidebar.tsx
│   │
│   ├── product/
│   │   ├── index.tsx
│   │   └── components/
│   │       ├── ProductGallery.tsx
│   │       ├── ProductInfo.tsx
│   │       └── ProductReviews.tsx
│   │
│   ├── cart/
│   │   ├── index.tsx
│   │   └── components/
│   │       ├── CartItem.tsx
│   │       └── CartSummary.tsx
│   │
│   ├── checkout/
│   │   ├── index.tsx
│   │   └── components/
│   │       ├── CheckoutForm.tsx
│   │       └── OrderSummary.tsx
│   │
│   ├── history/
│   │   ├── index.tsx
│   │   └── components/
│   │       └── OrderCard.tsx
│   │
│   ├── dashboard/
│   │   ├── index.tsx
│   │   └── components/
│   │       ├── SalesChart.tsx
│   │       └── StatsCards.tsx
│   │
│   ├── admin/
│   │   ├── users/
│   │   │   ├── index.tsx
│   │   │   └── components/
│   │   │       └── UsersTable.tsx
│   │   ├── products/
│   │   │   ├── index.tsx
│   │   │   └── components/
│   │   │       └── ProductsTable.tsx
│   │   ├── reports/
│   │   │   ├── index.tsx
│   │   │   └── components/
│   │   │       └── ReportsCharts.tsx
│   │   └── settings/
│   │       ├── index.tsx
│   │       └── components/
│   │           └── SettingsForm.tsx
│   │
│   └── errors/
│       ├── 404/
│       │   └── index.tsx
│       └── 500/
│           └── index.tsx
│
├── components/                             # Global reusable components
│   ├── ui/                                 # UI components (shadcn)
│   │   └── ... (various components)
│   │
│   ├── figma/                              # Figma components (protected)
│   │   └── ImageWithFallback.tsx
│   │
│   ├── common/                             # Common global components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Sidebar.tsx
│   │   └── ProductCard.tsx
│   │
│   ├── modals/                             # Global modals
│   │   ├── OrderConfirmation.tsx
│   │   ├── SupportChat.tsx
│   │   └── Notifications.tsx
│   │
│   └── feedback/                           # Feedback components
│       ├── SuccessAlert.tsx
│       ├── ErrorAlert.tsx
│       ├── ConfirmationAlert.tsx
│       ├── Loading.tsx
│       └── EmptyState.tsx
│
├── styles/
│   └── globals.css
│
└── App.tsx
```

## 📋 Organization

### `/pages/`
Each page has its own folder with:
- `index.tsx` - Main page component
- `components/` - Page-specific components

### `/components/`
Global reusable components organized by function:
- **ui/** - shadcn components (already existing)
- **figma/** - Figma components (protected)
- **common/** - Common global components (Header, Footer, ProductCard, etc)
- **modals/** - Modals that can be used across multiple pages
- **feedback/** - Alerts, loading and visual states

## 🎯 Benefits

✅ Clear separation between page-specific and global components
✅ Easy to find components related to each page
✅ Scalable and organized structure
✅ Reusable components easily accessible
