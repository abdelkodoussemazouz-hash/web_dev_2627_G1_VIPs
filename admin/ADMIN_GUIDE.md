# Admin Section Guide

This file explains how the `admin/` section works.

It is written in plain language so it is easy to read later.

## 1. What the admin section is

The admin section is the part of the website used by an admin.

From these pages, an admin can:
- see the main numbers on the dashboard,
- see users (students, companies, and university staff),
- approve companies,
- approve internship offers,
- follow complaints,
- check company ratings,
- sign in on the admin login page.

All admin pages use the same design:
- `admin/css/admin.css` for the look (colors, layout, buttons, table, cards)
- `admin/js/data.js` for the data
- small JavaScript files in `admin/js/` for page behavior

## 2. Files in `admin/`

### HTML pages
- `admin/login.html` — admin sign in page.
- `admin/dashboard.html` — main admin page with numbers and a wilaya table.
- `admin/users.html` — list of users.
- `admin/verifications.html` — companies waiting for approval.
- `admin/offers.html` — internship offers waiting for approval.
- `admin/reports.html` — complaints/problems.
- `admin/feedback.html` — company ratings.

### CSS
- `admin/css/admin.css` — all styles for the admin pages.

### JavaScript
- `admin/js/data.js` — all the sample data.
- `admin/js/dom.js` — small helper functions used by other JS files.
- `admin/js/auth.js` — login check function.
- `admin/js/login.js` — code for the login form.
- `admin/js/dashboard.js` — code for the dashboard page.
- `admin/js/users.js` — code for the users page.
- `admin/js/verifications.js` — code for company checks.
- `admin/js/offers.js` — code for internship offers.
- `admin/js/reports.js` — code for complaints.
- `admin/js/feedback.js` — code for ratings.

## 3. How the data works

The main data is in `admin/js/data.js`.

It creates one object:

```js
const siteData = { ... }
```

Inside `siteData` there are lists (arrays):

- `siteData.accounts` — admin accounts that can sign in.
- `siteData.users` — users shown on the Users page.
- `siteData.companies` — companies shown on the Company checks page.
- `siteData.offers` — offers shown on the Internship offers page.
- `siteData.reports` — complaints shown on the Problems page.
- `siteData.feedback` — ratings shown on the Ratings page.
- `siteData.wilayas` — wilaya rows shown on the Dashboard.

Each item has an `id`. Numbers are real numbers (not text), so the code can
calculate totals and averages.

## 4. How data goes to the page

This is the normal flow:

1. The HTML page loads.
2. The page loads `js/data.js` first.
3. The page loads `js/dom.js` (helper functions).
4. The page loads its own script (for example `js/users.js`).
5. The script finds the right place in the HTML with `document.querySelector(...)`.
6. The script reads data from `siteData`.
7. The script creates HTML elements with `document.createElement(...)`.
8. The script puts text with `textContent`.
9. The script adds elements to the page with `append(...)` or `replaceChildren(...)`.

This means the page content comes from JavaScript data, not from hard-coded rows.

## 5. Shared helper functions (`admin/js/dom.js`)

### `makeElement(tag, className, text)`
This function creates a new HTML element.

- `tag` = the element type, like `"div"`, `"p"`, `"tr"`, `"button"`.
- `className` = the CSS class to use (can be empty).
- `text` = the text to show inside the element.

Example:

```js
makeElement("p", "item-note", "Hello")
```

This makes a `<p class="item-note">Hello</p>` element.

### `matchesSearch(text, query)`
This checks if `text` contains `query`.

It makes both lowercase, so search is not case-sensitive.
It also removes extra spaces from the search text.

This is used by the search boxes.

## 6. Login page (`admin/login.html`)

### What the page contains
- The finDZ logo (same logo used in the student section).
- A username input.
- A password input.
- A "Log in" button.
- An empty error message area (`id="login-error"`).
- A demo account hint.

### How it works
The form has `id="login-form"`.
The script `admin/js/login.js` listens for the form `submit` event.

When the user clicks "Log in":
1. `event.preventDefault()` stops the normal page reload.
2. The code reads the username and password.
3. The username is cleaned with `trim()` to remove spaces at the start/end.
4. It calls `findAccount(username, password)` from `admin/js/auth.js`.
5. If no account is found:
   - show: `Wrong username or password. Please try again.`
   - clear the password field
   - put the cursor back in the password field
6. If an account is found:
   - clear the error
   - go to `dashboard.html` with `window.location.href = "dashboard.html"`.

### `findAccount(username, password)` (`admin/js/auth.js`)
This function looks inside `siteData.accounts`.

It returns the first account where:
- the username is the same, and
- the password is the same.

If there is no match, it returns `undefined`.

### Demo accounts
- `yacine` / `Admin2026!`
- `nadia` / `Mesrs2026#`
- `omar` / `AdminDZ26@`

## 7. Dashboard (`admin/dashboard.html` + `admin/js/dashboard.js`)

### What the page shows
- 4 stat cards (students, approved companies, internship agreements, rules followed).
- A table of wilayas.
- A search box.
- A link/button: "Open reports page" goes to `reports.html`.

### Important HTML parts
- `id="stat-conventions"` — where the total agreements number is shown.
- `id="stat-compliance"` — where the average rules-followed percent is shown.
- `id="wilaya-body"` — the table body. It starts empty.
- `id="dashboard-status"` — message shown after clicking a `View` button.
- `id="search"` — the search input.

### How it works

#### `createWilayaRow(wilaya)`
This makes one table row (`<tr>`) for one wilaya.

It shows:
- wilaya code and name
- universities
- number of agreements
- rules followed percent
- a "View" button

It also adds:
- `row.dataset.id = wilaya.id` (stores the id on the row)
- a badge class:
  - `green` when compliance is 99 or more
  - `amber` when compliance is lower

#### `renderDashboard()`
This function:
1. builds all rows from `siteData.wilayas`
2. puts them in the table with `replaceChildren(...)`
3. calculates total agreements with `reduce(...)`
4. calculates average compliance
5. updates the two stat cards

The calculations:
- total agreements = sum of `wilaya.conventions`
- average compliance = sum of `wilaya.compliance` divided by number of wilayas

#### Search
The search input listens to the `input` event.

For each row, the code checks the row text.
If the text matches the search, the row is shown.
If not, the row is hidden with `row.hidden = ...`.

#### View action
Each `View` button has `data-action="view"`.

One click listener is added to the table body (`#wilaya-body`).
When a `View` button is clicked:
1. the code finds the table row of that button
2. it reads `row.dataset.id`
3. it finds the matching wilaya in `siteData.wilayas`
4. it writes the wilaya details (agreements, rules followed, universities)
   into `#dashboard-status`

So the button always shows a useful message below the title.

## 8. Users page (`admin/users.html` + `admin/js/users.js`)

### What the page shows
- A table of users.
- Tabs to filter by role.
- A search box.

### Important HTML parts
- `id="users-body"` — table body.
- `id="users-status"` — message shown after clicking a `View` button.
- `id="search"` — search input.
- `.tab` buttons with `data-filter`:
  - `all`
  - `student`
  - `enterprise`
  - `dean`

### Important variables
- `activeRole` — which tab is selected now. Starts as `"all"`.
- `searchQuery` — current text in the search box.
- `roleNames` — friendly names for roles.

### How it works

#### `createUserRow(user)`
Builds one table row for one user.

It shows:
- avatar initials
- name
- id/identifier
- role and place
- wilaya
- status badge
- "View" button

The status badge uses the color from `user.statusTone`.
Each row also stores `row.dataset.id = user.id`, so the `View` button can
find the user again.

#### `updateTabCounts()`
Counts how many users are in each group and writes the number on each tab.

Example: `Students (3)`.

#### `renderUsers()`
This function:
1. filters users by selected role
2. filters users by search text
3. shows matching rows
4. if nothing matches, shows: `No users found. Try a different search.`

#### Tabs
When a tab is clicked:
- `activeRole` changes
- the selected tab gets `aria-selected="true"`
- other tabs get `aria-selected="false"`
- `renderUsers()` runs again

#### Search
When the user types in the search box:
- `searchQuery` is updated
- `renderUsers()` runs again

#### View action
Each `View` button has `data-action="view"`.

One click listener is added to the table body (`#users-body`).
When a `View` button is clicked:
1. the code finds the table row of that button
2. it reads `row.dataset.id`
3. it finds the matching user in `siteData.users`
4. it writes the user details (identifier, place, wilaya, status)
   into `#users-status`

So the button always shows a useful message below the title.

## 9. Company checks (`admin/verifications.html` + `admin/js/verifications.js`)

### What the page shows
A list of companies waiting for approval.

### Important HTML parts
- `id="q-title"` — title with the number of waiting companies.
- `id="verification-status"` — message after an action.
- `id="verification-list"` — the list container.
- `id="search"` — search box.

### How it works

#### `createCompanyItem(company)`
Builds one card/item for one company.

It shows:
- company initials
- company name and wilaya
- CNRC, NIF, and details
- a green badge like `Checks passed: 100%`
- an `Approve company` button

The approve button has `data-action="approve"`.

#### `renderVerifications()`
This function:
1. keeps only companies with `status === "pending"`
2. updates the title count
3. filters by search
4. shows the items
5. if no items, shows a friendly message

#### Approve action
The code uses one click listener on the whole list (event delegation).

When an Approve button is clicked:
1. find the clicked button
2. find the company by `data-id`
3. change `company.status` to `"approved"`
4. show a message like `Biopharm R&D Division is now approved.`
5. run `renderVerifications()` again

Because the status is now not `pending`, that company disappears from the list.

## 10. Internship offers (`admin/offers.html` + `admin/js/offers.js`)

### What the page shows
A list of offers waiting for approval.

### Important HTML parts
- `id="o-title"` — title with count.
- `id="offer-status"` — action message.
- `id="offer-list"` — list container.
- `id="search"` — search box.

### How it works

#### `createOfferItem(offer)`
Builds one offer card.

It shows:
- company initials
- offer title
- pay, supervisor, wilaya
- a note
- `Waiting for review` badge
- `Approve offer` button

#### `renderOffers()`
Shows only offers where `status === "pending"`.
It also updates the title count and handles search.

#### Approve action
When `Approve offer` is clicked:
- offer status becomes `"approved"`
- a message is shown
- the list is rendered again

## 11. Problems page (`admin/reports.html` + `admin/js/reports.js`)

### What the page shows
A list of complaints.

### Important HTML parts
- `id="r-title"` — title with open/solved counts.
- `id="report-status"` — action message.
- `id="report-list"` — list container.
- `id="search"` — search box.

### How it works

#### `createReportItem(report)`
Builds one complaint card.

It shows:
- mark/icon
- reference and title
- summary
- note
- badge: `Open` or `Solved`
- button:
  - open complaint: `Mark as solved` with `data-action="resolve"`
  - solved complaint: `Reopen case` with `data-action="reopen"`

#### `renderReports()`
This function:
1. counts open and solved complaints
2. updates the title
3. filters by search
4. shows the list

#### Solve and Reopen actions
One click listener is added to the list (`#report-list`).

When `Mark as solved` is clicked:
- report status becomes `"resolved"`
- a message is shown
- `renderReports()` runs again

When `Reopen case` is clicked:
- report status becomes `"open"`
- a message is shown
- `renderReports()` runs again

The title counts also change.

## 12. Ratings page (`admin/feedback.html` + `admin/js/feedback.js`)

### What the page shows
Company ratings and an average score.

### Important HTML parts
- `id="f-title"` — title with average score.
- `id="feedback-status"` — action message.
- `id="feedback-list"` — list container.
- `id="search"` — search box.

### How it works

#### `createFeedbackItem(feedback)`
Builds one rating card.

It shows:
- company initials
- company name
- finished internships
- recommendation percent
- university satisfaction
- score out of 5
- button:
  - `Mark as checked` if not checked yet
  - `Checked ✓` if already checked

#### `renderFeedback()`
This function:
1. calculates average score with `reduce(...)`
2. updates the title
3. filters by search
4. shows the cards

#### Check action
When `Mark as checked` is clicked:
- feedback status becomes `"audited"`
- a message is shown
- `renderFeedback()` runs again

The button becomes disabled after checking.

## 13. The logo

The admin pages now use the same logo as the student section:

```html
<img src="../logo/official.svg" alt="FinDZ logo" class="logo-img">
```

This file is:
- `logo/official.svg` (in the project root)

The path `../logo/official.svg` works from files inside `admin/`.

## 14. How to test

Run these commands from the project root:

```bash
cd /home/imad/Work/web_dev_2627_G1_VIPs
node --check admin/js/*.js
```

To do a quick browser test, open:
- `admin/login.html`
- `admin/dashboard.html`
- `admin/users.html`
- `admin/verifications.html`
- `admin/offers.html`
- `admin/reports.html`
- `admin/feedback.html`

Manual checks:
- Login: wrong password shows error, correct password goes to dashboard.
- Dashboard: table rows show, `View` shows wilaya details, and search filters rows.
- Users: tab buttons filter users, `View` shows user details, and search filters users.
- Company checks: `Approve company` removes the company from waiting list.
- Offers: `Approve offer` removes the offer from waiting list.
- Problems: `Mark as solved` changes the complaint to solved, and `Reopen case` changes it back to open.
- Ratings: `Mark as checked` disables the button and shows a message.

## 15. Important note

This is a front-end demo.

The data is stored in JavaScript (`admin/js/data.js`), not in a real database.
So when you refresh the page, the original data comes back.
