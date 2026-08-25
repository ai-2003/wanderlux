# WanderLux Travel Agency Website

A responsive travel agency website built with HTML5, CSS3 and vanilla JavaScript for
**ICT502 – Internet and Web Development, Assessment 2 (Individual Coding Project)**.

WanderLux is a fictional Melbourne travel agency offering personalised holiday planning,
guided tours, custom packages, flights and hotels, and honeymoon specials. The site gives the
business an online presence, showcases destinations and packages, lets visitors estimate a trip
cost, and lets them request an appointment or send a message.

---

## Student details

```text
Student Name: Rupali Thakur
Student ID:   S20260577
Unit:         ICT502 - Internet and Web Development
Assessment:   Assessment 2 - Individual Coding Project
```

---

## Technologies used

- HTML5 (semantic elements: `header`, `nav`, `main`, `section`, `article`, `form`, `footer`)
- CSS3 (custom properties, flexbox, CSS grid, media queries, transitions)
- Vanilla JavaScript (no frameworks or build tools)
- Google Fonts – Inter and Poppins
- OpenStreetMap embed for the contact page map
- Web3Forms for contact form email delivery
- Inline SVG for icons and the logo

No frameworks, no build step, no server and no database are required.

---

## Pages

| File | Page | What it contains |
|------|------|------------------|
| `index.html` | Home | Rotating destination banner, agency intro, featured destinations, popular packages, why choose us, statistics, testimonials, call to action |
| `destinations.html` | Destinations & Services | The four services (holiday packages, guided tours, flights & hotels, honeymoon specials) and six destination package cards |
| `calculator.html` | Trip Cost Calculator | Interactive JavaScript cost estimator plus the rate table it uses |
| `appointment.html` | Appointment Request | Consultation request form with JavaScript validation |
| `about.html` | About Us | Company background, mission, purpose, service values, three travel consultants |
| `contact.html` | Contact | Business address, phone, email, opening hours, embedded map and contact form |

---

## Folder structure

```text
wanderlux/
├── index.html
├── destinations.html
├── calculator.html
├── appointment.html
├── about.html
├── contact.html
├── favicon.svg
├── README.md
├── css/
│   └── style.css
├── js/
│   ├── main.js         (mobile menu, banner, scroll animation, footer year)
│   ├── calculator.js   (trip cost calculator)
│   └── forms.js        (appointment and contact form validation)
└── images/
    ├── bali.jpg
    ├── paris.jpg
    ├── tokyo.jpg
    ├── maldives.jpg
    ├── dubai.jpg
    ├── sydney.jpg
    ├── consultant-1.jpg
    ├── consultant-2.jpg
    └── consultant-3.jpg
```

---

## How to open the site locally

1. Download or clone the project folder.
2. Double-click `index.html` to open it in a browser.

Everything works from the file system. If you would rather use a local server (useful for
testing the contact form), run one of these from inside the project folder:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000> in your browser.

---

## How the trip cost calculator works

The calculator lives in `js/calculator.js`. It uses a fixed daily rate for each destination and a
multiplier for the travel style:

```javascript
var destinationRates = {
    bali: 220, paris: 320, tokyo: 290,
    maldives: 420, dubai: 310, sydney: 250
};

var travelStyleMultipliers = {
    budget: 0.85, standard: 1, luxury: 1.45
};
```

The formula is:

```text
base cost      = daily rate x travellers x days
estimated cost = base cost x travel style multiplier
```

**Worked example:** 2 travellers to Bali for 5 days on a Standard package
`220 x 2 x 5 = 2200`, then `2200 x 1.00 = $2,200`.

Before calculating, the script checks that a destination is selected, that travellers and days
are whole numbers greater than zero, and that a travel style is selected. Errors appear inline
under the field that caused them. The result is shown in a styled card with a full breakdown and
the disclaimer that the figure is an estimate only. The **Reset** button clears the form, the
errors and the result.

---

## How the contact form works

The contact form on `contact.html` is validated in the browser by `js/forms.js` (name, valid
email, subject and a message of at least 10 characters). Once it passes validation the form data
is posted to **Web3Forms**, a free service that emails static-site form submissions without a
backend.

### Setup step required before the form can send email

The project ships with a placeholder instead of a real key, so no email is sent until you add
your own:

1. Go to <https://web3forms.com> and enter your email address to get a free access key.
2. Open `contact.html` and find this line:

   ```html
   <input type="hidden" name="access_key" value="YOUR_WEB3FORMS_ACCESS_KEY">
   ```

3. Replace `YOUR_WEB3FORMS_ACCESS_KEY` with the key that was emailed to you.
4. Save, redeploy, and submit a test message.

Until that key is added, the form validates normally and then shows an on-page notice explaining
that it is not connected to an inbox yet. Nothing is sent and no email address is exposed.

The appointment form on `appointment.html` is a demonstration request form. It validates in the
browser and shows a success message, but it does not send email.

---

## Deployment

All paths in the project are relative and all filenames are lowercase, so the folder can be
uploaded as-is.

### GitHub Pages

1. Create a new public repository on GitHub.
2. Upload the contents of the `wanderlux` folder (with `index.html` in the repository root).
3. Go to **Settings → Pages**.
4. Under *Build and deployment*, choose **Deploy from a branch**, select `main` and `/ (root)`.
5. Save and wait a minute. The site appears at `https://<username>.github.io/<repository>/`.

### Netlify

1. Sign in at <https://netlify.com>.
2. Drag the `wanderlux` folder onto the *Deploy* area, or connect the GitHub repository.
3. Leave the build command empty and set the publish directory to the project root.

After deploying, add the live URL to the student details section above.

---

## Accessibility and SEO notes

- Every page has a unique title, a meta description and a single `h1`.
- Semantic HTML5 landmarks are used throughout, with a skip link to the main content.
- All images have descriptive alt text and the map iframe has a title.
- Every form control has a matching `<label for="...">` and inline error messages.
- Focus outlines are visible on links, buttons and form fields.
- The mobile menu can be opened with the keyboard and closed with the Escape key.
- Scroll animations are switched off for visitors who prefer reduced motion.

---

## Note on images

The photographs in `images/` are royalty-free travel and business photos supplied for this
project. They were converted to progressive JPEG and resized so that no single image is larger
than about 300 KB, which keeps the pages quick to load on a phone.

| File | Used on |
|------|---------|
| `bali.jpg` | Home banner, inner page banners, Bali cards |
| `paris.jpg` | Home banner, Paris cards |
| `tokyo.jpg` | Tokyo cards, About page |
| `maldives.jpg` | Home banner, Maldives cards |
| `dubai.jpg` | Dubai cards, About page |
| `sydney.jpg` | Home introduction, Sydney cards |
| `consultant-1.jpg` … `consultant-3.jpg` | Travel consultant profiles on the About page |

Every image has descriptive alt text that matches what is actually in the photograph.
