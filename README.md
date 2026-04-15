# InteractionsAgentOptimizacion-v2

A Next.js application built with TypeScript for interaction agent optimization.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** CSS Modules (ready for Tailwind CSS or other styling solutions)
- **Linting:** ESLint + Prettier
- **Package Manager:** npm/yarn/pnpm

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

1. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

### Development

2. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Building for Production

```bash
npm run build
npm run start
```

## Available Scripts

- `dev` - Start development server
- `build` - Build the application for production
- `start` - Start production server
- `lint` - Run ESLint
- `lint:fix` - Run ESLint with auto-fix
- `type-check` - Run TypeScript compiler check
- `format` - Format code with Prettier
- `format:check` - Check code formatting

## Project Structure

```
├── src/
│   ├── app/                 # App Router pages and layouts
│   ├── components/          # Reusable React components
│   ├── lib/                 # Utility functions and configurations
│   └── types/               # TypeScript type definitions
├── public/                  # Static assets
├── package.json
├── tsconfig.json
├── next.config.js
└── README.md
```

## Development Guidelines

- Follow TypeScript best practices
- Use ESLint and Prettier for code quality
- Implement components in the `src/components` directory
- Place utility functions in `src/lib`
- Define custom types in `src/types`

## Learn More

To learn more about the technologies used in this project:

- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [React Documentation](https://react.dev/)