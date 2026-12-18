# DeshAloof Productions — Personal Website Redesign

**Creator:** DeshAloof / Deshawn McQueen  
**Project:** Multi-page creative portfolio website  
**Technologies:** HTML5, CSS3, JavaScript and Git/GitHub

## Website overview
A responsive portfolio website for DeshAloof Productions, a Grenada-based videography, photography and content production brand. The website introduces the creator, presents selected work, explains creative services and provides a project inquiry page.

## Redesign summary
The redesign uses a cinematic dark visual identity with warm gold accents, large editorial typography, image-led sections and a consistent navigation/footer system. The website is separated into five pages: Home, Work, About, Services and Contact. The Work page includes category filters, the navigation collapses on smaller screens, and the contact page includes client-side form validation.

## Technologies
- HTML5 semantic elements (`header`, `nav`, `main`, `section`, `article`, `figure`, `footer`)
- CSS3, custom properties, Flexbox, CSS Grid and media queries
- Vanilla JavaScript for mobile navigation, gallery filtering, copyright year and form validation
- Git and GitHub for version control

## Directory structure
```text
deshaloof-portfolio/
├── index.html
├── work.html
├── about.html
├── services.html
├── contact.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── main.js
└── images/
    └── (add your locally stored portfolio images here)
```

## Viewing the website
1. Download or clone the repository.
2. Open `index.html` in a modern web browser.
3. For local development, use the VS Code Live Server extension or another local static server.
4. An internet connection is required for Google Fonts and the externally hosted sample photographs.\n5. To publish with GitHub Pages, open the repository's **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save. After GitHub finishes publishing, copy the live URL shown in Settings → Pages into your Moodle submission.

## Responsive design approach
The layout uses a fluid content container, CSS Grid and Flexbox. Media queries at 850px and 600px adjust the navigation, typography, grids, spacing and form layout for tablet and mobile screens. Images use responsive sizing and `object-fit: cover`; the mobile navigation is controlled by JavaScript and exposes its expanded state with `aria-expanded`. Reduced-motion preferences are also respected.

## Image credits and replacement note

The temporary remote photographs in `index.html` and `work.html` are served by Unsplash's image CDN. The exact image source URLs currently used are listed below; check each image's current Unsplash page and license before publishing, and add the photographer's name and source-page link here if you choose to provide voluntary attribution:

- Live event crowd: [Unsplash image](https://images.unsplash.com/photo-1501386761578-eac5c94b800a)
- Music performance: [Unsplash image](https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f)
- Event production: [Unsplash image](https://images.unsplash.com/photo-1531058020387-3be344556be6)
- Fashion / brand portrait: [Unsplash image](https://images.unsplash.com/photo-1529139574466-a303027c1d8b)
- Ocean / documentary: [Unsplash image](https://images.unsplash.com/photo-1518837695005-2083093ee35b)
- Music studio: [Unsplash image](https://images.unsplash.com/photo-1516280440614-37939bbacd81)

The About page uses the locally stored `images/deshaloof-visual.svg` artwork created for this project. Replace the temporary Unsplash photographs with original DeshAloof project stills before final submission/public launch, and update this credit list accordingly. Do not present stock placeholder images as your own client work.

## Contact
- Email: deshaloof@gmail.com
- Phone: +1 (473) 420-9465
- Instagram: https://www.instagram.com/desh_squadd/
- YouTube: https://www.youtube.com/@DeshAloof

## Development reflection (approximately 190 words)
During this redesign, I focused on transforming a basic personal website into a more complete creative portfolio for DeshAloof Productions. I organised the content into separate pages so visitors can quickly understand who I am, view my work, explore my services and contact me about a project. I used semantic HTML elements to make the structure clearer and easier to maintain. CSS Grid, Flexbox and media queries helped me create layouts that adapt to desktop, tablet and mobile screens. I also used JavaScript to add a mobile navigation menu, category filters for the portfolio and basic contact form validation.

One challenge was keeping the design consistent across several pages while making sure each page still had a clear purpose. Sharing one stylesheet and one JavaScript file helped reduce repeated code. Another important lesson was that a form can validate information in the browser without actually delivering a message; a real form service or backend is still needed for submissions. Working with Git branches and Pull Requests provides a safer way to develop because changes can be reviewed before they are merged into the main branch. Overall, this project improved my understanding of responsive design, semantic structure, accessibility and version control.

## GitHub workflow for the assignment
Run these commands from the project directory after creating or cloning your GitHub repository:

```bash
git switch main
git pull origin main
git switch -c feature/personal-website-redesign

git add .
git commit -m "feat: build multi-page DeshAloof portfolio"
git push -u origin feature/personal-website-redesign
```

Then create a Pull Request on GitHub:
- **Base:** `main`
- **Compare:** `feature/personal-website-redesign`
- **Title:** `Redesign DeshAloof personal website`

Review the changes and merge the Pull Request when ready. Do not claim the PR has been created or merged until those actions are completed on GitHub.


## JavaScript enhancements assignment

The existing DeshAloof website has been enhanced using a dedicated external `js/script.js` file, linked from all five HTML pages with the `defer` attribute. The original `js/main.js` is retained for the mobile menu, portfolio category filters and existing form validation.

### Five JavaScript features

1. **Dark/light theme toggle:** Visitors switch the site's appearance. The choice is saved in `localStorage` and restored on subsequent page visits.
2. **Welcome message and live digital clock:** The homepage reads the visitor's local hour to display a time-appropriate greeting and updates the local date and time every second.
3. **Featured-work slideshow:** Previous and Next buttons dynamically update the image, alternative text, category, title and slide count.
4. **Contact message character counter:** The project message field displays the number of characters entered out of its 500-character maximum and highlights the counter near the limit.
5. **Contact form value retrieval and summary:** JavaScript reads the visitor's name, email, service selection and message using `FormData`, then creates a safe on-page summary using DOM methods. This is a demonstration; it does not send or store messages.

The previous portfolio category filter is retained as an additional interactive feature. A back-to-top control is also included as a usability enhancement.

### Technologies and JavaScript methods

HTML5, CSS3, vanilla JavaScript (ES6), DOM selection and creation methods, event listeners (`click`, `input`, `submit`, `scroll`), `Date`, `Intl.DateTimeFormat`, `FormData`, `localStorage`, and `window.scrollTo`.

### Updated directory structure

```text
deshaloof-portfolio/
├── index.html
├── work.html
├── about.html
├── services.html
├── contact.html
├── README.md
├── TESTING-AND-SUBMISSION.md
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   └── script.js
└── images/
    ├── deshaloof-visual.svg
    └── (add original portfolio photographs here)
```

### Running the website

Open `index.html` in a browser or run the project folder using VS Code Live Server. Keep the `css`, `js` and `images` folders in their relative locations. An internet connection is required for Google Fonts and sample Unsplash images.

### JavaScript development reflection

For this enhancement, I added five JavaScript features to the existing DeshAloof Productions website. The theme switcher lets visitors choose a light or dark appearance, while the homepage greeting and digital clock respond to the visitor's local time. I also created a featured-work slideshow with Previous and Next controls. On the contact page, a character counter helps visitors stay within the message limit, and the form retrieves the entered values and displays an inquiry summary.

One challenge was integrating the new functions without interfering with the website's existing mobile navigation, portfolio filters and styling. I addressed this by keeping the new implementation in an external JavaScript file and checking whether each page contains the elements needed by a feature before attaching event listeners. I learned how to select elements, listen for events, update text and attributes, create DOM elements, and use browser features such as `Date`, `FormData` and `localStorage`.

For version control, I will create a separate `feature/javascript-enhancements` branch, commit each meaningful stage, push the branch and open a Pull Request targeting `main`. I will test the features at mobile, tablet and desktop sizes before merging and submitting the repository through Moodle.
