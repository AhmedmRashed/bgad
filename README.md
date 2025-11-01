# Begad Crafts Hub

A modern, responsive web application for Begad Crafts Hub - a specialized platform for furniture, woodwork, and aluminum manufacturing using advanced technologies like CNC.

---

## ✨ Features

- **Custom Design Services**: Tailored furniture and interior solutions based on client requirements
- **Advanced CNC Technology**: High-precision manufacturing using computer numerical control
- **Material Integration**: Combines aluminum and wood in modern designs
- **Responsive Design**: Optimized for all devices and screen sizes
- **Multi-language Support**: Includes language context for internationalization
- **Modern UI/UX**: Clean, professional interface with smooth animations

---

## 🛠️ Technology Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui component library
- **Icons**: Lucide React
- **Language Support**: React Context API for internationalization
- **Development Tools**: 
  - ESLint for code linting
  - PostCSS for CSS processing
  - TypeScript for type safety

---

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm, yarn, or bun package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd begad-crafts-hub
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   bun install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   bun dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
# or
yarn build
# or
bun build
```

### Preview Production Build

```bash
npm run preview
# or
yarn preview
# or
bun preview
```

---

## 📁 Project Structure

```
src/
├── assets/           # Static assets (images, icons)
├── components/       # Reusable React components
│   ├── ui/          # shadcn/ui components
│   ├── Features.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── Navbar.tsx
│   └── ProductsPreview.tsx
├── contexts/         # React Context providers
│   └── LanguageContext.tsx
├── hooks/           # Custom React hooks
│   ├── use-mobile.tsx
│   └── use-toast.ts
├── lib/             # Utility functions
│   └── utils.ts
├── pages/           # Application pages
│   ├── About.tsx
│   ├── Contact.tsx
│   ├── Dressing.tsx
│   ├── Index.tsx
│   ├── Kitchens.tsx
│   └── NotFound.tsx
├── App.tsx          # Main application component
├── App.css          # Application styles
├── index.css        # Global styles
├── main.tsx         # Application entry point
└── vite-env.d.ts    # Vite type definitions
```

---

## 🎨 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

---

## 🔧 Configuration

### Tailwind CSS
The project uses Tailwind CSS with a custom configuration in `tailwind.config.ts`. Customize your design system by modifying the configuration file.

### TypeScript
TypeScript configuration is provided in `tsconfig.json` with strict type checking enabled.

### Vite
Build tool configuration is in `vite.config.ts` with optimized settings for React and TypeScript.

---

## 🌟 Key Components

- **Hero**: Main landing section with company introduction
- **Navbar**: Responsive navigation with mobile support
- **ProductsPreview**: Showcase of main product categories
- **Features**: Highlight key capabilities and advantages
- **Footer**: Company information and links
- **Pages**: Individual pages for different sections (About, Contact, etc.)

---

## 📱 Responsive Design

The application is fully responsive and optimized for:
- Desktop computers
- Tablets
- Mobile devices

---

## 🔗 Related Projects

This project uses the following external libraries:
- [shadcn/ui](https://ui.shadcn.com/) - High-quality React components
- [Lucide React](https://lucide.dev/) - Beautiful icons
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework

---

## 📄 License

This project is proprietary software owned by Begad Crafts Hub.

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📞 Contact

For questions, support, or business inquiries, please contact Begad Crafts Hub through the contact page in the application.

---

**Built with ❤️ using modern web technologies**
