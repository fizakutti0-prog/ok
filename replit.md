# Overview

This is a modern full-stack AI chatbot application built with React and Express. The application provides an interactive chat interface where users can communicate with an AI assistant powered by Google's Gemini AI model. The system supports both text and image-based conversations, with a clean, responsive design using shadcn/ui components and Tailwind CSS.

The application is structured as a monorepo with a clear separation between client-side React code, server-side Express API, and shared TypeScript schemas. It includes features like real-time chat messaging, image upload and analysis, message persistence, and a modern landing page.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client-side is built with React 18 using TypeScript and modern tooling. The application uses Vite for development and build processes, providing fast hot module replacement and optimized production builds. State management is handled through React Query (TanStack Query) for server state and React hooks for local state.

The UI is built with shadcn/ui components, which provides a comprehensive set of accessible, customizable components built on Radix UI primitives. Styling is implemented with Tailwind CSS using a custom design system with CSS variables for theming support.

Routing is handled by Wouter, a lightweight client-side router. The application structure includes a landing page, chat interface, and 404 page with proper navigation between routes.

## Backend Architecture
The server is built with Express.js and follows RESTful API principles. The application uses TypeScript throughout for type safety and better developer experience. File uploads are handled using Multer middleware with proper validation and storage management.

The server implements middleware for request logging, JSON parsing, and error handling. API routes are modularized and include endpoints for message management, image uploads, and chat functionality.

## Data Storage Solutions
The application uses a dual storage approach. For development and simple deployments, it includes an in-memory storage implementation. For production use, it's configured to work with PostgreSQL through Drizzle ORM.

The database schema includes tables for users, messages, and images with proper relationships and constraints. Drizzle provides type-safe database operations and schema management with migration support.

## AI Integration
The system integrates with Google's Gemini AI model for generating chat responses. The AI service supports both text-only and multimodal conversations (text + images). A custom persona system is implemented allowing for specialized AI behavior and response patterns.

The AI integration includes proper error handling, response validation, and support for different model configurations. Image analysis capabilities are provided through Gemini's vision features.

## File Management
Image uploads are handled with proper validation, size limits (5MB), and secure storage. The system supports multiple image formats and includes metadata tracking for uploaded files. Images are stored locally with unique identifiers and associated with chat messages.

## Authentication Architecture
While the current implementation includes user schema definitions, the authentication system is not fully implemented but the foundation is in place for future user management features.

# External Dependencies

## AI Services
- **Google Gemini AI**: Primary AI model for chat responses and image analysis, accessed through the official Google GenAI SDK
- **Google API Key**: Required for Gemini AI functionality

## Database
- **PostgreSQL**: Production database system with connection pooling through Neon Database serverless
- **Drizzle ORM**: Type-safe database toolkit for schema management and queries
- **Drizzle Kit**: CLI tool for database migrations and schema synchronization

## UI Framework
- **Radix UI**: Accessible, unstyled UI primitives for building the component system
- **shadcn/ui**: Pre-built component library built on Radix UI
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Lucide React**: Icon library for consistent iconography

## Development Tools
- **Vite**: Build tool and development server with HMR support
- **TypeScript**: Type safety across the entire application
- **React Query**: Server state management and data fetching
- **Wouter**: Lightweight client-side routing
- **ESBuild**: Fast JavaScript bundler for production builds

## File Handling
- **Multer**: Middleware for handling multipart/form-data file uploads
- **File System**: Local file storage for uploaded images with organized directory structure

## Utilities
- **date-fns**: Date manipulation and formatting
- **clsx & tailwind-merge**: Conditional CSS class utilities
- **zod**: Runtime type validation and schema definition
- **nanoid**: Unique ID generation for entities