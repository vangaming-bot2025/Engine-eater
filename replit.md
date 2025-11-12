# Engine Eater - Terminal Hacking Game

## Overview

Engine Eater is a terminal-themed incremental/idle game built with Flask and vanilla JavaScript. Players interact with a simulated terminal interface to "hack" and improve game engine metrics through clicking and purchasing upgrades. The game features a retro hacker aesthetic with green-on-black terminal styling, scanline effects, and monospace fonts.

## System Architecture

### Frontend Architecture
- **Client-side rendering**: Single-page application using vanilla JavaScript
- **Styling approach**: Custom CSS with CSS variables for theming
- **Visual design**: Terminal/hacker aesthetic with scanline effects and retro styling
- **Game mechanics**: Incremental game logic handled entirely in JavaScript

### Backend Architecture
- **Framework**: Flask (Python web framework)
- **Structure**: Minimal backend serving static content
- **Session management**: Flask sessions with configurable secret key
- **Deployment**: Gunicorn WSGI server for production

### Frontend Components
- **Game Engine**: JavaScript class-based architecture (`EngineEaterGame`)
- **UI Elements**: Terminal-style interface with metrics panels and upgrade systems
- **Styling**: CSS grid/flexbox layout with custom terminal theme

## Key Components

### Core Files
- `main.py`: Application entry point for deployment
- `app.py`: Flask application setup and route definitions
- `templates/index.html`: Main game interface template
- `static/js/game.js`: Game logic and mechanics
- `static/css/style.css`: Terminal styling and visual effects

### Game Mechanics
- **Metrics System**: Frame rate stability, texture resolution, and code fragments
- **Upgrade System**: Purchasable improvements that enhance game mechanics
- **Visual Progression**: CSS-based visual improvements as players progress

### Static Assets
- **Fonts**: Source Code Pro for authentic terminal feel
- **Icons**: Font Awesome for UI elements
- **Styling**: Custom CSS with terminal color scheme and effects

## Data Flow

1. **Initial Load**: Flask serves the main template with embedded static assets
2. **Game Initialization**: JavaScript initializes game state and UI elements
3. **User Interaction**: Click events trigger metric updates and upgrade purchases
4. **State Management**: Game state maintained entirely in browser memory
5. **Visual Updates**: Real-time DOM updates reflect game state changes

## External Dependencies

### Python Dependencies
- `flask>=3.1.1`: Web framework
- `flask-sqlalchemy>=3.1.1`: Database integration (prepared for future use)
- `gunicorn>=23.0.0`: Production WSGI server
- `psycopg2-binary>=2.9.10`: PostgreSQL adapter (prepared for future use)
- `email-validator>=2.2.0`: Email validation utilities

### Frontend Dependencies
- **Font Awesome 6.0.0**: Icon library via CDN
- **Google Fonts**: Source Code Pro font family via CDN

### System Dependencies
- **PostgreSQL**: Database system (configured but not yet utilized)
- **OpenSSL**: Security library for encryption

## Deployment Strategy

### Development Environment
- **Runtime**: Python 3.11 with Nix package management
- **Development Server**: Flask development server with hot reload
- **Port Configuration**: Application runs on port 5000

### Production Deployment
- **Server**: Gunicorn with autoscale deployment target
- **Binding**: 0.0.0.0:5000 for external access
- **Process Management**: Replit's workflow system handles application lifecycle
- **Scaling**: Autoscale deployment target for automatic scaling

### Environment Configuration
- **Session Secret**: Configurable via environment variable with fallback
- **Debug Mode**: Enabled in development, disabled in production
- **Database**: PostgreSQL prepared for future data persistence needs

## Changelog

- June 16, 2025. Initial setup

## User Preferences

Preferred communication style: Simple, everyday language.