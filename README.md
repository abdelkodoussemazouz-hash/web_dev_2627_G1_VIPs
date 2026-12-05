
# web_dev_2627_G1_VIPs
# FinDZ — Internship and PFE Platform

## Project Description

FinDZ is a web platform that connects university students with Algerian companies offering internships and PFE opportunities.

The platform provides different interfaces for students, companies, and administrators.

## Project Structure

- `index.html`: Main homepage.
- `login.html`: Login page.
- `register.html`: Registration page.
- `student/`: Student interface.
- `company/`: Company interface.
- `admin/`: Administrator interface.
- `js/`: JavaScript files (data, auth, login, register).
- `student/js/`: Student-specific JavaScript files.

---

## Data Structure (`js/data.js` / `student/js/data.js`)

All hard-coded dynamic data lives in a single `siteData` object. Each key is documented below.

---

### `siteData.accounts` — Array of user account objects

Used by: `auth.js` (login check), `register.js` / `initSignUp()` (sign-up validation).

| Key | Type | Meaning |
|---|---|---|
| `id` | number | Unique identifier for the account |
| `name` | string | Full display name of the user |
| `address` | string | Home address (city, wilaya) |
| `email` | string | Contact email address |
| `username` | string | Login username (unique, no spaces) |
| `password` | string | Login password (**simulation only** — never store plaintext in production) |
| `role` | string | User role: `"student"` or `"company"` |
| `avatar` | string | Two-letter initials shown in the sidebar avatar |
| `avatarColor` | string | CSS hex color for the avatar background |
| `university` | string | Full university name |
| `year` | string | Academic year / program (e.g. `"2nd Year Artificial Intelligence"`) |

---

### `siteData.internships` — Array of internship offer objects

Used by: `internships.html` (browse, filter), `saved.html` (saved list), `internship-details.html`.

| Key | Type | Meaning |
|---|---|---|
| `id` | number | Unique identifier for the offer |
| `company` | string | Company name |
| `avatar` | string | Two-letter initials shown in the company avatar |
| `color` | string | CSS hex color for the company avatar background |
| `title` | string | Internship / PFE offer title |
| `location` | string | City name |
| `wilaya` | string | Wilaya number and name (e.g. `"Wilaya 16 — Algiers"`) |
| `duration` | number | Internship length in months |
| `level` | string | Required academic level (e.g. `"Master 2 / 5th Year"`) |
| `stipend` | number | Monthly stipend in DZD (Algerian Dinar) |
| `sector` | string | Industry sector (e.g. `"Energy / AI"`) |
| `skills` | array of strings | Required technical skills |
| `deadline` | string | Application deadline date string |
| `daysLeft` | number | Days remaining before the deadline |
| `saved` | boolean | `true` if the student has bookmarked this offer |
| `applied` | boolean | `true` if the student has already applied |

---

### `siteData.applications` — Array of the student's application objects

Used by: `applications.html` (Kanban board), `dashboard.html` (KPI stats).

| Key | Type | Meaning |
|---|---|---|
| `id` | number | Unique identifier for the application |
| `internshipId` | number | Foreign key linking to `siteData.internships[].id` |
| `company` | string | Company name |
| `offer` | string | Internship offer title |
| `location` | string | City and wilaya |
| `stipend` | number | Monthly stipend in DZD |
| `status` | string | Pipeline stage: `"submitted"`, `"interviewing"`, `"offer"`, or `"signed"` |
| `statusLabel` | string | Human-readable label for the status badge |
| `badgeClass` | string | CSS class for the badge color (e.g. `"badge-blue"`) |
| `dotClass` | string | CSS class for the badge dot color (e.g. `"badge-dot blue"`) |
| `submittedDaysAgo` | number | How many days ago the application was submitted |

---

### `siteData.notifications` — Array of notification objects

Used by: `notifications.html` (notification list, filters, dismiss).

| Key | Type | Meaning |
|---|---|---|
| `id` | number | Unique identifier for the notification |
| `type` | string | Category: `"convention"`, `"interview"`, `"message"`, `"offer"`, or `"academic"` |
| `icon` | string | Emoji icon displayed in the notification row |
| `color` | string | CSS hex accent color for the notification type |
| `title` | string | Short notification headline |
| `body` | string | Full notification body text |
| `time` | string | Human-readable timestamp (e.g. `"2 hours ago"`) |
| `ref` | string | Reference label (e.g. `"Convention #DZ-SH-2026"`) |
| `urgent` | boolean | `true` if the notification is marked urgent (shown with red highlight) |
| `read` | boolean | `true` if the notification has been read |

---

### `siteData.profile` — Single profile object for the logged-in student

Used by: `profile.html` (display), `cv.html` (pre-fill form fields).

| Key | Type | Meaning |
|---|---|---|
| `id` | number | Unique identifier (matches `siteData.accounts[0].id`) |
| `name` | string | Student's full name |
| `avatar` | string | Two-letter initials |
| `avatarColor` | string | CSS hex color for the avatar |
| `degree` | string | Academic degree and year |
| `university` | string | Full university name and class year |
| `studentId` | string | PROGRES national student ID number |
| `email` | string | Student's official email address |
| `location` | string | Home address / city |
| `github` | string | Full URL of the student's GitHub profile |
| `skills` | array of objects | Each object: `{ name, badge, dot }` — the skill name and its CSS badge classes |
| `languages` | array of objects | Each object: `{ name, level, cssClass }` — language name, proficiency level, and CSS class |

---

## Sign-Up & Login Rules (Task 6)

### Login (`login.html`)
1. Username and password are looked up in `siteData.accounts` via `findAccount()`.
2. On success → redirect to `student/dashboard.html`.
3. On failure → show inline error in `#login-error`; clear the password field. No `alert()` is used.

### Sign-Up (`register.html`)
1. **Username must not already exist** in `siteData.accounts` (checked by `usernameExists()`).
2. **Email must not already exist** in `siteData.accounts` (checked by `emailExists()`).
3. **Password must be at least 8 characters** long.
4. **Confirm password must match** the password field.
5. On success → new account added to `siteData.accounts` via `addAccount()` and user is redirected to `login.html`.
6. All errors are shown inline in `#signup-error` (no `alert()`, no page reload).

### Internships (`student/internships.html`)
- Offers with `applied: true` are marked with the `applied` CSS class (greyed out).
- Keyword search filters by title, company, and sector.
- Wilaya and sector selects filter the list in real-time.
- Save/unsave button toggles `saved` on the data object.

### Applications (`student/applications.html`)
- Applications are grouped by `status` into 4 Kanban columns: Submitted, Interviewing, Offer, Signed.
- Offers with status `"offer"` show a "Decline" button that removes the card and shows a toast.

### Notifications (`student/notifications.html`)
- Unread notifications are highlighted; read ones are dimmed.
- Filter pills show All / Unread / Urgent subsets.
- "Mark All as Read" sets all `read` flags to `true`.
- Each notification has a dismiss (×) button that removes it from the list.

### Saved Internships (`student/saved.html`)
- Shows only internships with `saved: true`.
- Remove button sets `saved: false` and re-renders the list.

---

## Team — ENSIA · National Higher School of AI

**Member: Mazouz Abdelkodousse** — Student section (`student/`)
