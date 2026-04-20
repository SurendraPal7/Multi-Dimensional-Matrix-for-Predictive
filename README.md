# Predictive Electoral Analytics Dashboard

A modern, responsive web application built with **Next.js 16**, **React**, and **Tailwind CSS** that compares political candidates and predicts their **Probability of Win (PoW)** using a weighted scoring model.

![Dashboard Preview](https://github.com/user-attachments/assets/demo-placeholder)

## 🚀 Key Features

- **Dynamic Candidate Management**: Add and compare up to 4 candidates simultaneously.
- **Weighted Scoring Engine**: Calculates electoral strength based on 5 critical metrics:
  - **Incumbency (20%)**: Performance as a sitting official.
  - **Party Strength (25%)**: Organizational power and backing.
  - **Past Work (20%)**: Track record of public service.
  - **Personal Base (20%)**: Grassroots popularity and direct following.
  - **Digital Sentiment (15%)**: Public perception on social and digital platforms.
- **Real-Time Data Visualization**: 
  - **Bar Charts**: Direct score comparison between candidates.
  - **Pie Charts**: Visual probability of win distribution.
- **Advanced Interactivity**:
  - **Live Updates**: Instant re-calculation and re-ranking as sliders move.
  - **"Simulate Scenario"**: Interactive simulation module with visual feedback.
  - **Export Dashboard**: Download high-quality PNG images of your analytics.
- **Premium SaaS UI**: Clean, dark-themed interface with glassmorphism, responsive for all devices.

## 🛠️ Tech Stack

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **Library**: [React 19](https://reactjs.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Visualizations**: [Recharts](https://recharts.org/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Utility**: [html-to-image](https://www.npmjs.com/package/html-to-image) for dashboard exports.

## 📐 Scoring Formula

The **Probability of Win (PoW)** is calculated using the following weighted algorithm:

```
Score = (Incumbency * 0.2) + (Party Strength * 0.25) + (Past Work * 0.2) + (Personal Base * 0.2) + (Digital Sentiment * 0.15)
```

The scores are then normalized against the total score of all candidates to determine the relative percentage win probability.

## 🏁 Getting Started

### Prerequisites

- Node.js 20.x or later
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📜 Project Structure

- `src/app/`: App router pages and layouts.
- `src/components/`: Modular UI components (Form, Cards, Charts, UI elements).
- `src/lib/`: Core scoring logic, utility functions, and domain logic.
- `src/types/`: TypeScript definitions and candidate metadata.
- `src/app/globals.css`: Custom design system tokens and Tailwind v4 configurations.

## 🚀 Deployment

This project is optimized for deployment on **Vercel**.

### Automated Deployment (Recommended)

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket).
2. Import your project into [Vercel](https://vercel.com/new).
3. Vercel will automatically detect the Next.js framework and configure the build settings.
4. Click **Deploy**.

### Manual Deployment via Vercel CLI

If you prefer using the command line:

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```
2. Deploy the project:
   ```bash
   vercel
   ```

---
Built with ❤️ by Antigravity
