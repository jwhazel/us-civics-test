# US Civics Quiz 🇺🇸

An interactive quiz application for studying US civics questions, built with Vue 3, TypeScript, and Vite.

How is this different from other online tests? There is no multiple choice - just like the actual test. This prevents users from being able to guess their way to passing.

Of course this makes it difficult to actually check correct answers. We're not going to invent an LLM just for this purpose. So instead a user can override and "incorrect" answer if they feel they were correct.

**Questions are based on December 2025 data. Some are specific to Louisville Kentucky.**

## Project Structure

```
src/
├── components/          # Vue components
│   ├── QuestionCard.vue # Main question display and interaction
│   └── ScoreDisplay.vue # Score indicator with color coding
├── composables/         # Reusable logic
│   └── useQuiz.ts      # Quiz state management and business logic
├── types/              # TypeScript type definitions
│   └── quiz.ts         # Question and score interfaces
├── App.vue             # Main application component
├── main.ts             # Application entry point
└── questions.json      # Quiz questions data
```

## Development

### Prerequisites

- Node.js 18+ recommended
- npm or equivalent package manager

### Setup

```sh
npm install
```

### Development Server

```sh
npm run dev
```

### Build for Production

```sh
npm run build
```

### Type Checking

```sh
npm run type-check
```

### Linting

```sh
npm run lint
```

### Testing

```sh
npm run test:unit
```

## Code Quality Standards

This project follows Vue 3 + TypeScript best practices:

- **Composition API**: Using `<script setup>` for concise, type-safe components
- **TypeScript**: Full type coverage with strict mode
- **Component Architecture**: Separation of concerns with presentational and container components
- **Composables**: Extracted business logic for reusability and testability
- **Type Safety**: Explicit interfaces and type definitions
- **Modern CSS**: Scoped styles with modern techniques

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar)
