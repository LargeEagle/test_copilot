# React Shop (minimal)

A minimal React + Vite storefront example created by the assistant.

## Getting Started
1. Clone the repository
2. Navigate to the project directory
3. Run `npm install` to install dependencies
4. Configure environment variables in .env.local

## Environment Setup
- Ensure Node.js is installed (version specified in package.json)
- Install necessary CLI tools
- Verify package.json scripts are correctly configured

## Testing
- Unit tests: Run `npm test`
- End-to-end tests: [Instructions if applicable]

## Deployment
- Build for production: `npm run build`
- Deployment instructions: [Add specific steps here]

## Project Structure
- `src/`: Main source files
- `public/`: Static assets
- `seed/`: Seed data for development
- `styles/`: Global styles

## Contributing
See CONTRIBUTING.md for contribution guidelines

## Notes about UI dependencies:

This project can use Chakra UI and Tailwind CSS for styling. After pulling changes, install the new dependencies with:

```bash
npm install
```

If you add or update Tailwind configuration, ensure you have `tailwind.config.cjs` and `postcss.config.cjs` at the project root. The main stylesheet `src/styles.css` already includes Tailwind directives.

## Dark / Light mode:
A color mode toggle is included in the header (Sun / Moon button). Chakra UI's `ColorModeScript` and theme are configured to persist the selected mode across reloads.