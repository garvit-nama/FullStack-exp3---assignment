# Multi-Page Website

A simple, elegant multi-page website built with React and Vite featuring smooth navigation and responsive design.

## Features

✨ **Key Features:**
- Multi-page navigation using React Router v7
- Responsive design that works on desktop and mobile devices
- Smooth page transitions with fade-in animations
- Modern gradient-based UI with purple theme
- Fast development experience with Vite HMR
- Clean, semantic HTML structure

## Tech Stack

- **React** 19.1.1 - UI library
- **React Router DOM** 7.13.0 - Client-side routing
- **Vite** 7.1.2 - Build tool and dev server
- **CSS3** - Modern styling with animations and media queries
- **ESLint** - Code quality and consistency

## Project Structure

```
src/
├── App.jsx          # Main app component with routing
├── App.css          # Global and component styles
├── main.jsx         # React entry point
├── index.css        # Base styles
page/
├── Home.jsx         # Home page
├── About.jsx        # About page
└── Contact.jsx      # Contact page (in App.jsx)
```

## Pages

1. **Home** (`/`) - Welcome page with main landing content
2. **About** (`/about`) - Information about the site
3. **Contact** (`/contact`) - Contact page

## Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to the URL shown in the terminal (typically `http://localhost:5173`)

## Available Scripts

- `npm run dev` - Start development server with HMR
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint to check code quality

## Styling

The website features:
- **Gradient Background**: Purple to violet gradient theme
- **Sticky Navigation**: Navigation bar stays at top while scrolling
- **Animations**: Smooth fade-in transitions and hover effects
- **Mobile Responsive**: Optimized layouts for all screen sizes
- **Accessible Colors**: High contrast for better readability

## Browser Support

Works on all modern browsers:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

## Development

For development with hot module replacement (HMR):
```bash
npm run dev
```

The app will automatically reload when you make changes to your files.

## Building for Production

```bash
npm run build
```

Generates an optimized build in the `dist/` directory ready for deployment.

## Screenshots
![alt text](image.png)
![alt text](image-1.png)
![alt text](image-2.png)

## License

Open source project
