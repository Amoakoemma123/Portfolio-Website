# emmanuelamoako.com

Personal website of Emmanuel Kwame Amoako, built with [Astro](https://astro.build) and hosted on Netlify.

## Run it

The site is in `Portfolio-website/`; run these commands there. Needs Node 22.23.4 or newer.

```bash
npm install
npm run dev      # local site with live reload
npm run build    # production build in dist/
npm run preview  # serve the production build
```

## Edit the content

| To change | Edit |
|---|---|
| Name, email, profile links, education, work, skills, awards | `Portfolio-website/src/data/site.ts` |
| Projects | one file each in `Portfolio-website/src/content/projects/` |
| Research | one file each in `Portfolio-website/src/content/research/` (each gets its own page) |
| Colours and layout | `Portfolio-website/src/styles/global.css` |

To add a project or research topic, copy an existing file in the folder and change its text. The build reports any missing field.

`Portfolio-website/brand/` holds logos and images that are not published. Pushing to the `preview` branch updates the live site.

## License

[MIT](LICENSE)
