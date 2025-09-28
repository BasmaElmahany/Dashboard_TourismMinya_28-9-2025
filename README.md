# Minya Tourism Angular Admin Dashboard

A comprehensive admin dashboard for managing tourism content in Minya, Egypt, built with Angular 17 and Material Design.

## 🎯 Overview

This Angular admin dashboard provides a complete content management system for the Minya Tourism platform. It features Egyptian heritage design, modern UI components, and comprehensive CRUD operations for managing tourist attractions, hotels, restaurants, events, itineraries, and blog posts.

## ✨ Features

### Core Functionality
- **Dashboard Analytics**: Real-time statistics, charts, and performance metrics
- **Content Management**: Full CRUD operations for all tourism content types
- **Advanced Filtering**: Search, sort, and filter capabilities across all data
- **Bulk Operations**: Select and manage multiple items simultaneously
- **Data Export/Import**: JSON-based data backup and restore functionality

### User Interface
- **Egyptian Heritage Design**: Nile blue, golden sand, and terracotta color scheme
- **Responsive Layout**: Optimized for desktop, tablet, and mobile devices
- **Material Design**: Angular Material components with custom theming
- **Modern Tables**: Sortable, paginated data tables with advanced features
- **Grid/List Views**: Toggle between different data presentation modes

### Technical Features
- **Angular 17**: Latest Angular framework with standalone components
- **TypeScript**: Full type safety and modern JavaScript features
- **RxJS**: Reactive programming for data management
- **Local Storage**: Client-side data persistence
- **Service Architecture**: Clean separation of concerns with dedicated services

## 🏗️ Architecture

### Project Structure
```
src/
├── app/
│   ├── components/
│   │   ├── layout/           # Header, sidebar, navigation
│   │   ├── dashboard/        # Analytics and overview
│   │   ├── attractions/      # Attractions management
│   │   ├── hotels/          # Hotels management
│   │   ├── restaurants/     # Restaurants management
│   │   ├── events/          # Events management
│   │   ├── itineraries/     # Itineraries management
│   │   ├── blog/            # Blog management
│   │   ├── settings/        # System settings
│   │   └── shared/          # Reusable components
│   ├── services/            # Data services and API layer
│   ├── models/              # TypeScript interfaces and types
│   └── app.module.ts        # Main application module
├── assets/                  # Images and static resources
└── styles.scss             # Global styles and theming
```

### Data Models
- **Attraction**: Tourist sites with historical and cultural information
- **Hotel**: Accommodation listings with amenities and pricing
- **Restaurant**: Dining establishments with cuisine and menu details
- **Event**: Cultural events and activities with scheduling
- **Itinerary**: Multi-day travel packages and tour plans
- **BlogPost**: Articles and content with publishing workflow

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm
- Angular CLI 17+
- Modern web browser

### Installation
1. **Clone or extract the project**
   ```bash
   cd minya-tourism-angular-admin
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```

4. **Open in browser**
   Navigate to `http://localhost:4200`

### Build for Production
```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## 📊 Dashboard Features

### Analytics Overview
- **Statistics Cards**: Key metrics for all content types
- **Performance Charts**: Visual data representation
- **Recent Activity**: Latest updates and changes
- **Quick Actions**: Shortcuts to common tasks

### Content Management
- **Attractions Manager**: Historical sites, museums, and cultural landmarks
- **Hotels Manager**: Accommodation listings with detailed information
- **Restaurants Manager**: Dining options with cuisine and pricing
- **Events Manager**: Cultural events and activities scheduling
- **Itineraries Manager**: Travel packages and tour planning
- **Blog Manager**: Content creation and publishing workflow

### Advanced Features
- **Search & Filter**: Real-time filtering across all content
- **Bulk Operations**: Multi-select actions for efficiency
- **Data Export**: JSON export for backup and analysis
- **Responsive Design**: Optimized for all device sizes

## 🎨 Design System

### Color Palette
- **Nile Blue** (`#1A365D`): Primary brand color representing the Nile River
- **Golden Sand** (`#D4A574`): Accent color reflecting desert heritage
- **Terracotta** (`#B85450`): Secondary accent for pottery and crafts
- **Papyrus** (`#F7F5F3`): Light background color

### Typography
- **Primary Font**: Inter (Google Fonts)
- **Icon Font**: Material Icons
- **Font Awesome**: Additional icons for enhanced UI

### Components
- **Cards**: Elevated surfaces with shadow and hover effects
- **Tables**: Sortable, paginated data presentation
- **Forms**: Material Design input fields and controls
- **Buttons**: Consistent styling with hover states
- **Navigation**: Responsive sidebar and header layout

## 🔧 Configuration

### Environment Setup
The application uses local storage for data persistence. No external API configuration is required for basic functionality.

### Customization
- **Colors**: Modify CSS variables in `src/styles.scss`
- **Layout**: Adjust component templates and styles
- **Data Models**: Extend interfaces in `src/app/models/`
- **Services**: Add new endpoints in `src/app/services/`

## 📱 Responsive Design

The dashboard is fully responsive and optimized for:
- **Desktop**: Full-featured layout with sidebar navigation
- **Tablet**: Collapsible sidebar with touch-friendly controls
- **Mobile**: Drawer navigation with optimized content layout

## 🔒 Security Considerations

- **Input Validation**: Form validation and data sanitization
- **Type Safety**: TypeScript interfaces for data integrity
- **Local Storage**: Client-side data with no external dependencies
- **Component Isolation**: Modular architecture for maintainability

## 🚀 Deployment

### Static Hosting
The built application can be deployed to any static hosting service:
- **Netlify**: Drag and drop the `dist/` folder
- **Vercel**: Connect GitHub repository for automatic deployment
- **AWS S3**: Upload build files to S3 bucket with static hosting
- **Traditional Web Server**: Serve files from any HTTP server

### Build Optimization
- **Tree Shaking**: Unused code elimination
- **Minification**: Compressed JavaScript and CSS
- **Lazy Loading**: Route-based code splitting
- **Asset Optimization**: Compressed images and fonts

## 🤝 Contributing

### Development Guidelines
1. Follow Angular style guide and best practices
2. Use TypeScript for all new code
3. Maintain consistent component structure
4. Add proper documentation for new features
5. Test responsive design across devices

### Code Structure
- **Components**: Single responsibility principle
- **Services**: Centralized data management
- **Models**: Strong typing with interfaces
- **Styles**: SCSS with BEM methodology

## 📄 License

This project is licensed under the ISC License - see the package.json file for details.

## 🙏 Acknowledgments

- **Angular Team**: For the excellent framework and Material Design
- **Egyptian Tourism Authority**: For inspiration and cultural authenticity
- **Minya Governorate**: For the rich historical and cultural heritage
- **Open Source Community**: For the tools and libraries that made this possible

---

**Built with ❤️ for Minya Tourism**

*Showcasing the ancient treasures and modern hospitality of Minya, Egypt*
