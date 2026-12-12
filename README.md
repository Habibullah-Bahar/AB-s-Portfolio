# Abdullah Portfolio

Portfolio website for Abdullah, Civil Engineer & Architectural Floor Plan Designer.
Built with React 19, Vite, Tailwind CSS v4 and Lucide React.

## 1. Setup and run locally

You need Node.js 20 or newer.

```bash
npm install      # install packages (only the first time)
npm run dev      # start the site, open the link shown in the terminal
npm run build    # create the production build in the dist folder
npm run preview  # preview the production build
```

## 2. Update profile information

Open `src/data/profile.js`.

- `profile` : name, title, headline, description, portrait image
- `about` : introduction, education and the four text blocks
  (Biography, Professional Journey, Design Philosophy, Experience).
  Write your text inside `text: ''`. While it is empty, a "will be updated soon" box is shown.

Services are in `src/data/services.js` and skills are in `src/data/skills.js`.

### Change the portrait
Copy the new photo into `public/images/profile/` and change `photo` and `photoSmall` in `src/data/profile.js`.

## 3. Add new project images

1. Copy the image into `public/images/projects/`
2. Open `src/data/projects.js` and add a project to the `projects` list:

```js
{
  id: 'two-bedroom-flat',
  title: 'Two Bedroom Flat',
  category: '2d', // '2d', '3d' or 'residential'
  description: 'A short description of the project.',
  images: [
    { src: '/images/projects/two-bedroom-flat-1.jpg', alt: '2D plan of a two bedroom flat' },
    { src: '/images/projects/two-bedroom-flat-2.jpg', alt: 'Furniture layout of the flat' },
  ],
},
```

The first image is the cover. All images open in the lightbox with next and previous buttons.
Tip: use images about 1600px wide, JPG or WebP, to keep the site fast.

## 4. Update contact details

Open `src/data/profile.js` and fill the `contact` object:

```js
export const contact = {
  phone: '8801XXXXXXXXX',     // digits with country code
  whatsapp: '8801XXXXXXXXX',
  email: 'name@example.com',
  facebook: 'https://facebook.com/your.page',
  whatsappMessage: 'Hello Abdullah, I would like to discuss a project.',
}
```

Empty values show "Not added yet", and the WhatsApp button turns on automatically once a number is added.
Also set the Facebook link in `socials` (same file) for the footer.

## 5. Deploy on Vercel

1. Push the project to a GitHub repository.
2. Go to vercel.com, click **Add New → Project** and import the repository.
3. Vercel detects Vite automatically (Build command `npm run build`, Output directory `dist`).
4. Click **Deploy**. Every later push to GitHub updates the site.

## Project structure

```
public/images/profile    portrait images
public/images/projects   project images
src/components           page sections (Navbar, Hero, About, ...)
src/data                 all editable content
src/hooks                scroll helpers
src/index.css            colors, font and shared styles
```
