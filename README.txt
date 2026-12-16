KASHIF SIDDIQUI SITE - how to use (beginner steps)

1. Install Node.js (nodejs.org), then open a terminal in this folder.
2. Run once:      npm install
3. Preview:       npm run build   then   npm start   -> open http://localhost:3000
4. Before going live, set your real domain:
      SITE_URL=https://your-real-domain.com npm run build
   (Windows PowerShell:  $env:SITE_URL="https://your-real-domain.com"; npm run build)
5. Upload the contents of the "dist" folder to your hosting.

If you edit src/*.jsx, run: npm run build:js
