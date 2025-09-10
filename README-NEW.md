# DemoApp - Loan Management Dashboard

A modern, responsive React application for managing loan applications with a clean, intuitive interface built using ShadCN UI components.

## 🚀 Features

- **Responsive Design**: Clean 3-column layout on desktop, stacked on mobile
- **Real-time Pipeline Management**: Track borrowers through New, In Review, and Approved stages
- **AI-Powered Insights**: Explainable AI flags and risk signals
- **Interactive Workflow**: Visual onboarding process tracking
- **Broker Dashboard**: Comprehensive broker statistics and contact tools
- **Modern UI**: Built with ShadCN UI components and Tailwind CSS

## 🔧 Technical Stack

- **Frontend Framework**: React 19.1 with functional components
- **Styling**: Tailwind CSS 4.1 + ShadCN UI components
- **State Management**: Zustand for global state
- **Type Safety**: TypeScript with strict mode
- **Icons**: Lucide Icons (integrated with ShadCN UI)
- **Form Handling**: React Hook Form + Zod validation
- **Testing**: Playwright for E2E testing
- **Build Tool**: Vite 7.1

## 📦 Installation

```bash
# Clone the repository
git clone <repository-url>
cd avaier

# Install dependencies
npm install

# Start development server
npm run dev
```

## 🎯 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run test         # Run Playwright tests
npm run test:ui      # Run tests with UI
npm run test:report  # Show test reports
```

## 🏗️ Project Structure

```
src/
├── components/
│   ├── ui/              # ShadCN UI components
│   ├── layout/          # Layout components (Header, Layout)
│   ├── borrower/        # Borrower-related components
│   └── broker/          # Broker-related components
├── pages/               # Page components
├── store/               # Zustand store
├── services/            # API services (currently mocked)
├── types/               # TypeScript interfaces
└── lib/                 # Utilities
api/                     # API documentation and mock data
tests/                   # Playwright E2E tests
```

## 🧩 Component Architecture

### Key Components

- **`BorrowerPipeline`**: Left panel with tabs and borrower cards
- **`BorrowerDetails`**: Center panel with detailed borrower information
- **`BrokerOverview`**: Right panel with broker stats and workflow
- **`Layout`**: Main page layout wrapper with header

### Data Flow

1. **State Management**: Zustand store manages global application state
2. **API Layer**: Mock services simulate backend API calls
3. **Component Communication**: Props and global state for data sharing
4. **Type Safety**: TypeScript interfaces ensure data integrity

## 📱 Responsive Behavior

- **Desktop (≥1024px)**: 3-column grid layout
- **Tablet/Mobile (<1024px)**: Stacked single-column layout
- **Component Adaptation**: Buttons, tabs, and content adapt to screen size

## 🧪 Testing

The application includes comprehensive E2E tests using Playwright:

```bash
# Run all tests
npm run test

# Run tests with interactive UI
npm run test:ui

# View test results
npm run test:report
```

### Test Coverage

- ✅ Dashboard layout and navigation
- ✅ Borrower selection and pipeline tabs
- ✅ AI explainability section expansion
- ✅ Action button functionality
- ✅ Broker information display
- ✅ Onboarding workflow visualization
- ✅ AI assistant toggle functionality

## 🔌 API Integration

Currently uses mock API services located in `/src/services/api.ts`. To integrate with a real backend:

1. Replace mock functions with actual HTTP calls
2. Update base URL configuration
3. Add authentication headers
4. Handle real error responses

See `/api/readme.md` for detailed API documentation.

## 🎨 Design System

The application follows a consistent design system:

- **Colors**: Primary blue, semantic colors for status indicators
- **Typography**: System fonts with clear hierarchy
- **Spacing**: Consistent padding and margins using Tailwind utilities
- **Components**: ShadCN UI for consistent, accessible components
- **Icons**: Lucide icons throughout the interface

## ✅ Acceptance Criteria

- [x] Pipeline tabs update borrower list and active profile
- [x] AI Explainability section renders flags and is collapsible
- [x] "Escalate to Credit Committee" button is conditionally enabled
- [x] Responsive layout across all screen sizes
- [x] Consistent UI spacing and alignment using Tailwind classes
- [x] Modern, clean, and sleek design
- [x] Industry best practices implementation
- [x] ShadCN UI components exclusively used

## 🚀 Deployment

```bash
# Build for production
npm run build

# Preview production build locally
npm run preview
```

The built files will be in the `dist/` directory, ready for deployment to any static hosting service.

## 📄 License

This project is private and proprietary.

---

Built with ❤️ using React, TypeScript, and ShadCN UI
