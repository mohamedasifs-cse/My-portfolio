# Setup Instructions

## 🖼️ Add Your Profile Image

### Step 1: Prepare Your Image
Your uploaded profile photo needs to be saved in the project. Follow these steps:

1. Save the profile image you provided (the one with gray jacket)
2. Name it: `profile.jpg`
3. Place it in: `asif-s-digital-canvas-main/public/profile.jpg`

### Image Requirements
- **Format**: JPG, PNG, or WebP
- **Recommended Size**: 800x800px or larger
- **Aspect Ratio**: Square (1:1)
- **Quality**: High resolution for best results

### Current Status
📍 A placeholder file exists at `public/profile.jpg` - replace it with your actual image.

## 📄 Add Your Resume

### Step 1: Prepare Your Resume
1. Create or export your resume as a PDF
2. Name it: `resume.pdf`
3. Place it in: `asif-s-digital-canvas-main/public/resume.pdf`

### Resume Tips
- Keep it updated with latest skills and projects
- Use a clean, professional format
- Include contact information
- Highlight relevant experience and education
- Keep it to 1-2 pages

## 🚀 Running the Project

### Install Dependencies (if not done)
```bash
cd asif-s-digital-canvas-main
npm install
```

### Start Development Server
```bash
npm run dev
```
Then open: http://localhost:5173

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 🎨 Customization Options

### Change Colors
Edit `src/index.css` to modify colors:
```css
--primary: 159 100% 50%;  /* Neon green */
--background: 0 0% 0%;     /* Black */
```

### Update Personal Info
Edit these files to update your information:
- `src/components/HeroSection.tsx` - Hero content
- `src/components/AboutSection.tsx` - About details
- `src/components/ContactSection.tsx` - Contact info
- `src/components/ProjectsSection.tsx` - Projects list

### Add More Projects
Edit `src/components/ProjectsSection.tsx` and add to the `projects` array:
```typescript
{
  title: "Project Name",
  description: "Description here",
  tech: ["React", "Node.js"],
  github: "https://github.com/...",
  demo: "https://...",
  featured: true, // optional
}
```

### Add More Skills
Edit `src/components/SkillsSection.tsx` and add to `skillCategories`:
```typescript
{
  category: "New Category",
  skills: [
    { name: "Skill Name", level: 85 },
  ],
}
```

## 🌐 Deployment

### Netlify (Recommended)
1. Push code to GitHub
2. Connect repository to Netlify
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy!

The `_redirects` file is already configured for SPA routing.

### Vercel
1. Push code to GitHub
2. Import project in Vercel
3. Auto-detected settings work perfectly
4. Deploy!

### GitHub Pages
1. Install gh-pages: `npm install -D gh-pages`
2. Add to package.json scripts:
   ```json
   "deploy": "npm run build && gh-pages -d dist"
   ```
3. Run: `npm run deploy`

## 🔍 Testing Checklist

Before deploying, check:
- [ ] Profile image displays correctly
- [ ] All links work (GitHub, LinkedIn, Email)
- [ ] Resume downloads properly
- [ ] Contact form works
- [ ] All sections visible
- [ ] Responsive on mobile
- [ ] Animations smooth
- [ ] No console errors

## 📱 Mobile Testing

Test on:
- [ ] iPhone (Safari)
- [ ] Android (Chrome)
- [ ] Tablet view
- [ ] Different screen sizes

## 🐛 Troubleshooting

### Profile Image Not Showing
- Check file exists at `public/profile.jpg`
- Try clearing browser cache
- Verify image format is correct

### Build Errors
```bash
# Clean and rebuild
rm -rf node_modules dist
npm install
npm run build
```

### Port Already in Use
```bash
# Change port in package.json or use
npm run dev -- --port 3000
```

## 📞 Support

If you encounter issues:
1. Check browser console for errors
2. Verify all files are in correct locations
3. Ensure Node.js version is 16+ (`node --version`)
4. Try fresh install (`rm -rf node_modules && npm install`)

## ✅ Quick Verification

After adding your image and resume:
```bash
# Check files exist
ls public/profile.jpg
ls public/resume.pdf

# Start dev server
npm run dev

# Open browser and verify:
# - Profile image in hero section
# - Resume download button works
# - All sections load correctly
```

## 🎯 Final Steps Before Production

1. ✅ Add profile image
2. ✅ Add resume PDF
3. ✅ Update any project links
4. ✅ Test all sections
5. ✅ Check mobile responsiveness
6. ✅ Verify all social links
7. ✅ Run production build
8. ✅ Deploy to hosting platform

Your portfolio is ready to impress recruiters! 🚀
