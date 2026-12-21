# Alderbrook University — University Website & Campus Portal

A self-contained university website inspired by the image-led, content-rich structure of the reference site. This project uses original Alderbrook University branding and local pages. It is not affiliated with Alliance University and does not forward portal sign-ins or applications to another website.

## Requirements

- Node.js 22.5 or later (the project uses Node's built-in `node:sqlite` module)
- npm is used to install React, Material UI and the build tools. An internet connection is needed for the high-resolution campus photographs.

## First run

1. In PowerShell, open this project folder.
2. Run `.\setup-admin.ps1` in PowerShell and follow the prompts to create the first administrator.
3. Run `npm install` and then `npm run build`.
4. Run `npm start`.
5. Open `http://localhost:3000` in a browser.

The homepage and Campus page use separate, automatically advancing 11-photo galleries with generic, unbranded campus and student-life imagery. Images are served at high resolution and labeled with Alderbrook-focused captions; the galleries use slow zoom, crossfade, slide controls, and pause buttons. The homepage hero rotates automatically between three slides. The Campus and Contact pages include interactive Google Maps views with directions links. The programme catalogue is bundled for static page previews. Portal sign-in, application submissions, and inquiry flows require the local Node server. The server listens on the local computer only. The SQLite database is created in the `data` folder and persists between runs. To reset the demonstration, stop the server and remove the database and its `-shm` / `-wal` companion files.

## Accounts and records

- Students, faculty, and alumni can register through `signup.html`.
- The administrator creates the first admin account with the setup tool. Admins can create student and faculty records in `admin.html`.
- Sign-ins use salted scrypt password hashes and an HttpOnly session cookie. Passwords are never stored in plain text. New passwords must be 12–128 characters and include uppercase and lowercase letters, a number, and a symbol.
- Application inquiries, contact messages, accounts, attendance, and internal marks are stored in SQLite.
- The Admissions form stores applicant name, contact details, nationality, study level, programme, intake, prior qualification, optional entrance exam details, consent, and a reference number. Administrators can review submitted records in the private portal and download all application rows as `alderbrook-applications.csv`.
- Student and faculty portals show the records associated with their signed-in account.

## Programme and fee references

The Academics and Admissions pages include a broad 2027–28 programme directory and selected INR/USD fee schedules. Alderbrook University is fictional: programme and fee content is illustrative reference material adapted from publicly published university catalogues and circulars, not an Alderbrook offer or quote. Programme availability, eligibility, dates, exchange rates, additional charges, and payment schedules must be confirmed against the institution's current offer documents. The local application form is a demonstration inquiry record; it does not collect payments or documents and does not make admission decisions.

This is a local development and classroom demonstration. Before public deployment, add HTTPS, backups, operational monitoring, account recovery, stronger request throttling, and an institution-approved data retention policy. Do not enter real sensitive student data into an internet-exposed development server.

## Required pages

`about.html`, `academics.html`, `admissions.html`, `alumini-login.html`, `campus.html`, `contact.html`, `downloads.html`, `faculty.html`, `faculty-login.html`, `faq.html`, `index.html`, `international.html`, `login.html`, `placements.html`, `privacy.html`, `research.html`, `scholarships.html`, `student-login.html`, and `terms.html`.

The project also includes `signup.html`, `admin.html`, and `alumni-login.html` as a correctly-spelled alias.

## Faculty directory

The homepage displays 12 academic schools, 17,400+ students, 1,470+ faculty and mentors, and 100+ societies. `faculty.html` contains 45 searchable sample faculty cards across all 12 schools. Each card opens an individual profile with a portrait, illustrative biography and degree background, and links to its associated programme titles. The Academics page includes a school selector showcase and a cross-school faculty preview. Names, biographies, credentials, teaching assignments, and portraits are fictional demonstration content; portrait images are loaded from RandomUser and require an internet connection.




## Local landing routes

Run `start.bat` and keep its terminal open. The original Alderbrook design is available at these local addresses.

- Home — http://localhost:3000/
- About — http://localhost:3000/about
- Academics — http://localhost:3000/academics
- Departments — http://localhost:3000/departments
- Admissions — http://localhost:3000/admissions

## Clean page URLs

The Node.js server serves each page at a clean URL, including `/index`, `/about`, `/academics`, `/admissions`, `/faculty`, `/departments`, and `/student-login`. Old .html links redirect to their clean URLs. The shared navigation uses React and Material UI. Run `npm run build` after editing `src/material-navigation.jsx`. The compiled navigation is included for convenience.
