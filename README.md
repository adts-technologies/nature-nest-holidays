# Nature Nest Holidays - Kashmir Tour and Travel Website

A professional and visually appealing website for Nature Nest Holidays, a tour and travel agency based in Kashmir. The website showcases the natural beauty and adventure opportunities in Kashmir, focusing on services like trekking, sightseeing, family tours, honeymoon packages, and custom travel experiences.

## Features

- Modern, responsive design with warm earthy tones (green, orange, beige)
- Showcase of Kashmir tour packages and destinations
- User-friendly navigation and intuitive interfaces
- Interactive contact forms and booking options
- Testimonials and reviews section
- Image galleries of Kashmir's scenic landscapes

## Technologies Used
Askery
- [Next.js 15](https://nextjs.org/) - React framework for building the application
- [TypeScript](https://www.typescriptlang.org/) - For type-safe code
- [Tailwind CSS](https://tailwindcss.com/) - For styling
- [React Icons](https://react-icons.github.io/react-icons/) - For UI icons
- [Framer Motion](https://www.framer.com/motion/) - For animations
- [Swiper](https://swiperjs.com/) - For image sliders and carousels

## Getting Started

### Prerequisites

- Node.js 18.17.0 or later
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/nature-nest-holidays.git
cd nature-nest-holidays
```

2. Install dependencies
```bash
npm install
# or
yarn install
```

3. Run the development server
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
nature-nest-holidays/
├── src/
│   ├── app/               # App router pages
│   │   ├── cards/         # Card components
│   │   ├── home/          # Home page specific components
│   │   └── layout/        # Layout components (Header, Footer)
│   ├── utils/             # Utility functions
├── public/                # Static assets
│   ├── images/            # Images used throughout the site
├── tailwind.config.mjs    # Tailwind CSS configuration
└── next.config.mjs        # Next.js configuration
```

## Customization

- Colors and theme: Edit the CSS variables in `src/app/globals.css`
- Content: Update the content in the respective page files under `src/app/`
- Images: Replace placeholder images in the `public/images/` directory with actual images

## Deployment

This project can be deployed on any platform that supports Next.js applications, such as Vercel, Netlify, or a traditional hosting provider.

```bash
# Build for production
npm run build
# or
yarn build
```

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgements

- Design inspiration from [Lucid Kashmir Travels](https://lucidkashmirtravels.com/)
- Images sourced from [Unsplash](https://unsplash.com/) (in a real implementation, replaced with actual Kashmir images)
