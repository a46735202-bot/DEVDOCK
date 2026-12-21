## 🌐 Live Demo

[Open DevDock](https://devdock-green.vercel.app)
# DevDock

**One dashboard. Everything developers need.**

DevDock is an open-source developer workspace that brings project activity, system metrics, API health, and useful shortcuts into one clean dashboard.

> The current release is a frontend MVP. It uses clearly labelled sample data; GitHub OAuth, real host monitoring, and persistent user accounts are not implemented yet.

## Features

- Responsive dark dashboard layout
- GitHub-style repository and activity overview
- Development activity chart
- CPU, memory, and disk usage widgets (sample values)
- Service health overview (sample values)
- Searchable navigation
- Interactive sidebar and notification panel
- Lightweight React + TypeScript + Vite setup

## Preview

Run the app locally using the instructions below. Add a screenshot or animated preview here when publishing:

```md
![DevDock dashboard](docs/screenshot.png)
```

## Tech stack

- React 18
- TypeScript
- Vite
- Recharts
- Lucide React
- Custom CSS

## Getting started

### Requirements

- Node.js 18.18+ (Node.js 20 LTS recommended)
- npm

### Installation

```bash
git clone https://github.com/YOUR_USERNAME/devdock.git
cd devdock
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

### Production build

```bash
npm run build
npm run preview
```

The production-ready files are generated in `dist/`.

## Project structure

```text
devdock/
├── public/
│   └── favicon.svg
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   └── styles.css
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── README.md
├── LICENSE
└── .gitignore
```

## Roadmap

- [ ] GitHub OAuth and live repository data
- [ ] Real API endpoint checks with configurable intervals
- [ ] Local system monitoring agent
- [ ] Drag-and-drop dashboard widgets
- [ ] Saved layouts and user preferences
- [ ] Tests and continuous integration
- [ ] Docker deployment

## Contributing

Contributions, ideas, bug reports, and pull requests are welcome.

1. Fork the repository.
2. Create a branch: `git checkout -b feat/my-feature`.
3. Commit your changes: `git commit -m "feat: add my feature"`.
4. Push the branch: `git push origin feat/my-feature`.
5. Open a pull request.

For substantial changes, open an issue first to discuss the proposal.

## License

DevDock is released under the [MIT License](LICENSE).
