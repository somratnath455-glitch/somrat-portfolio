# Somrat Nath — Portfolio (Obsidian Telemetry)

## How to Run Locally
1. Place your portrait photo inside `public/images/somrat-avatar.jpg` (recommended: ~1200 px, under 400 KB).
2. Open this folder in VS Code (`File -> Open Folder...`).
3. Open Terminal (`Ctrl + ~`) and run:
   ```bash
   npm install
   npm run dev
   ```
4. Open `http://localhost:3000` in your browser.
5. Before deploying, run:
   ```bash
   npm run build
   ```

## Editing Content & Adding Projects
- Edit all personal details, bio, education, skills, and links inside `lib/data.js`.
- To add a project later, add an object to the `projects` array in `lib/data.js`:
  ```js
  { title: "Project Name", summary: "One line description." }
  ```
- To change colours, edit the custom tokens in `tailwind.config.js`.
- To enable the CV download button, place your PDF at `public/resume.pdf`.
