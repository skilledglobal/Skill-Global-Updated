# Skilled Global - Backend API

Node.js + Express 5 + MongoDB (Mongoose). Handles every form on the Skilled Global React site:
Contact, Partners, Skilled Talent (with CV upload), Skilled Ventures, Register / Sign in, plus an admin API to review submissions.

## 1. Quick start

```bash
npm install
cp .env.example .env        # Windows: copy .env.example .env
# edit .env -> at least MONGO_URI and JWT_SECRET
npm run dev                 # http://localhost:5000
```

Check it works: open http://localhost:5000/api/health -> `{"success":true,"status":"ok","database":"connected"}`

**MongoDB**: install MongoDB locally (`mongodb://127.0.0.1:27017/skilled-global`) or create a free cluster on
MongoDB Atlas and paste its connection string in `MONGO_URI`. Collections are created automatically.

**First admin**: set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `.env`, then run `npm run create-admin`.
(Public registration can only ever create normal users, never admins.)

## 2. Environment variables

| Variable | Required | Meaning |
|---|---|---|
| `MONGO_URI` | yes | MongoDB connection string |
| `JWT_SECRET` | yes | Long random secret (32+ chars in production) |
| `CLIENT_URL` | yes | Frontend origin(s) allowed by CORS, comma separated |
| `PORT` | no | Default 5000 |
| `NODE_ENV` | no | `production` in live environment |
| `COOKIE_SAMESITE` | no | `lax` (default) or `none` if frontend/backend are on different sites |
| `SMTP_HOST/PORT/USER/PASS`, `EMAIL_FROM` | password recovery | SMTP settings used to send password reset links and form emails |
| `NOTIFY_EMAIL` | no | Inbox that receives every new submission |
| `ADMIN_NAME/EMAIL/PASSWORD` | no | Used only by `npm run create-admin` |

## 3. API

All responses are JSON: `{ "success": true|false, "message": "...", "errors": { "field": "message" } }`.

### Public forms
| Method | Path | Body | Notes |
|---|---|---|---|
| POST | `/api/contact` | JSON | fullName, email, country, helpOption (`service`/`partner`/`talent`/`general`), message, optional phone, company, skill, experience, portfolio |
| POST | `/api/partners` | JSON | companyName, companyWebsite, companyCountry, contactName, roleTitle, email, partnershipType, industryServices, partnershipGoals, contactConsent, optional phone |
| POST | `/api/ventures` | JSON | fullName, email, country, ideaName, ideaStage, ideaDescription, helpNeeded[], contactConsent, optional phone, targetCustomers, budgetRange, startTime, howHeard |
| POST | `/api/talent` | **multipart/form-data** | All talent fields + `resume` file (PDF/DOC/DOCX, max 2 MB) + `workInterests` (repeat the field for several values) |

Each successful submission: saved in MongoDB -> email to `NOTIFY_EMAIL` (CV attached for talent) -> confirmation email to the sender. Returns `201`.

### Auth
| Method | Path | Notes |
|---|---|---|
| POST | `/api/auth/register` | name, email, password, confirmPassword, acceptedTerms, optional phone. Signs the user in |
| POST | `/api/auth/login` | email, password, rememberMe |
| POST | `/api/auth/forgot-password` | email. Sends a one-hour, single-use reset link when the account exists; response does not reveal whether it exists |
| POST | `/api/auth/reset-password` | token, password, confirmPassword. Sets a new password |
| POST | `/api/auth/logout` | clears the cookie |
| GET | `/api/auth/me` | current user (needs cookie) |

The JWT lives in an `httpOnly` cookie (`sg_token`), so JavaScript cannot read it. Without "remember me" it is a session cookie (1 day);
with it, 30 days. Password rule: 8-128 chars, at least one letter and one number.
Password recovery requires valid SMTP settings in `.env`. The reset link uses the first frontend URL in `CLIENT_URL`.

### Admin (role `admin` only)
| Method | Path | Notes |
|---|---|---|
| GET | `/api/admin/stats` | counts per collection + new items |
| GET | `/api/admin/:type?page=1&limit=20&status=new&q=ali` | `:type` = `contact` / `partners` / `talent` / `ventures` |
| GET | `/api/admin/:type/:id` | one record |
| PATCH | `/api/admin/:type/:id` | `{ "status": "reviewed", "adminNotes": "..." }` (status: new, reviewed, contacted, closed) |
| DELETE | `/api/admin/:type/:id` | delete a record |
| GET | `/api/admin/talent/:id/resume` | downloads the applicant's CV |
| GET | `/api/admin/:type/export` | Excel-ready `.csv` of every record. For `talent` it includes the CV file name and a CV download link |

The frontend has an admin dashboard at `/admin` (an **Admin** button appears in the navbar after signing in as admin): view submissions, change status, **Download CV**, and **Export to Excel**.

### Quick test with curl
```bash
curl -X POST http://localhost:5000/api/contact -H "Content-Type: application/json" \
  -d '{"fullName":"Ali Khan","email":"ali@example.com","country":"Pakistan","helpOption":"service","message":"Hello"}'

curl -X POST http://localhost:5000/api/talent \
  -F fullName="Ali Khan" -F email=ali@example.com -F phone="+92 300 1234567" -F country=Pakistan \
  -F linkedin=https://linkedin.com/in/ali -F primaryField="Data" -F professionalTitle="Analyst" -F experience="3-5" \
  -F skills="SQL, Python" -F workInterests=Freelance -F workInterests="Part time" -F hoursAvailable="10 to 20" \
  -F startDate=Immediately -F internationalClients=Yes -F summary=s -F projects=p -F whyJoin=w -F resume=@cv.pdf
```

### CV text in MongoDB
Every new Talent application also stores the readable text of the CV in `talentapplications -> resume.text`
(PDF and DOCX; scanned/image-only PDFs and old `.doc` files have no text, but the file itself is always kept).
For applications submitted before this feature, run once: `node scripts/backfillResumeText.js`

## 4. Folder structure
```
src/
  config/       env.js (loads + checks .env), db.js (MongoDB connection)
  models/       User, ContactInquiry, PartnerRequest, TalentApplication, VentureIdea
  validators/   zod schemas for every form (server-side validation)
  middleware/   auth, validate, upload (CV checks), rateLimit, honeypot, errorHandler
  controllers/  auth, forms (4 public forms), admin
  routes/       index.js (public + mounts), auth.routes.js, admin.routes.js
  utils/        sendEmail, token (JWT cookie), ApiError, escapeHtml
scripts/createAdmin.js
```

## 5. Security built in
* Server-side validation on every field; unknown fields are dropped (nobody can send `role: "admin"` or `status`).
* Passwords hashed with bcrypt (cost 12); login does not reveal whether an email exists and takes equal time either way.
* JWT in `httpOnly` cookie; `helmet` headers; CORS limited to `CLIENT_URL`.
* Rate limits: 300 requests / 15 min overall, 10 successful form submissions / hour per IP, 15 login or register attempts / 15 min.
* Honeypot field `_hp` against bots.
* CV upload: max 2 MB, only PDF/DOC/DOCX, real file signature is checked (a renamed `.exe` is rejected), filename sanitised,
  never served publicly - only admins can download it.
* Only `http(s)://` links accepted (blocks `javascript:` URLs). All user text is HTML-escaped inside emails.

## 6. Good to know
* **CVs are stored inside MongoDB** (not on disk), so it works on any host, including ones with a temporary disk (Render, Railway, Heroku).
  Atlas free tier has 512 MB; at ~0.3 MB per CV that is roughly 1,500 applications. For large volumes, move files to S3 or Cloudinary.
* The Privacy Policy page should say that submissions and CVs are stored, and for how long.
* Forgot-password is not included (the frontend button says it is not available yet). It needs an email-reset flow if you want it later.

## 7. Deploy checklist
1. `NODE_ENV=production`, strong `JWT_SECRET` (32+ chars), real `MONGO_URI`, `CLIENT_URL=https://your-site.com`.
2. Configure SMTP (Gmail app password, Brevo, Resend, SendGrid...) so notifications actually arrive.
3. Atlas: allow your server's IP in Network Access.
4. Run `npm run create-admin` once, then change/remove `ADMIN_PASSWORD` from the environment.
5. Start command: `npm start`.
