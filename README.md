# St. Wesina Education Centre website

Plain HTML and CSS. There is nothing to install or build: edit a file, save it, and refresh your browser.

## Pages

| File | What it holds |
| --- | --- |
| `index.html` | Home page |
| `about.html` | Principal's welcome, mission, vision, values, community work |
| `programmes.html` | Nursery to diploma, course fees and entry requirements |
| `admissions.html` | How to apply and what to prepare |
| `contact.html` | Phone, email, address and enquiry form |
| `404.html` | Shown when a page is not found |
| `assets/css/styles.css` | Colours, fonts and layout |

## Common changes

- **Phone, email or address:** these appear on several pages, including every footer. Use "find and replace" across all the `.html` files. The phone number is written two ways: `+256 786 015627` for reading and `+256786015627` inside links.
- **Fees:** edit the table in `programmes.html`. The application fee is in `admissions.html`.
- **Intake months:** `index.html` and `admissions.html`.
- **Colours:** the list at the top of `assets/css/styles.css`.
- **Menu:** it is repeated in every page, so change it in each one.

The enquiry form opens a message in the visitor's own email app. The website does not store anything.

## Publishing on GitHub Pages

In the repository, open **Settings > Pages**, choose **Deploy from a branch**, then select `main` and `/ (root)`.

## Fonts

Bricolage Grotesque and Atkinson Hyperlegible Next, both under the SIL Open Font License. The licences are in `assets/fonts/`.
