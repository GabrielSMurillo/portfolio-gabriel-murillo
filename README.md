# Gabriel Murillo - Portfolio

A modern, performant, and responsive portfolio website built with Next.js 15, React 19, TypeScript, and TailwindCSS. This project demonstrates full-stack development best practices, optimized for performance, accessibility, and SEO.

## 🚀 Features

### Core Features
- **Modern Tech Stack**: Next.js 15 App Router, React 19, TypeScript, TailwindCSS
- **Responsive Design**: Mobile-first approach with smooth animations
- **Dark Mode**: System preference detection with manual toggle
- **SEO Optimized**: Complete metadata, JSON-LD structured data, sitemap
- **Performance**: Optimized images, code splitting, lazy loading
- **Accessibility**: ARIA labels, keyboard navigation, reduced motion support

### Advanced Features
- **Search & Filtering**: Real-time project search with category and technology filters
- **Contact Form**: Functional contact form with email integration (Resend)
- **Error Boundaries**: Graceful error handling with recovery options
- **Loading States**: Skeleton components and loading indicators
- **Type Safety**: Strict TypeScript with comprehensive type definitions
- **Performance Optimizations**: React.memo, useMemo, useCallback patterns

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 15 (App Router)
- **UI**: React 19, TypeScript
- **Styling**: TailwindCSS, Framer Motion
- **Components**: Radix UI, Lucide React
- **State Management**: React Hooks (useState, useEffect, custom hooks)

### Backend & API
- **API Routes**: Next.js API routes
- **Validation**: Zod schemas
- **Email**: Resend (contact form)
- **Database**: Prisma (optional)

### Development Tools
- **Code Quality**: ESLint, Prettier, Husky, lint-staged
- **Testing**: Jest, React Testing Library
- **Build Tools**: Next.js optimizations
- **CI/CD**: GitHub Actions ready

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── ErrorBoundary.tsx  # Error handling
│   ├── portfolio/         # Portfolio sections
│   └── ui/               # Reusable UI components
├── hooks/                # Custom React hooks
├── types/                # TypeScript type definitions
├── utils/                # Utility functions
├── data/                 # Static data
└── styles/               # Additional styles
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/gabrielmurillo/portfolio.git
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Configure environment variables:
```env
# Optional: Email configuration for contact form
RESEND_API_KEY=your_resend_api_key
CONTACT_EMAIL=your.email@example.com

# Optional: Site configuration
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix linting issues
- `npm run format` - Format code with Prettier
- `npm run type-check` - Check TypeScript types
- `npm run test` - Run tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Generate test coverage report

## 🧪 Testing

The project includes a comprehensive testing setup with Jest and React Testing Library:

```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

Test files should be placed alongside components with `.test.tsx` or `.spec.tsx` extensions.

## 📏 Code Quality

### ESLint & Prettier
The project uses ESLint and Prettier for consistent code formatting:

```bash
# Check and fix linting issues
npm run lint:fix

# Format code
npm run format
```

### Pre-commit Hooks
Husky and lint-staged are configured to run automatically before commits:

- ESLint checks and fixes
- Prettier formatting
- TypeScript type checking

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Configure environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Other Platforms
```bash
# Build the project
npm run build

# Start the production server
npm start
```

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file with the following variables:

```env
# Email service (optional)
RESEND_API_KEY=your_resend_api_key
CONTACT_EMAIL=contact@example.com

# Site configuration
NEXT_PUBLIC_SITE_URL=https://yourdomain.com

# Analytics (optional)
NEXT_PUBLIC_GA_ID=your_google_analytics_id
```

### Contact Form Setup
To enable the contact form:

1. Sign up for a [Resend](https://resend.com) account
2. Get your API key and verify your domain
3. Add the environment variables above
4. Update the `from` address in `src/app/api/contact/route.ts`

## 🎨 Customization

### Theme Customization
Edit `tailwind.config.ts` to customize colors, fonts, and design tokens.

### Content Updates
- Update personal info in `src/data/personal.ts`
- Modify projects in `src/data/projects.ts`
- Update skills in `src/data/skills.ts`
- Edit experience in `src/data/experience.ts`

### Adding New Sections
1. Create components in `src/components/portfolio/`
2. Import and add to `src/app/page.tsx`
3. Update navigation in `src/utils/constants.ts`

## 🌟 Performance Features

- **Optimized Images**: Next.js Image component with proper sizing
- **Code Splitting**: Automatic route-based code splitting
- **Tree Shaking**: Unused code elimination
- **Caching**: Proper HTTP caching headers
- **Bundle Optimization**: Package import optimization

## ♿ Accessibility Features

- **ARIA Labels**: Comprehensive ARIA labeling
- **Keyboard Navigation**: Full keyboard accessibility
- **Screen Reader Support**: Semantic HTML and proper heading structure
- **Reduced Motion**: Respects user's motion preferences
- **Focus Management**: Proper focus handling

## 📱 SEO Optimization

- **Meta Tags**: Complete OpenGraph and Twitter Card tags
- **Structured Data**: JSON-LD for rich search results
- **Sitemap**: Automatic sitemap generation
- **Robots.txt**: Search engine optimization
- **Semantic HTML**: Proper HTML5 semantic structure

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Contact

- **Portfolio**: [https://gabrielmurillo.dev](https://gabrielmurillo.dev)
- **Email**: contact@gabrielmurillo.dev
- **LinkedIn**: [linkedin.com/in/gabrielmurillo](https://linkedin.com/in/gabrielmurillo)
- **GitHub**: [github.com/gabrielmurillo](https://github.com/gabrielmurillo)

---

Made with ❤️ by Gabriel Murillo