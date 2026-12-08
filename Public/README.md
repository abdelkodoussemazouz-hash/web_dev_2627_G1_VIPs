# DZ Talent Bridge (FinDZ) — Public Pages & Lab 6

This directory contains the public-facing pages for FinDZ (Home, Sign-In, Sign-Up) and the JavaScript files implemented for Lab 6.

---

## 1. Data Structure (`js/data.js`)
All static and initial dynamic data is defined in `siteData`.

### Explanation of Data Keys

#### A. `siteData.accounts`
Contains registered user accounts for login simulation (minimum 3 accounts required by Task 2 & Task 3).

| Key | Type | Meaning / Purpose |
|---|---|---|
| `id` | `number` | Unique numeric identifier for the account (e.g. `1`, `2`, `3`). |
| `name` | `string` | Full name of the user (e.g. `"Yacine Djadoune"`). |
| `address` | `string` | Physical address / city of the user. |
| `email` | `string` | User email address (e.g. `"yacine.djadoune@ensia.edu.dz"`). |
| `username` | `string` | Login username. |
| `password` | `string` | Account password. |
| `role` | `string` | Role / profile category (`"student"`, `"company"`, `"admin"`). |

#### B. `siteData.wilayas`
Contains Algerian Wilaya regional data and verified opportunity counts.

| Key | Type | Meaning / Purpose |
|---|---|---|
| `id` | `number` | Unique wilaya ID. |
| `name` | `string` | Name of the Wilaya (e.g. `"Algiers"`, `"Oran"`, `"Constantine"`). |
| `opportunities` | `number` | Count of active verified opportunities in this wilaya. |
| `active` | `boolean` | State indicating whether the chip is active / selected. |

#### C. `siteData.universities`
Contains partner universities and institutes.

| Key | Type | Meaning / Purpose |
|---|---|---|
| `id` | `number` | Unique institution ID. |
| `name` | `string` | Name of the university / school. |
| `wilaya` | `string` | Location Wilaya. |
| `students` | `number` | Approximate student enrollment. |

#### D. `siteData.internships`
Contains active verified PFE and internship listings.

| Key | Type | Meaning / Purpose |
|---|---|---|
| `id` | `number` | Unique internship offer ID. |
| `title` | `string` | Project or role title. |
| `company` | `string` | Hiring company or research lab. |
| `wilaya` | `string` | Placement wilaya. |
| `type` | `string` | Category (e.g. `"PFE / End-of-Studies"`, `"Pre-employment"`). |
| `stipend` | `number` | Monthly stipend amount in DZD. |
| `spots` | `number` | Number of open spots. |

---

## 2. Dynamic List Generation & Events (Task 4 — `js/home.js`)
Demonstrates Task 4 requirements:
- Hand-written cards removed from HTML; replaced with empty containers `#wilaya-list`, `#internships-list`, and `#universities-list`.
- Builder functions (`createWilayaElement`, `createInternshipCard`, `createUniversityCard`) create elements with `createElement`, `textContent`, `classList`, and `append()`.
- `render()` clears each container and dynamically rebuilds all lists from `siteData`.
- **Interactive Event & Rule for Testing**:
  - *Wilaya Chip Selection (`click` event)*: Clicking any wilaya chip triggers an event listener that updates `item.active` in `siteData.wilayas` and calls `renderWilayas()`. This dynamically updates the `.is-active` class, the peach indicator dot, and the active wilaya stats in the bar.

---

## 3. Authentication Function (`js/auth.js`)
- Function `findAccount(username, password)` returns the account object if both username/email and password match an entry in `siteData.accounts`, or `undefined` otherwise.
- Tested and verified in console output.

---

## 4. Login Simulation (Task 5 — `js/login.js`)
- Form submission intercepts the submit event with `preventDefault()`.
- Validates credentials using `findAccount(username, password)`.
- If credentials are invalid, an inline error message is displayed inside `<p id="login-error" role="alert">` without using `alert()`.
- Verifies profile role against the active tab (Student vs Company) and redirects to:
  - `../student/dashboard.html` for Student accounts.
  - `../company/dashboard.html` for Company accounts.

---

## 5. Registration Simulation (Task 6 — `js/signup.js`)
- **Validation Rules**:
  1. **Password Length**: Passwords must be at least 6 characters long.
  2. **Password Confirmation**: Password and Confirm Password fields must match.
  3. **Unique Email & Username**: The email and generated username must not already exist in `siteData.accounts`.
- **Submission Action**:
  - Valid registration pushes a new account object to `siteData.accounts`.
  - Automatically redirects to the corresponding portal:
    - `../student/dashboard.html` for new students.
    - `../company/dashboard.html` for new companies.
