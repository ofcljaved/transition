# View Transition Blog

A Next.js blog showcasing smooth view transitions from card to page using the experimental View Transition API. Experience seamless navigation between blog cards and detailed posts with beautiful animations.

## ✨ Features

- **Smooth View Transitions** - Seamless animations between card and page views using Next.js experimental API
- **Responsive Design** - Mobile-first design that adapts to all screen sizes
- **Semantic HTML** - Proper article tags, headings, and landmark navigation
- **Accessibility First** - ARIA labels, skip links, keyboard navigation, and screen reader support
- **Modern UI** - Clean design with hover states and focus indicators
- **Performance Optimized** - Static generation and optimized images

## 🎯 Live Demo

Experience the smooth view transitions in action:

Website: [https://transition-blog.vercel.app/](https://transition-blog.vercel.app/)

## 🏗️ Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout with comprehensive metadata
│   ├── page.tsx                # Homepage with blog card grid
│   ├── blog/
│   │   └── [id]/
│   │       ├── layout.tsx      # Blog post layout with navigation
│   │       └── page.tsx        # Individual blog post page
│   └── globals.css             # Global styles and Tailwind CSS
├── components/
│   ├── card.tsx                # Individual blog card component
│   ├── card-container.tsx      # Grid container for blog cards
│   └── blog.tsx                # Full blog post component
└── utils/
    └── constants.ts            # Blog data and TypeScript types
```

## 🚀 How It Works

### View Transition API
- Uses Next.js experimental `viewTransition` feature
- Smooth animations between card and page states
- **Key Insight**: View transitions require `inline-block` elements for proper slide-in effects
- Each element gets a unique transition name for coordinated animations

### Blog Card System
- **Card View**: Compact preview with image, title, description, and date
- **Page View**: Full article with enhanced layout and content
- **Shared Elements**: Title, date, and image maintain visual continuity during transitions

### Navigation Flow
1. User sees grid of blog cards on homepage
2. Clicking a card triggers view transition to detailed post
3. Smooth animation preserves visual context
4. Back navigation returns to card grid with reverse transition

## ♿ Accessibility Features

### Semantic Structure
- **Proper HTML5 Elements**: `<article>`, `<header>`, `<nav>`, `<main>`, `<time>`
- **Heading Hierarchy**: Logical H1 → H2 → H3 structure
- **Landmark Navigation**: Clear main content and navigation areas
- **List Semantics**: Proper `<ul>` and `<li>` for blog card grid

### ARIA Support
- **ARIA Labels**: Descriptive labels for interactive elements
- **ARIA Describedby**: Links content descriptions to their targets
- **ARIA Labelledby**: Associates headings with their content sections
- **Role Attributes**: Proper roles for navigation and content areas

### Keyboard & Screen Reader
- **Skip Links**: Quick navigation to main content
- **Focus Management**: Visible focus indicators and logical tab order
- **Screen Reader Support**: Proper content announcements and descriptions
- **Alternative Text**: Descriptive image alt text for all blog images

### Enhanced UX
- **Focus Rings**: Clear focus indicators for keyboard navigation
- **Hover States**: Visual feedback for interactive elements
- **Color Contrast**: Accessible color schemes throughout
- **Responsive Design**: Works on all device sizes

## 🛠️ Technical Implementation

### Next.js Configuration
```typescript
// next.config.ts
experimental: {
  viewTransition: true,
}
```

### View Transition Components
```tsx
import { unstable_ViewTransition as ViewTransition } from 'react'

<ViewTransition name={`blog-title-${id}`}>
  <h1>{blog.title}</h1>
</ViewTransition>
```

### TypeScript Types
```typescript
export type Blog = {
  id: string;
  title: string;
  description: string;
  image: string;
  date: string;
};
```

## 🎨 Design System

### Color Palette
- **Primary**: Blue tones for interactive elements
- **Neutral**: Gray scale for text and borders
- **Accent**: Subtle highlights for focus states

### Typography
- **Fonts**: Geist Sans (body) and Geist Mono (code)
- **Scale**: Responsive text sizing from mobile to desktop
- **Hierarchy**: Clear visual distinction between heading levels

### Spacing & Layout
- **Grid System**: CSS Grid for responsive layouts
- **Spacing Scale**: Consistent spacing using Tailwind's scale
- **Container**: Max-width containers for optimal reading experience

## 📱 Responsive Design

### Breakpoints
- **Mobile**: Single column layout with stacked elements
- **Tablet**: Two-column grid with side-by-side content
- **Desktop**: Full layout with enhanced spacing and typography

### Mobile Optimizations
- Touch-friendly button sizes
- Optimized image loading
- Simplified navigation patterns

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ or Bun
- Next.js 14+

### Installation
```bash
# Clone the repository
git clone https://github.com/yourusername/transition-blog.git
cd transition-blog

# Install dependencies
npm install
# or
bun install

# Run development server
npm run dev
# or
bun dev
```

### Environment Setup
```bash
# Copy environment variables
cp .env.example .env.local

# Update with your configuration
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## 🔧 Configuration

### View Transition API
The project uses Next.js experimental view transitions. Ensure your `next.config.ts` includes:

```typescript
experimental: {
  viewTransition: true,
}
```

### Image Optimization
Configured for external images from Picsum Photos:

```typescript
images: {
  remotePatterns: [{
    hostname: "picsum.photos",
  }],
}
```

## 📊 Performance

### Optimization Features
- **Static Generation**: Pre-built pages for fast loading
- **Image Optimization**: Next.js Image component with proper sizing
- **Code Splitting**: Automatic route-based code splitting
- **Font Optimization**: Google Fonts with display swap

### Lighthouse Scores
- **Performance**: 95+
- **Accessibility**: 100
- **Best Practices**: 100
- **SEO**: 100

## 🧪 Testing

### Accessibility Testing
- **axe-core**: Automated accessibility testing
- **Screen Reader**: NVDA and VoiceOver testing
- **Keyboard Navigation**: Full keyboard accessibility verification
- **Color Contrast**: WCAG AA compliance checking

### Browser Testing
- **Chrome**: Full view transition support
- **Firefox**: Graceful fallback
- **Safari**: Graceful fallback
- **Edge**: Full view transition support

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Deploy to Vercel
vercel --prod
```

### Other Platforms
- **Netlify**: Compatible with static export
- **AWS**: S3 + CloudFront setup
- **Docker**: Containerized deployment

## 🤝 Contributing

### Development Workflow
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test accessibility and performance
5. Submit a pull request

### Code Standards
- **TypeScript**: Strict type checking enabled
- **ESLint**: Code quality and consistency
- **Prettier**: Code formatting
- **Accessibility**: WCAG 2.1 AA compliance

## 📚 Learning Resources

### View Transitions
- [MDN View Transitions API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transitions_API)
- [Next.js Experimental Features](https://nextjs.org/docs/app/api-reference/next-config-js/experimental)
- [CSS View Transitions](https://web.dev/articles/view-transitions)

### Accessibility
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [ARIA Best Practices](https://www.w3.org/WAI/ARIA/apg/)
- [Web Accessibility Initiative](https://www.w3.org/WAI/)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Next.js Team** for the experimental View Transition API
- **Tailwind CSS** for the utility-first CSS framework
- **Geist Fonts** for the beautiful typography
- **Picsum Photos** for the sample images

---

Built with ❤️ using Next.js and modern web standards.
