
# Ethereal Player

An immersive, modern web music player featuring glassmorphism design, local file support, and internet radio streaming.

---

## ✨ Features

- **Glassmorphism UI**: Beautiful, animated backgrounds and frosted-glass cards for a premium look.
- **Music Playback**: Play local audio files or stream from curated internet radio stations.
- **Modern Controls**: Play, pause, skip, volume, mute, and progress bar with smooth UI.
- **Library Management**: Upload and manage your own music files alongside radio stations.
- **Responsive Design**: Works great on desktop and mobile.
- **Accessible**: Built with accessible UI primitives and keyboard navigation.

---

## 🚀 Quick Start

1. **Clone the repository:**
	```sh
	git clone <YOUR_GIT_URL>
	cd crystal-stream-player
	```
2. **Install dependencies:**
	```sh
	npm install
	```
3. **Start the development server:**
	```sh
	npm run dev
	```
4. Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🖥️ Project Structure

- `src/pages/` — Main pages (`index.tsx` for the player, `NotFound.tsx` for 404s)
- `src/components/ui/` — Reusable UI components (player, buttons, cards, sliders, etc.)
- `src/lib/` — Utility functions
- `public/` — Static assets (e.g., placeholder images)
- `tailwind.config.ts` — Tailwind CSS configuration (custom colors, glassmorphism, animations)

---

## 🎧 How It Works

- **Home Page**: Shows the animated background and the main music player.
- **Music Player**:
  - Upload your own audio files (stored in browser memory for the session)
  - Play from built-in internet radio stations (e.g., Lofi Hip Hop, Jazz)
  - See track info, artist, and animated icons
  - Use playback controls and volume slider
  - Browse and select tracks from your library

---

## 🛠️ Tech Stack

- [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/) — Fast dev/build tool
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first styling
- [shadcn/ui](https://ui.shadcn.com/) — Accessible, composable UI components
- [Radix UI](https://www.radix-ui.com/) — Primitives for accessible React components
- [Lucide Icons](https://lucide.dev/) — Icon set
- [React Query](https://tanstack.com/query/latest) — Data fetching/caching (future extensibility)

---

## 📦 Scripts

- `npm run dev` — Start local dev server
- `npm run build` — Build for production
- `npm run preview` — Preview production build
- `npm run lint` — Lint code

---

## 🌐 Deployment

You can deploy this app to any static hosting (Vercel, Netlify, GitHub Pages, etc.) after building:

```sh
npm run build
# then deploy the contents of the `dist/` folder
```

---

## 📝 Credits

- UI inspired by modern glassmorphism and music streaming apps
- Built with [shadcn/ui](https://ui.shadcn.com/) and [Radix UI](https://www.radix-ui.com/)
- Created by the Ethereal Player team

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE) (add a LICENSE file if needed).