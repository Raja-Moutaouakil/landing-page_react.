# Landing Page UI (Vite + React + Tailwind)

This scaffold contains a simple landing page with a Navbar and Hero section built with Tailwind CSS and `lucide-react` icons. It's prepared so you can later swap components with `shadcn/ui` variants if you want.

## Setup (PowerShell)

```powershell
cd "c:\Users\rajae\landing page\landing-page-ui"
npm install
npm run dev
```

### Running the backend reservations API

This project includes a tiny Express backend that stores reservation requests to a local JSON file. Run it in a separate terminal:

```powershell
cd "c:\Users\rajae\landing page\landing-page-ui"
npm run server
```

The frontend sends reservation requests to http://localhost:3001/api/reservations. Make sure both the dev server (`npm run dev`) and the server (`npm run server`) are running during local development.

## Notes
- To integrate `shadcn/ui` components, follow the official shadcn/ui docs: install any required packages and replace the small Tailwind components in `src/components` with the shadcn versions.
- Add your images into `src/assets` and update the `Hero` component.
