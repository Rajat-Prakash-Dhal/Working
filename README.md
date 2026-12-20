# Rajat Prakash Dhal — Portfolio

Responsive React / TypeScript / Vite implementation.

## Run locally
Requires Node.js 20+ and npm.

```sh
npm install
npm run dev
```
Open the local URL printed by Vite.

### macOS (Terminal or VS Code)
Extract the ZIP, open the project folder in VS Code, and open its integrated Terminal.
Check your existing installation with `node -v` and `npm -v`. If Node.js is missing, install the current LTS release from https://nodejs.org/ (or run `brew install node` if you use Homebrew).
Then run the same two commands above. Press Control+C to stop the server. To open the default Vite address from Terminal, run `open http://localhost:5173` (use the printed port if it differs).

The glass styling is CSS-only, with Safari-prefixed backdrop blur and a gradient fallback. No new packages are required.

`npm run build` creates `dist/` for static hosting; `npm run preview` previews that build.

## Customize
Edit `src/data.ts` for project titles, tags, synopsis, contact details and INFO sections. Add images to `public/projects/` and set `image: '/projects/your-image.webp'`, `github` and `live` on each project. Missing links and contact details are deliberately disabled. No real URLs have been guessed.

## Implementation notes
This is a reconstructed first integrated implementation, not a byte-for-byte merge of every earlier prototype. The desktop conveyor uses programmed trajectories and conservative spacing, not a rigid-body physics engine. Crane staging and filtering are simplified; exact crossing avoidance, moving upper belt, collision behavior and mobile side-crane choreography still require refinement. Sound currently plays a short synthesized navigation click. Intro animations are procedural approximations. The INFO copy and project tags are editable draft content.

Fix 50 passed the TypeScript check and Vite production build. Browser/device testing is still recommended before deployment.
