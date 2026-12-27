# Shabhareesh.S — Multi-page Resume & Bio-data Portfolio

BCSL504 Web Technology Lab • Assignment 1

## 1. Run the website
1. Extract the ZIP file.
2. Open the extracted folder in Visual Studio Code (File > Open Folder).
3. Open index.html directly in your browser, or install Live Server and select "Open with Live Server".
4. Click Home, Resume and Bio-data in the navigation. They are separate HTML documents.
5. Every visual asset, web font and jQuery is local; no build system, server, CDN or internet is needed for local use.

## 2. Personalize the website
- Name: Shabhareesh.S
- Education: Bachelor of Engineering in Computer Science Engineering, fifth semester, PES Institute of Technology & Management. Expected graduation: 2028.
- PUC: Vikasa PU College; SSLC: Sri Adichunchanagiri Shikshana Trust, Shivamogga.
- Skills: Python, C and Java (basic). MediConnect is included as an academic project; verify the description.
- Your uploaded portraits were edited with AI-assisted orange and neutral studio backgrounds and are included. Review their likeness before publishing. To replace a picture, update the image file and the matching img src in index.html or biodata.html.
- Email and LinkedIn have been added as clickable links. Review these and your photographs before publishing because GitHub Pages will be public.
- Hometown: Shivamogga, Karnataka. Languages: Kannada, English and Tamil. Hobbies: gaming, painting and artwork.
- Achievements and certifications were not supplied and are omitted. You may add verified ones later.
- The CSS uses local open-source Space Grotesk, Manrope and Bebas Neue fonts. Change colors by editing :root in style.css.
- Do not publish your private address, phone number, government ID, birth date or other sensitive information.

## 3. Project file structure
- index.html — Home and introduction
- resume.html — Education, skills, project and print option
- biodata.html — Personal and academic data
- style.css — Shared layout, styling, responsive media queries and print styles
- script.js — Mobile menu, active navigation, print and jQuery effects
- fonts/ — Bundled fonts and their licenses
- images/ — your two portfolio portraits
- vendor/ — Local jQuery library and license

## 4. JavaScript and jQuery for your viva
- Native JavaScript toggles the mobile menu, updates aria-current on the active link, calls window.print().
- jQuery uses animate() for page entry and the Back to top button.
- CSS Grid and Flexbox make the three pages responsive.
- Print CSS hides navigation and the print button so the resume can be saved as a PDF.
- The site does not collect or send personal data.

## 5. Host on GitHub Pages
1. Create a new public GitHub repository called my-portfolio.
2. Upload all files and folders from inside the extracted project, so index.html is at the repository root.
3. Commit changes.
4. Open Settings > Pages. Under Build and deployment choose Deploy from a branch.
5. Select main and / (root), then Save.
6. Wait for deployment and open the generated Pages URL.
7. Verify each page and take screenshots for the lab report.

Official documentation: https://docs.github.com/en/pages/quickstart

## 6. Assignment report
Include the assigned title page, aim, tools, page-wise description, key HTML/CSS/JavaScript/jQuery code, screenshots of all hosted pages, live URL and conclusion.

## Credits
This is a new, original implementation inspired by the orange/black editorial design references provided by you. The original Web Cifar resume ZIP was a reference for the earlier version, but none of its code, photo or CV is copied into this redesign. Typography and jQuery retain their included open-source licenses.
