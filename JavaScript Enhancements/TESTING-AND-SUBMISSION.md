# DeshAloof Website — Testing & Moodle Submission Guide

Use this document as a final checklist. Do not tick an item until you have personally completed and verified it.

## 1. Local website test

- [ ] Open `index.html` in a browser or run the folder using VS Code Live Server.
- [ ] Check that Home, Work, About, Services and Contact pages all open.
- [ ] Click every navigation link on each page.
- [ ] On the Work page, test All work, Events, Music & culture, Brand stories and Documentary filters.
- [ ] On the Contact page, submit the form empty and confirm required-field messages appear.
- [ ] Enter valid sample details and confirm the demo validation message appears.
- [ ] Confirm the email and telephone links open the expected apps.
- [ ] Confirm local `images/deshaloof-visual.svg` loads.
- [ ] Confirm externally hosted Unsplash sample images load.
- [ ] Check browser developer tools for missing files or obvious JavaScript errors.

**Important:** The contact form is front-end demonstration validation only. It does not send, save or email the form contents.

## 2. Responsive testing evidence

Use browser Developer Tools → Toggle Device Toolbar, or test on real devices. Suggested viewport sizes:

| Evidence | Suggested viewport | Suggested filename |
|---|---:|---|
| Mobile | 390 × 844 px | `screenshots/mobile-390x844.png` |
| Tablet | 768 × 1024 px | `screenshots/tablet-768x1024.png` |
| Desktop | 1440 × 900 px | `screenshots/desktop-1440x900.png` |

For each size, capture a screenshot that clearly shows the page layout. Also test scrolling and the navigation menu on mobile. Check that there is no unwanted horizontal scrolling, text remains readable, images fit their containers and all navigation controls can be used.

Create a `screenshots/` folder in the repository and place your real screenshots inside it. The screenshots are evidence and must be captured from your working website; do not use mockups or generated images as test evidence.

## 3. GitHub branch and Pull Request

Run these commands in Terminal from the project folder after connecting it to your GitHub repository:

```bash
git switch main
git pull origin main
git switch -c feature/personal-website-redesign

git add index.html work.html about.html services.html contact.html css js images README.md TESTING-AND-SUBMISSION.md
git commit -m "feat: build multi-page DeshAloof portfolio"
git push -u origin feature/personal-website-redesign
```

For a clear incremental history, make additional commits when you make real changes, for example:

```bash
git add css/style.css
git commit -m "style: add responsive layouts and visual system"

git add js/main.js work.html
git commit -m "feat: add portfolio filters and mobile navigation"

git add README.md TESTING-AND-SUBMISSION.md screenshots
git commit -m "docs: add project documentation and testing evidence"
```

Only make commits that reflect work you actually completed. Do not manufacture a development history after the fact.

On GitHub, open a Pull Request with:
- **Base branch:** `main`
- **Compare branch:** `feature/personal-website-redesign`
- **Suggested title:** `Redesign DeshAloof personal website`

Review the changed files and check for conflicts. Merge only when your lecturer's instructions and your own review allow it. The assignment says to create a PR and then review/merge it.

## 4. Publish with GitHub Pages

1. Push the project to your GitHub repository.
2. Open the repository's **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose branch `main` and folder `/ (root)`, then save.
5. Wait for the Pages deployment to complete.
6. Open the published URL and test all five pages and images.
7. Copy the live URL shown in the Pages settings. Do not guess the URL.

If you merge your feature branch after the Pages source is set to `main`, GitHub Pages should publish the merged version from `main`.

## 5. Moodle submission fields

Fill in these details after the GitHub work is genuinely complete:

- **GitHub repository URL:** [Paste your repository URL]
- **Redesign branch name:** `feature/personal-website-redesign`
- **GitHub Pages URL:** [Paste the published URL from repository Settings → Pages]
- **Pull Request URL:** [Paste the PR URL if Moodle allows or your lecturer requests it]
- **Screenshots:** Attach mobile, tablet and desktop screenshots.

Make sure your lecturer can access the repository and Pull Request. If the repository is private, grant the lecturer the required access.

## 6. Before final submission

- [ ] Replace sample stock photographs with your own original project images where possible.
- [ ] Review image rights and update the README image credits.
- [ ] Confirm the README reflection is between 150 and 250 words.
- [ ] Confirm HTML, CSS and JavaScript comments are meaningful and understood.
- [ ] Verify all relative file paths after uploading to GitHub.
- [ ] Verify the live GitHub Pages website.
- [ ] Confirm the branch and Pull Request target `main`.
- [ ] Capture and attach all three real screen-size screenshots.
- [ ] Confirm the Git history shows genuine incremental work.

## 7. Academic integrity reminder

Use this project as a foundation, then personalise it with your own portfolio content and be prepared to explain the HTML structure, CSS responsive breakpoints, JavaScript interactions, image paths and GitHub workflow. Your Git commit history should accurately show your actual development process.


## 8. JavaScript enhancements assignment — feature tests

- [ ] Switch between dark and light themes and confirm the preference remains when navigating between pages.
- [ ] On the homepage, check that the greeting matches the visitor's local time and the clock updates every second.
- [ ] Use Previous and Next on the slideshow; confirm the image, alt text, caption and slide count change.
- [ ] Type into the Contact message field and confirm the character count updates and the 500-character maximum is enforced.
- [ ] Submit the Contact form with missing or invalid values and confirm validation appears.
- [ ] Submit valid sample values and confirm the inquiry summary displays all entered information.
- [ ] Confirm the existing mobile navigation and portfolio category filters still work.
- [ ] Check browser Developer Tools → Console for JavaScript errors.
- [ ] Repeat tests on mobile, tablet and desktop screen sizes.

### JavaScript assignment Git branch

Use a new branch for this assignment, separate from the previous redesign branch. After confirming the previous work is merged into `main`, run:

```bash
git switch main
git pull origin main
git switch -c feature/javascript-enhancements
```

Make genuine incremental commits, for example:

```bash
git add js/script.js
git commit -m "feat: add theme switcher and live welcome clock"

git add index.html css/style.css
git commit -m "feat: add interactive featured work slideshow"

git add contact.html js/script.js css/style.css
git commit -m "feat: add contact character counter and inquiry summary"

git add README.md TESTING-AND-SUBMISSION.md
git commit -m "docs: document JavaScript enhancements and testing"

git push -u origin feature/javascript-enhancements
```

Only create commits for work actually completed. Open a Pull Request with base `main` and compare `feature/javascript-enhancements`.
