# Login


Frontend

React 19 with TypeScript
Vite for development and production builds
React Router for page routing
Separate client and admin applications
Bootstrap / React-Bootstrap and custom CSS/SCSS for styling
English and Hindi language selection in the client and admin portals, saved in the browser
Backend

Node.js with TypeScript
Express 5 for the REST API
SQLite, accessed through better-sqlite3, for the database
JWT and secure cookies for sessions; bcryptjs for password hashing
Helmet and express-rate-limit for security protections
Nodemailer for optional email delivery
See the client package manifest, admin package manifest, and backend package manifest.

## Local development

Install the root runner and each app/API's dependencies once:

```sh
npm install
npm ci --prefix client
npm ci --prefix admin
npm ci --prefix database
```

Then run `npm run dev` from the repository root. This starts the API on port 4000, the client on port 5173, and the admin app on port 5174. Open `http://localhost:5173/Login/` for the client and `http://localhost:5174/login` for the admin. The API reads its local configuration from `database/.env`. To run only the API, use `npm run dev:api`.

## GitHub Pages deployment

The GitHub Actions workflow in `.github/workflows/deploy-pages.yml` builds both frontends and publishes them from the `main` branch:

- Client: https://mega-560.github.io/Login/
- Admin: https://mega-560.github.io/Login/admin/login

In the repository settings, open **Pages** and set **Build and deployment** to **GitHub Actions**. Then push to `main`, or run **Deploy client and admin to GitHub Pages** from the Actions tab.

GitHub Pages only hosts static files. The Express API and SQLite database must be deployed separately; configure the frontends to use the deployed API URL for API-backed features to work.


