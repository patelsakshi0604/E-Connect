# E-Connect: Mentorship Platform

E-Connect is a mentorship platform that connects **mentees** with experienced **mentors** and industry leaders ("moguls") in fields such as tech, agriculture, music, medicine, fashion, photography and more.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-6-CA4245?logo=reactrouter&logoColor=white)

![E-Connect home page](docs/screenshots/home.png)

## Features

- **Discover mentors**: browse 15 mentors across 10 categories, filter by category and sort by followers, rating or experience
- **Mentor profiles**: experience, followers, sessions, skills, reviews and similar mentors, each at its own URL (`/mentors/:id`)
- **Search**: one search bar finds mentors, skills, moguls, categories and courses (`/search?q=design`)
- **Sign up and log in** as a mentee or mentor, with form validation, a show/hide password toggle and clear error messages
- **Detailed profile forms** for mentors and mentees, with photo upload and preview
- **Follow mentors and join groups**: your choices are saved and your followed mentors show on **My Profile**
- **Categories, moguls, mentees, learning, blog and services** pages
- **Responsive** layout with a mobile menu, plus accessibility basics (labels, keyboard support, focus styles, skip link)
- Friendly **404 page**, and placeholder avatars with initials if a photo can't load

## Screenshots

| Mentors with filters | Mentor profile |
|---|---|
| ![Mentors](docs/screenshots/mentors.png) | ![Mentor profile](docs/screenshots/mentor-profile.png) |

| Sign up with validation | Search |
|---|---|
| ![Sign up](docs/screenshots/sign-up.png) | ![Search](docs/screenshots/search.png) |

<img src="docs/screenshots/mobile.png" width="300" alt="Mobile view">

## Tech stack

| | |
|---|---|
| UI | React 18 with function components and hooks |
| Build tool | Vite 5 |
| Styling | Tailwind CSS 3 |
| Routing | React Router 6 |
| Icons | lucide-react |
| State | React Context (`AuthContext`) saved to `localStorage` |
| Code quality | ESLint 9 (React, Hooks, Refresh rules) and PropTypes |

## Getting started

You need **Node.js 18 or newer** ([download](https://nodejs.org)).

```bash
git clone https://github.com/<your-username>/e-connect.git
cd e-connect
npm install
npm run dev
```

Then open the link shown in the terminal (usually **http://localhost:5173**).

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server with hot reload |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Check the code with ESLint |

## Project structure

```
src/
├── App.jsx                 # Routes
├── main.jsx                # Entry point
├── context/AuthContext.jsx # Login state, follows and group memberships
├── pages/                  # One file per page (Home, Mentors, MentorProfilePage, Search, …)
├── components/
│   ├── auth/               # Login / sign-up modal and detailed sign-up forms
│   ├── common/             # Button, BrandLogo, SmartImage, FollowButton
│   ├── layout/             # Header, navigation, page layout
│   ├── sections/           # Home page sections
│   └── …                   # Mentors, moguls, mentees, categories, profile, blog, learning
└── data/                   # Sample data (mentors, moguls, categories, courses, articles)
```

## Deploying

The app is a static site, so it can be hosted for free on **Vercel** or **Netlify**:

1. Push this repo to GitHub.
2. Import it on [vercel.com](https://vercel.com) or [netlify.com](https://netlify.com).
3. Build command: `npm run build`. Output folder: `dist`.

`vercel.json` and `public/_redirects` are already set up, so links like `/mentors/3` keep working when the page is refreshed.

## Notes

- This is a **front-end project**. Accounts, follows and joined groups are stored in your browser's `localStorage`, and **passwords are not stored or checked**. A real version would use a backend or a service such as Firebase Authentication.
- Mentor, mogul and course data is **sample data** in `src/data/`.
- Profile photos load from Unsplash. If a photo can't load, a coloured avatar with the person's initials is shown instead.

## Possible next steps

- A real backend and database for accounts and mentor data
- Booking mentorship sessions with a calendar
- Messaging between mentors and mentees
