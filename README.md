# Estatein - Modern Real Estate Application

[![Built Pixel-Perfect from Figma](https://img.shields.io/badge/Built_Pixel--Perfect_from-Figma-F24E1E?style=for-the-badge&logo=figma&logoColor=white)](https://www.figma.com/design/Y6tyGaWlfdUPlySy9N1IhE/Real-Estate-Business-Website-UI-Template---Dark-Theme-%7C-Produce-UI--Community-?node-id=46-304&t=cg4JtQUDHmzBpj3r-4)

## Overview

Estatein is a high-performance, pixel-perfect frontend application built in React and TypeScript. It was engineered from a professional Figma design file to demonstrate the ability to translate complex UI/UX requirements into clean, scalable, and responsive production code. 

**[View Original Figma Design](https://www.figma.com/design/Y6tyGaWlfdUPlySy9N1IhE/Real-Estate-Business-Website-UI-Template---Dark-Theme-%7C-Produce-UI--Community-?node-id=46-304&t=cg4JtQUDHmzBpj3r-4)**

## Key Features & Highlights

This project intentionally focuses on 3 **high-impact frames** to demonstrate architectural depth over raw page count:

### 1. The Hero/Landing Page
A complex layout showcasing:
- Smooth typography mapping
- Strict padding and grid systems matching Figma metrics
- A crisp, fully responsive navigation header
- Optimized background imagery and gradients

### 2. Main Dashboard Layout (`/dashboard`)
Proves the ability to handle dynamic data structures and modern application layouts:
- Collapsible sidebar navigation for state management
- Stat cards with clean borders and subtle interactions
- Complex data charts powered by **Recharts** to handle interactive mock data (Revenue Overviews and Traffic Analytics)

### 3. Interactive State/Modal
A complete slide-out property filter drawer demonstrating:
- State management for multi-layered interactions
- Smooth CSS transition animations 
- Complex filtering UI inputs and active state pill buttons

## Execution Rules Followed
1. **Inspect Mode Precision:** Used Figma's "Dev Mode" to extract exact CSS values for spacing (padding/margin), border-radius, font-weights, and color hex codes.
2. **Fully Responsive Architecture:** Custom media queries and relative units ensure the application looks stunning and functions flawlessly on both desktop and mobile devices.
3. **Dynamic Interactivity:** Integrated `recharts` and `lucide-react` to bring static designs to life with interactive charts and fluid icons.

## Tech Stack
- **Framework:** React + Vite
- **Language:** TypeScript
- **Styling:** CSS Modules (Semantic, BEM-inspired organization)
- **Data Visualization:** Recharts
- **Icons:** Lucide React

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run start
   ```

## Next Steps for Deployment
This project is optimized for deployment on Vercel or Netlify. Simply link your GitHub repository to either platform to create a live production build.