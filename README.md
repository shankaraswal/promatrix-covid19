# COVID-19 Donation Platform

A React-based web application designed to facilitate donation collection and distribution during the COVID-19 pandemic. The platform enables citizens to donate essential items and coordinates pickup/delivery services to help communities in need.

## Project Overview

This application serves as a digital platform connecting donors with those in need during crisis situations. It features a user-friendly interface for donation management, location-based services, and community coordination.

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Frontend (React SPA)                     │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐  │
│  │    Home     │  │   Pickup    │  │   Common Components │  │
│  │             │  │             │  │                     │  │
│  │ • Features  │  │ • Address   │  │ • Header/Footer     │  │
│  │ • Items     │  │ • Location  │  │ • Navigation        │  │
│  │ • Sponsors  │  │ • Mobile    │  │ • Masthead          │  │
│  │ • DonateBar │  │ • Confirm   │  │                     │  │
│  └─────────────┘  └─────────────┘  └─────────────────────┘  │
├─────────────────────────────────────────────────────────────┤
│                    React Router (SPA Routing)               │
├─────────────────────────────────────────────────────────────┤
│                    Static Assets & Styling                  │
└─────────────────────────────────────────────────────────────┘
```

## Quick Start

### Using Docker (Recommended)

```bash
# Start the application
make start

# View logs
make logs

# Stop the application
make stop
```

### Using npm (requires Node.js 16 or legacy OpenSSL)

```bash
# Install dependencies
npm install

# Start development server
export NODE_OPTIONS="--openssl-legacy-provider"
npm start
```

## Available Make Commands

- `make start` - Start the application with Docker
- `make stop` - Stop all containers
- `make logs` - View application logs
- `make shell` - Open shell in container
- `make test` - Run tests
- `make build` - Build Docker image
- `make clean` - Clean up containers and images
- `make help` - Show all available commands

## Project Structure

```
src/
├── Components/
│   ├── Common/          # Shared components
│   │   ├── Header.js    # Site header with navigation
│   │   ├── Footer.js    # Site footer
│   │   ├── Navigation.js # Main navigation menu
│   │   └── Masthead.js  # Banner/hero section
│   ├── Home/            # Home page components
│   │   ├── Home.js      # Main home page
│   │   ├── Features.js  # How we work section
│   │   ├── Items.js     # Donation items grid
│   │   ├── Sponsors.js  # Sponsors section
│   │   └── DonateBar.js # Call-to-action button
│   └── Pickup/          # Donation pickup flow
│       ├── Pickup.js    # Main pickup page
│       ├── Address.js   # Address collection
│       ├── Location.js  # Location services
│       ├── Mobile.js    # Mobile verification
│       └── Confirm.js   # Confirmation page
├── Assets/              # Images and static files
└── App.js              # Main application component
```

## Technology Stack

- **Frontend Framework**: React 16.13.1
- **Routing**: React Router 5.1.2
- **Styling**: CSS3 + Bootstrap (via CDN)
- **Build Tool**: Create React App 3.4.1
- **Development**: Docker + Node.js 16
- **Package Manager**: npm

## Features

### Current Features
- **Responsive Design**: Mobile-friendly interface
- **Single Page Application**: Fast navigation with React Router
- **Donation Categories**: Multiple item types for donation
- **Location-Based Services**: Pickup coordination system
- **User Authentication**: Login/Register functionality (UI ready)
- **Multi-step Donation Flow**: Guided donation process

### Planned Features (See dev-status.md)
- Backend API integration
- Real-time location tracking
- Payment gateway integration
- Admin dashboard
- Mobile app version

## Development

### Prerequisites
- Docker and Docker Compose
- Make (for using Makefile commands)

### Local Development
1. Clone the repository
2. Run `make start` to start the development server
3. Open http://localhost:3000 in your browser
4. Make changes and see live updates

### Testing
```bash
make test
```

### Production Build
```bash
make prod
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is private and intended for COVID-19 relief efforts.

## Support

For technical issues or questions, please check the dev-status.md file for detailed project information and known issues.