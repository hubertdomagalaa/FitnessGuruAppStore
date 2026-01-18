# Contributing to FitnessBusiness

First off, thank you for considering contributing to FitnessBusiness! It's people like you that make FitnessBusiness such a great tool for personal trainers and gym owners.

## Code of Conduct

This project and everyone participating in it is governed by respect and professionalism. By participating, you are expected to uphold this standard.

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check the existing issues to avoid duplicates. When you create a bug report, include as many details as possible:

* **Use a clear and descriptive title**
* **Describe the exact steps to reproduce the problem**
* **Provide specific examples**
* **Describe the behavior you observed and what you expected**
* **Include screenshots if relevant**
* **Note your environment** (iOS version, device model)

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, include:

* **Use a clear and descriptive title**
* **Provide a detailed description of the suggested enhancement**
* **Explain why this enhancement would be useful**
* **List any similar features in other apps** (if applicable)

### Pull Requests

1. **Fork the repo** and create your branch from `main`
2. **Follow the existing code style** (use ESLint + Prettier)
3. **Write clear, descriptive commit messages**
4. **Test your changes thoroughly**
5. **Update documentation** if needed
6. **Ensure TypeScript compilation passes** (`npx tsc --noEmit`)

## Development Setup

```bash
# Clone your fork
git clone https://github.com/YOUR_USERNAME/FitnessGuruAppStore.git

# Install dependencies
npm install

# Set up your .env file
cp .env.example .env

# Start the development server
npm start
```

## Coding Standards

### TypeScript
* Use TypeScript for all new files
* Avoid `any` types (use `unknown` if necessary)
* Define proper interfaces/types for all data structures

### Naming Conventions
* **Components**: PascalCase (`ClientCard.tsx`)
* **Hooks**: camelCase with `use` prefix (`useAuth.ts`)
* **Services**: camelCase with `Service` suffix (`clientService.ts`)
* **Types/Interfaces**: PascalCase (`UserProfile`, `SessionData`)

### Code Organization
* Keep components small and focused (< 300 lines)
* Extract reusable logic into custom hooks
* Use service files for all API calls
* Group related functionality in folders

### Styling
* Use the theme system (don't hardcode colors)
* Follow the existing design patterns
* Ensure dark mode compatibility
* Test on multiple screen sizes

## Testing Your Changes

Before submitting a PR:

```bash
# Run TypeScript check
npx tsc --noEmit

# Run linter
npm run lint

# Test on iOS simulator (if possible)
npx expo start
# Press 'i' for iOS
```

## Commit Message Guidelines

Use clear, descriptive commit messages:

```
feat: add payment reminder notifications
fix: resolve calendar date picker crash
docs: update README with new screenshots
style: improve client card layout
refactor: extract session logic into custom hook
```

## Questions?

Feel free to reach out:
* Open an issue with the `question` label
* Email: hubert.domagalaa@gmail.com

Thank you for your contributions! 🚀
