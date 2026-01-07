# Doctor Portfolio Website - React Version

A modern, minimal, and responsive portfolio website for a doctor built with React. Features a unique dashboard-style layout with clean cards, subtle animations, and interactive sections.

## Features

- **Dashboard-style Layout**: Card-based modules with interconnected design
- **Responsive Design**: Fully responsive for desktop, tablet, and mobile
- **Interactive Components**: 
  - Appointment booking modal
  - Testimonials carousel
  - Expandable treatment cards
  - FAQ accordion
  - Online consultation options
- **Accessibility**: ARIA labels, semantic HTML, keyboard navigation
- **SEO Optimized**: Meta tags, Open Graph, Schema.org markup
- **Performance**: Optimized for fast loading

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

This serves the production build locally for testing.

## Project Structure

```
doctor-template2/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── components/         # React components
│   │   ├── Navbar.js
│   │   ├── DashboardHome.js
│   │   ├── Specialties.js
│   │   ├── Treatments.js
│   │   ├── Achievements.js
│   │   ├── Research.js
│   │   ├── Testimonials.js
│   │   ├── Locations.js
│   │   ├── FAQs.js
│   │   ├── Contact.js
│   │   ├── Footer.js
│   │   ├── AppointmentModal.js
│   │   └── Toast.js
│   ├── context/            # React Context providers
│   │   ├── ToastContext.js
│   │   └── ModalContext.js
│   ├── styles/             # Component-specific CSS
│   │   ├── navbar.css
│   │   ├── dashboard.css
│   │   ├── sections.css
│   │   └── ...
│   ├── App.js              # Main App component
│   ├── App.css             # Main stylesheet imports
│   ├── index.js            # Entry point
│   └── index.css           # Base styles
├── package.json
└── README.md
```

## Customization

### Updating Doctor Information

Edit the data in the respective components:
- `DashboardHome.js` - Profile information
- `Specialties.js` - Medical specialties
- `Treatments.js` - Treatment services
- `Achievements.js` - Awards and achievements
- `Research.js` - Publications
- `Locations.js` - Clinic locations

### Styling

All styles are organized in `src/styles/`. The color scheme is defined in `src/index.css` using CSS variables:

```css
:root {
    --primary-color: #4A90E2;
    --primary-dark: #357ABD;
    --accent-color: #E8F4F8;
    /* ... */
}
```

### Connecting Forms

Currently, forms simulate API calls. To connect to a backend:

1. Update `AppointmentModal.js` and `Contact.js`
2. Replace the `setTimeout` simulation with actual API calls
3. Update the `handleSubmit` functions

## Available Scripts

- `npm run dev` - Runs the app in development mode with Vite
- `npm run build` - Builds the app for production
- `npm run preview` - Preview the production build locally

## Technologies Used

- React 18
- Vite 5 (build tool)
- React Context API (for state management)
- CSS3 with CSS Variables
- Semantic HTML5
- SVG Icons

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available for personal and commercial use.

## Support

For issues or questions, please open an issue on the repository.

