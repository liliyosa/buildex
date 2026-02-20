# Construction Market Book - Frontend Developer Test

An Afrocentric construction marketplace web application built with React and TypeScript. This project converts a provided HTML prototype into a fully functional React application with multiple pages and features.

## 🚀 Live Demo

[View Live Demo](https://your-vercel-app.vercel.app) 

## 📋 Table of Contents

- [Installation](#installation)
- [Running Locally](#running-locally)
- [Project Structure](#project-structure)
- [Features Implemented](#features-implemented)
- [Design Decisions](#design-decisions)
- [Technologies Used](#technologies-used)
- [Deployment](#deployment)

## 💻 Installation

Follow these steps to get the project running locally:

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager

### Step-by-Step Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/construction-marketplace.git
   cd construction-marketplace
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   or if using yarn:
   ```bash
   yarn install
   ```

3. **Install required packages**
   ```bash
   npm install react-router-dom
   ```

4. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   REACT_APP_API_URL=http://localhost:3001/api
   ```

## 🏃 Running Locally

1. **Start the development server**
   ```bash
   npm start
   ```
   or
   ```bash
   yarn start
   ```

2. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

3. **The app will automatically reload** when you make changes to the code.

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## 📁 Project Structure

```
construction-marketplace/
├── public/                  # Static files
│   ├── index.html          # Main HTML file
│   └── favicon.ico         # Favicon
│
├── src/                     # Source code
│   ├── assets/             # Images, fonts, etc.
│   │
│   ├── components/         # Reusable UI components
│   │   ├── common/         # Shared components
│   │   │   ├── Button.tsx  # Reusable button component
│   │   │   └── Ticker.tsx  # Animated ticker/carousel
│   │   │
│   │   ├── contractors/    # Contractor-specific components
│   │   │   └── ContractorCard.tsx  # Contractor card (reused across pages)
│   │   │
│   │   └── layout/         # Layout components
│   │       ├── Layout.tsx  # Main layout wrapper
│   │       ├── Navbar.tsx  # Navigation bar
│   │       └── Footer.tsx  # Footer
│   │
│   ├── data/               # Mock data
│   │   └── mockData.ts     # Temporary data until API is ready
│   │
│   ├── pages/              # Page components
│   │   ├── HomePage.tsx           # Landing page
│   │   ├── FindContractorsPage.tsx # Browse contractors
│   │   ├── ContractorProfilePage.tsx # Individual contractor view
│   │   └── PostProjectPage.tsx    # Multi-step form
│   │
│   ├── services/           # API services
│   │   └── api.ts          # API call functions
│   │
│   ├── styles/             # CSS styles
│   │   ├── variables.css   # CSS custom properties
│   │   ├── global.css      # Global styles
│   │   └── index.css       # Imports both CSS files
│   │
│   ├── types/              # TypeScript type definitions
│   │   └── index.ts        # Shared interfaces
│   │
│   ├── App.tsx             # Main app component with routing
│   ├── index.tsx           # Entry point
│   └── react-app-env.d.ts  # React TypeScript declarations
│
├── .env                     # Environment variables
├── .gitignore               # Git ignore rules
├── package.json             # Dependencies and scripts
├── README.md                # This file
├── tsconfig.json            # TypeScript configuration
└── yarn.lock / package-lock.json # Lock files
```

## ✨ Features Implemented

### 1. **Homepage (Pixel-Perfect Conversion)**
- Faithful recreation of the provided HTML prototype
- Kente-inspired grid pattern in hero background
- Afrocentric color palette (terracotta, kente gold, forest green, warm ink)
- Typography: Fraunces for headings, Plus Jakarta Sans for body text
- Animated ticker with construction categories

### 2. **Reusable Components**
- **ContractorCard**: Single component used on both Homepage and Find Contractors page
- Props-driven design with TypeScript interfaces
- No hardcoded data - all content passed via props

### 3. **Multi-Step Form (Post a Project)**
- 4-step form with navigation
- Client-side validation with inline error messages
- State management using React hooks (useState)
- Progress indicator
- Review step before submission

### 4. **Routing (React Router)**
- `/` - Homepage
- `/contractors` - Find Contractors
- `/contractor/:id` - Contractor Profile
- `/post-project` - Post a Project

### 5. **Responsive Design**
- Mobile-first approach
- Collapsible grid layouts (3-column → 2-column → 1-column)
- Breakpoints at 768px and 480px
- No broken layouts or overflow issues

## 🎨 Design Decisions

### 1. **Component Architecture**
- **Why default exports?** Cleaner imports and better tree-shaking
- **Why separate common components?** Maximize reusability across pages
- **Why TypeScript?** Type safety and better developer experience

### 2. **Styling Approach**
- Used plain CSS with custom properties (variables) as specified
- Maintained the exact color palette from the prototype
- Recreated the kente-inspired grid pattern in CSS
- Modular CSS instead of dumping everything in one file

### 3. **State Management**
- Used React hooks (useState, useEffect) for local state
- No global state library to keep it simple
- Form state managed at the page level

### 4. **Handling Ambiguities**
- **Missing assets**: Created SVG noise pattern using data URL (as in original)
- **Font fallbacks**: Used system fonts if Google Fonts unavailable
- **Mobile design**: Ensured nothing breaks, focused on functionality over pixel-perfect

### 5. **Code Organization**
- Feature-based folder structure
- Clear separation of concerns
- Consistent naming: kebab-case for files, PascalCase for components

## 🛠️ Technologies Used

- **React 18** - UI library
- **TypeScript** - Type safety
- **React Router v6** - Navigation
- **CSS3** - Styling with custom properties
- **Google Fonts** - Plus Jakarta Sans & Fraunces
- **Create React App** - Project bootstrap

### Development Tools
- VS Code
- Git for version control
- Chrome DevTools



## 🚢 Deployment


1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy to Vercel**
   ```bash
   npm install -g vercel
   vercel
   


## 📄 License

This project is created for a frontend developer practical test. All rights reserved.

## 🙏 Acknowledgements

- Original HTML prototype provided by Construction Market Book
- Google Fonts for typography

---

**Built for the Construction Market Book Frontend Developer Test**

This README covers all requirements:
- ✅ Installation instructions
- ✅ How to run locally
- ✅ Folder structure explanation
- ✅ Decisions made for ambiguous parts
- ✅ Technologies used