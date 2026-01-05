# LoraTech Solutions Website

A modern, professional website for LoraTech Solutions - empowering academics and businesses with research mentorship, career development, and cutting-edge technology solutions.

## 🚀 Live Site

- **Production**: Will be deployed at https://loratechsolutions.com
- **Development**: http://localhost:3000

## 📋 Project Overview

LoraTech Solutions offers a hybrid business model combining:

### Academic Services
- **Research Mentor**: Expert guidance for academic research, paper writing, and publication
- **EduConnect Advantage**: LinkedIn optimization and professional networking
- **CareerPath Builder**: Career coaching, CV enhancement, and interview preparation
- **SkillSync Academy**: Professional skills training (Data Analytics, AI/ML, Python)
- **GlobalConnect Network**: International networking and conference support

### Tech Consulting
- **TechBridge Solutions**: Enterprise tech consulting (AI/ML, web development, digital transformation)

## 🛠️ Tech Stack

- **Framework**: Next.js 16.1.1 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom design system
- **Fonts**: Inter (sans-serif), Crimson Text (serif)
- **Deployment**: Vercel (recommended)

## 📁 Project Structure

```
loratechweb/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── page.tsx           # Homepage
│   │   ├── layout.tsx         # Root layout with Header/Footer
│   │   ├── globals.css        # Global styles & theme
│   │   ├── services/          # Service pages
│   │   │   ├── page.tsx      # Services overview
│   │   │   ├── research-mentor/
│   │   │   ├── educonnect/
│   │   │   ├── careerpath/
│   │   │   ├── skillsync/
│   │   │   ├── globalconnect/
│   │   │   └── techbridge/
│   │   ├── blog/              # Blog section
│   │   │   ├── page.tsx      # Blog index
│   │   │   └── [slug]/       # Individual blog posts
│   │   ├── about/             # About page
│   │   └── contact/           # Contact page with form
│   ├── components/
│   │   ├── layout/            # Header, Footer
│   │   └── ui/                # ButtonLink, ContactForm
│   ├── lib/
│   │   └── blog.ts           # Blog data & utilities
│   └── types/                 # TypeScript types (future)
├── public/                    # Static assets
├── package.json
└── tsconfig.json
```

## 🎨 Design System

### Brand Colors
- **Primary**: `#2563eb` (Professional Blue)
- **Secondary**: `#1e40af` (Dark Blue)
- **Accent**: `#60a5fa` (Light Blue)
- **Success**: `#10b981` (Green)

### Typography
- **Headings**: Crimson Text (serif)
- **Body**: Inter (sans-serif)

### Components
- **Buttons**: `.btn-primary`, `.btn-secondary`
- **Cards**: `.card` (rounded, shadow, padding)
- **Dark Mode**: Full support with CSS variables

## 🚦 Getting Started

### Prerequisites
- Node.js 18+ installed
- Git installed
- GitHub account

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/raghu6699/loratechweb.git
   cd loratechweb
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 📝 Content Management

### Adding New Blog Posts

1. **Update** `src/lib/blog.ts`:
   ```typescript
   export const blogPosts: BlogPost[] = [
     {
       slug: "your-post-slug",
       title: "Your Post Title",
       description: "Brief description...",
       date: "2026-01-15",
       author: "LoraTech Team",
       category: "Research",
       tags: ["AI", "Research"],
       coverImage: "/blog/your-image.svg",
       featured: false,
     },
     // ... existing posts
   ];
   ```

2. **Create content** in `src/app/blog/[slug]/page.tsx`:
   - Add a new content component function
   - Update the `getContent()` switch statement

### Modifying Services

Each service page is in `src/app/services/[service-name]/page.tsx`. Edit the respective file to update:
- Service description
- Features list
- Benefits
- Call-to-action

## 🔧 Configuration

### Environment Variables
Create `.env.local` for environment-specific settings:

```env
# Add your environment variables here
NEXT_PUBLIC_SITE_URL=https://loratechsolutions.com
```

### SEO Configuration
Update metadata in `src/app/layout.tsx` for global SEO settings.

## 🚀 Deployment

### Vercel (Recommended)

1. **Push to GitHub** (already done)
   ```bash
   git push origin master
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Configure project settings
   - Deploy!

3. **Custom Domain**
   - Add `loratechsolutions.com` in Vercel dashboard
   - Update DNS settings with your domain provider

### Alternative: Other Platforms
- **Netlify**: Connect GitHub repo and deploy
- **AWS Amplify**: Import from GitHub
- **Self-hosted**: Build and deploy to your server

## 📧 Contact Information

- **Email**: loratechsolutions@gmail.com
- **Phone**: +91 (861) 853-2085
- **Website**: https://loratechsolutions.com

## 🤝 Contributing

This is a private project for LoraTech Solutions. For updates or changes, contact the development team.

## 📄 License

© 2026 LoraTech Solutions. All Rights Reserved.

## 🔄 Version History

### v1.0.0 (2026-01-05)
- ✅ Initial release
- ✅ Homepage with hero and services overview
- ✅ 6 service detail pages
- ✅ Blog section with 3 articles
- ✅ About page with company history
- ✅ Contact page with form
- ✅ Full dark mode support
- ✅ Mobile-responsive design
- ✅ SEO optimization

## 🛠️ Development Notes

### Next.js 16 Features Used
- **App Router**: Modern routing with layouts
- **Server Components**: Default server rendering
- **Turbopack**: Fast development builds
- **TypeScript**: Type safety throughout

### Best Practices
- ✅ Semantic HTML for accessibility
- ✅ Mobile-first responsive design
- ✅ SEO-friendly metadata
- ✅ Fast page loads with static generation
- ✅ Clean, maintainable code structure

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [Vercel Deployment](https://vercel.com/docs)

---

**Built with ❤️ by LoraTech Solutions Team**
