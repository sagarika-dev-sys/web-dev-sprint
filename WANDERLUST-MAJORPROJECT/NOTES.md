# WanderLust — Project & Resource Notes

**Live URL:** https://wanderlust-hq3q.onrender.com/listings  
**Repo Path:** `web-dev-sprint/WANDERLUST-MAJORPROJECT`  
**Architecture:** Express MVC (`models/`, `views/`, `controllers/`, `routes/`)

---

## Resources & Tech Stack

### Backend & Runtime
- **Node.js** (`v26.3.1` locally; Node runtime on Render) & **Express.js** for routing, middleware, and MVC controllers
- **EJS** templating for server-rendered views (`listings/index.ejs`, `new.ejs`, `edit.ejs`, `show.ejs`, navbar/footer partials)
- **Nodemon** for local auto-reload (note: restart manually with `Ctrl + C` after editing `.env`)
- **`dotenv`** for loading local environment variables (skipped in production via `NODE_ENV=production`)
- **Node `dns` module** (`dns.setServers(["8.8.8.8", "1.1.1.1"])`) as a local Windows workaround for `querySrv ECONNREFUSED` when resolving MongoDB Atlas SRV records

### Frontend & Styling
- **Bootstrap `6.0.0-alpha.2`** for grid layout, forms, and responsive components (using `form-control` fallback if `form-select` looks unstyled)
- **Font Awesome `7.3.1`** for category filter icons, search icon, and footer social icons
- **Custom CSS** (`/css/style.css`) for navbar, cards (`object-fit: cover`), footer styling, and overlay layout

### Database & Session Storage
- **MongoDB Atlas** (`Cluster0`, currently using the `test` database with `listings`, `reviews`, `sessions`, and `users` collections)
- **Mongoose** ODM for schemas, refs (`owner`), GeoJSON `geometry`, and query filtering
- **`connect-mongo`** for persisting login sessions in Atlas (`sessions` collection) instead of in-memory storage
  - *Gotcha fixed:* newer `connect-mongo` versions change the CommonJS export shape, causing `MongoStore.create is not a function`—inspect with `node -e "console.log(Object.keys(require('connect-mongo')))"` and use `.default`, `{ MongoStore }`, or pin `connect-mongo@5`
- **Atlas Network Access:** added `0.0.0.0/0` to the IP Access List so Render's dynamic outbound IPs can reach `Cluster0`
- **Atlas Database User note:** the Database User password (`ATLASDB_URL`) is separate from the Atlas website/email login password, should avoid angle brackets (`< >`), and works best with alphanumeric characters to avoid URL-encoding errors (`code: 8000 / bad auth`)

### Media & Maps
- **Cloudinary** (`CLOUD_NAME`, `CLOUD_API_KEY`, `CLOUD_API_SECRET`) for storing uploaded listing photos; MongoDB stores `image.url` and `image.filename` (Public ID)
- **Mapbox** (`MAP_TOKEN`) for forward geocoding listing locations into GeoJSON (`type: "Point"`, `coordinates: [lng, lat]`) and displaying interactive markers with popups on listing detail pages
  - *Restriction caveat:* Mapbox URL restrictions apply to browser `Referer` requests and break server-side geocoding (`403 Forbidden`) unless browser map display and backend geocoding use separate tokens

### Validation, Auth & Security
- **Joi** (`schema.js`) for server-side request validation:
  - `listingSchema`: `title`, `description`, `location`, `country`, `price` (`>= 0`), `image` (optional/empty allowed), and `category` enum (`trending`, `rooms`, `iconic-cities`, `mountains`, `castles`, `amazing-pools`, `camping`, `farms`, `arctic`, `deserts`)
  - `reviewSchema`: `rating` (`1–5`) and `comment`
- **Authentication & Sessions:** user accounts saved in `users` with salted password hashes (`salt` + `hash`); sessions signed using a 64-character hex `SECRET` generated via Node's `crypto.randomBytes(32).toString('hex')`
- **Environment Protection:** `node_modules/` and `.env` are excluded via the parent repo root's `web-dev-sprint/.gitignore`

### Deployment & Hosting (Render)
- **Platform:** Render Web Service (connected to `web-dev-sprint`, branch `main`)
- **Region:** Singapore (Southeast Asia) — closest option to the Atlas cluster region
- **Monorepo Root Directory:** `WANDERLUST-MAJORPROJECT`
- **Build Command:** `npm install`
- **Start Command:** `node app.js` (binds `process.env.PORT || 8080`)
- **Compute Plan:** Free (`$0/month`, `0.1` CPU) — spins down after ~15 minutes of inactivity and wakes in ~30–60 seconds on the next request

---

## Environment Variables Required

Set these in local `.env` (gitignored) and Render's **Environment** tab (without outer quotes or trailing spaces):

| Key | Purpose |
| :--- | :--- |
| `ATLASDB_URL` | MongoDB Atlas SRV connection string |
| `SECRET` | Session signing and session store encryption key (64-char hex) |
| `CLOUD_NAME` | Cloudinary cloud name |
| `CLOUD_API_KEY` | Cloudinary API key |
| `CLOUD_API_SECRET` | Cloudinary API secret |
| `MAP_TOKEN` | Mapbox token for geocoding and map rendering |
| `NODE_ENV` | Set to `production` on Render (skip setting `PORT`; Render injects it) |

---

## Current Status & Optional Cleanup
- [x] Core CRUD, auth, sessions, reviews, Cloudinary uploads, and Mapbox markers working
- [x] Category field added to `models/listing.js`, `schema.js`, `new.ejs`, and `edit.ejs`
- [x] Deployed live on Render with MongoDB Atlas persistence
- [ ] Optional: seed sample listings via `init/index.js` (with `dns.setServers`, `ATLASDB_URL`, valid `owner` ID, and `category` values)
- [ ] Optional: wire navbar destination search (`GET /listings?q=...`) and add empty-state message
- [ ] Optional: replace the test listing (`My Home`) image with a regular photo file
- [ ] Security housekeeping: rotate any DB password, Cloudinary key/secret, or session `SECRET` previously exposed in screenshots or chats, then save & redeploy on Render