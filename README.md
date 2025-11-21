# H-Management Frontend

A modern React frontend application built with Vite, TypeScript, and shadcn/ui for managing departments, projects, tasks, and notifications.

## 🚀 Tech Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + shadcn/ui
- **Routing**: React Router DOM
- **State Management**: TanStack Query
- **Forms**: React Hook Form + Zod
- **UI Components**: Radix UI + shadcn/ui
- **Icons**: Lucide React

## 📦 Installation

1. **Install dependencies**
   \`\`\`bash
   npm install
   # or
   bun install
   \`\`\`

2. **Environment Setup**
   Create a \`.env\` file in the root directory:
   \`\`\`env
   VITE_API_URL=http://localhost:5000/api
   VITE_BACKEND_URL=http://localhost:5000
   \`\`\`

## 🛠️ Available Scripts

- \`npm run dev\` - Start development server
- \`npm run build\` - Build for production
- \`npm run build:dev\` - Build for development
- \`npm run preview\` - Preview production build
- \`npm run lint\` - Run ESLint

## 🏗️ Project Structure

\`\`\`
src/
├── components/          # Reusable components
│   ├── ui/             # shadcn/ui components
│   ├── DashboardLayout.tsx
│   └── NavLink.tsx
├── contexts/           # React contexts
├── hooks/              # Custom hooks
├── lib/                # Utilities
├── pages/              # Page components
│   ├── Login.tsx
│   ├── Dashboard.tsx
│   ├── Departments.tsx
│   ├── Projects.tsx
│   ├── Tasks.tsx
│   ├── Notifications.tsx
│   └── NotFound.tsx
├── types/              # TypeScript definitions
├── App.tsx             # Main app component
└── main.tsx            # Entry point
\`\`\`

## 🎯 Features

- ✅ Authentication & protected routes
- ✅ Responsive dashboard layout
- ✅ Department management
- ✅ Project tracking
- ✅ Task assignment
- ✅ Notifications system
- ✅ Modern UI with dark mode support

## 🔌 Backend Integration

The frontend connects to your backend API using:

- Environment variables for API configuration
- React Query for data fetching and caching
- Protected routes with authentication context

## 🚀 Deployment

1. **Build the application**
   \`\`\`bash
   npm run build
   \`\`\`

2. **Deploy the \`dist\` folder** to your preferred hosting service:
   - Netlify
   - Vercel
   - AWS S3 + CloudFront
   - Any static hosting service

## 🐛 Troubleshooting

**Common issues:**
- Ensure backend is running before starting frontend
- Check environment variables are set correctly
- Clear browser cache if experiencing authentication issues
- Run \`npm run lint\` to check for code issues

## 📚 Documentation

- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [React Router](https://reactrouter.com/)

---
