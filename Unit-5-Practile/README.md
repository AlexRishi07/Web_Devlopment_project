# Practical 5 — Personal Portfolio Website (Deployment Guide)

## Folder Structure
- `index.html` — Main HTML5 portfolio page (Introduction, Skills, Projects, Contact)
- `css/styles.css` — External stylesheet with responsive layout
- `js/script.js` — Mobile navigation toggle, dynamic footer year, and contact form validation
- `images/profile.jpg` — Profile image

## How to Upload to GitHub
Open a terminal inside this folder and run:

```bash
git init
git add .
git commit -m "Add Practical 5 personal portfolio website"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```

## How to Deploy on Netlify
1. Log in at https://app.netlify.com/
2. Click **Add new site** → **Import an existing project**.
3. Choose **GitHub** and select your repository.
4. Leave build command blank and set publish directory to `.` (root).
5. Click **Deploy site** and copy your live URL.

## How to Deploy on Vercel
1. Log in at https://vercel.com/
2. Click **Add New** → **Project** and import your GitHub repository.
3. Click **Deploy** (no build settings needed for static HTML/CSS/JS).
4. Open the live URL and verify images, navigation links, and mobile responsiveness.
