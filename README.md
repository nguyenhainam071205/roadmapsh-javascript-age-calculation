# Age Calculator Project

Project link: https://roadmap.sh/projects/age-calculator

This is a simple HTML/CSS/JavaScript project that calculates age in years, months, and days from a selected birth date.
The app uses `flatpickr` and `luxon` from `node_modules` with Vite.

## Project files

```text
Age-Calculator/
├── index.html
├── style.css
├── script.js
└── package.json
```

- `index.html` - page structure and app entry script
- `style.css` - styles for the age calculator UI
- `script.js` - date picker setup and age calculation logic
- `package.json` - dependencies and scripts for Vite

## How to run

### Option 1: Run in development mode (recommended)

```powershell
yarn
yarn dev
```

Open the local URL shown in terminal (commonly `http://localhost:5173`).

### Option 2: Build and preview production

```powershell
yarn build
yarn preview
```

## Notes

- Because this project imports libraries from `node_modules`, do not open `index.html` directly in browser.
- Use `yarn dev` (or `yarn preview`) to run it correctly.



