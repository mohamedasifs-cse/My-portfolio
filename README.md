# Mohamed Asif S - Portfolio

> A modern, premium developer portfolio showcasing projects, skills, and achievements with a bold neon green aesthetic.

[![Build Status](https://img.shields.io/badge/build-passing-brightgreen)]() [![React](https://img.shields.io/badge/React-18.3.1-blue)]() [![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-blue)]() [![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.17-38bdf8)]()

## 🚀 Live Demo

🔗 **[View Live Portfolio](#)** _((https://asif-portfolio-007.vercel.app/#))_

## 📸 Preview

A modern portfolio featuring bold typography with "Build Digital Futures" headline, neon green (#00FF94) accents on pure black background, and professional profile integration.

## ✨ Features

- 🎨 **Modern Design** - Neon green on pure black theme
- 💼 **Professional Layout** - Two-column hero with profile integration  
- 📱 **Fully Responsive** - Optimized for all devices
- ⚡ **Smooth Animations** - Framer Motion-powered transitions
- 🎯 **Featured Projects** - Showcase of 6+ major projects
- 📊 **Skills Dashboard** - Categorized with animated progress bars
- 🏆 **Achievements** - 10+ certifications and hackathon participation
- 📧 **Contact Form** - Integrated contact section
- 🌓 **Dark Theme** - Eye-friendly dark mode
- ♿ **Accessible** - Semantic HTML and ARIA labels

## 🛠️ Built With

- **React 18.3** - UI library
- **TypeScript 5.8** - Type safety
- **Vite 5.4** - Build tool
- **Tailwind CSS 3.4** - Styling
- **Radix UI** - Accessible components
- **Lucide Icons** - Icon library

## 📋 Sections

1. **Hero** - Bold introduction with profile image
2. **About** - Personal introduction with highlights
3. **Education** - Academic background with timeline
4. **Skills** - Technical expertise with progress bars
5. **Projects** - Featured work with live demos
6. **Achievements** - Certifications and hackathons
7. **Contact** - Get in touch form

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ installed
- npm or yarn package manager

### Installation

```bash
# Clone the repository
git clone https://github.com/mohamedasifs-cse/My-portfolio.git

# Navigate to project directory
cd asif-s-digital-canvas-main

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
# Create optimized production build
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
asif-s-digital-canvas-main/
├── public/
│   ├── certificates/      # Certificate images/PDFs
│   ├── profile.jpg        # Profile image (⚠️ REPLACE THIS)
│   └── resume.pdf         # Resume PDF (⚠️ ADD THIS)
├── src/
│   ├── components/        # React components
│   │   ├── Navbar.tsx
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── EducationSection.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── AchievementsSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── Footer.tsx
│   │   └── ui/           # Reusable UI components
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utility functions
│   └── pages/            # Page components
├── REDESIGN_NOTES.md     # Design documentation
├── SETUP_INSTRUCTIONS.md # Setup guide
├── CHANGES_SUMMARY.md    # Detailed changes
├── FINAL_CHECKLIST.md    # Deployment checklist
└── LAYOUT_GUIDE.md       # Visual layout guide
```

## 🎨 Customization

### Update Colors

Edit `src/index.css`:

```css
--primary: 159 100% 50%;  /* Neon green */
--background: 0 0% 0%;     /* Black */
```

### Add Projects

Edit `src/components/ProjectsSection.tsx`:

```typescript
{
  title: "Your Project",
  description: "Description here",
  tech: ["React", "Node.js"],
  github: "https://github.com/...",
  demo: "https://...",
  featured: true
}
```

### Update Skills

Edit `src/components/SkillsSection.tsx` to add/modify skills and categories.

## ⚠️ Important Setup Steps

### 1. Add Your Profile Image
Replace `public/profile.jpg` with your professional photo:
- Format: JPG, PNG, or WebP
- Size: Minimum 800x800px
- Aspect Ratio: Square (1:1)

### 2. Add Your Resume
Add `public/resume.pdf` with your resume file

### 3. Update Contact Information
Verify all contact details in:
- `src/components/HeroSection.tsx`
- `src/components/ContactSection.tsx`
- `src/components/Footer.tsx`

## 📦 Deployment

### Netlify

1. Push code to GitHub
2. Connect repository to Netlify
3. Build command: `npm run build`
4. Publish directory: `dist`

### Vercel

1. Push code to GitHub
2. Import project in Vercel
3. Settings auto-detected
4. Deploy!

### GitHub Pages

```bash
npm install -D gh-pages
npm run build
npx gh-pages -d dist
```

## 🎓 About Me

**Mohamed Asif S**  
Software Developer | Full Stack Developer | AI/ML Enthusiast

- 🎓 B.E Computer Science Engineering @ Sri Eshwar College of Engineering (2024-2028)
- 💼 Open to internship and full-time opportunities
- 🌱 Learning: Advanced React patterns, System Design, AI/ML
- 📫 Email: mohamedasifs.cse@gmail.com
- 📞 Phone: +91 8778971677
- 📍 Location: Coimbatore, Tamil Nadu, India

## 🔗 Connect With Me

[![GitHub](https://img.shields.io/badge/GitHub-mohamedasifs--cse-black?logo=github)](https://github.com/mohamedasifs-cse)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-mohamed--asif--s-blue?logo=linkedin)](https://www.linkedin.com/in/mohamed-asif-s-cse-66aa6a333/)

## 📊 Featured Projects

1. **HealthGuard AI** - AI-powered healthcare platform with predictive diagnostics
2. **Patient Management System** - MERN stack medical records application
3. **Virtual Art Gallery** - Interactive 3D art showcase with immersive experience
4. **Smart Course Finder** - ML-based recommendation system for courses
5. **Trip Planner Chatbot** - AI-powered travel planning assistant
6. **Club Management System** - Full-featured membership management platform

## 🏆 Achievements

- 🎖️ **10+ Professional Certifications** (Udemy, IIT Bombay, SkillRack)
- 🏅 **Civilathon Hackathon** Participant (Titanium 2026 - India's Biggest Tech Fest)
- 📚 **144+ hours** of specialized technical training
- 💻 **Multiple full-stack projects** completed and deployed
- 🎯 **Strong academic performance** with focus on practical learning

## 🛠️ Technical Skills

### Programming Languages
Java, JavaScript/TypeScript, Python, C/C++

### Web Development
React.js, Node.js, Express, HTML5, CSS3, Tailwind CSS

### Databases & Tools
MongoDB, MySQL, Git, GitHub, REST APIs, Power BI

### Core Competencies
Data Structures & Algorithms, Problem Solving, System Design, Agile Methodology

## 📚 Documentation

- **[REDESIGN_NOTES.md](REDESIGN_NOTES.md)** - Complete redesign documentation
- **[SETUP_INSTRUCTIONS.md](SETUP_INSTRUCTIONS.md)** - Setup and customization guide
- **[CHANGES_SUMMARY.md](CHANGES_SUMMARY.md)** - Before/after comparison
- **[FINAL_CHECKLIST.md](FINAL_CHECKLIST.md)** - Deployment checklist
- **[LAYOUT_GUIDE.md](LAYOUT_GUIDE.md)** - Visual layout breakdown

## 🎨 Design System

### Colors
- **Primary**: #00FF94 (Neon Green)
- **Background**: #000000 (Pure Black)
- **Text**: #FFFFFF (White)
- **Muted**: #999999 (Gray)

### Typography
- **Headings**: Space Grotesk
- **Body**: Inter

### Key Features
- Text outline effect on "Digital"
- Animated progress bars with glow
- Hover lift effects on cards
- Smooth scroll behavior
- Mobile-optimized layouts

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Design inspiration from modern developer portfolios on Dribbble and Behance
- UI components from Radix UI and shadcn/ui
- Icons from Lucide React
- Fonts from Google Fonts (Space Grotesk, Inter)

## 📞 Support

If you have any questions or suggestions, feel free to:

- Open an issue on GitHub
- Send an email: mohamedasifs.cse@gmail.com
- Connect on LinkedIn

## 🚀 Deployment Status

✅ Build: Successful  
✅ Tests: Passing  
⚠️ Profile Image: Needs replacement  
⚠️ Resume PDF: Needs addition  

## 📈 Performance

- **Build Size**: ~440 KB (gzipped: ~130 KB)
- **Lighthouse Score**: Optimized for performance
- **Mobile-Friendly**: 100% responsive

---

**⭐ Star this repository if you found it helpful!**

Made with ❤️ by Mohamed Asif S using React, TypeScript, and Tailwind CSS

---

## 🎯 Quick Commands

```bash
# Development
npm run dev          # Start development server

# Production
npm run build        # Build for production
npm run preview      # Preview production build

# Code Quality
npm run lint         # Run ESLint

# Testing
npm run test         # Run tests
```

## 📊 Version History

- **v2.0.0** (Current) - Complete redesign with neon green theme
- **v1.0.0** - Initial portfolio release

---

**Last Updated**: June 2026  
**Status**: 🟢 Active Development
