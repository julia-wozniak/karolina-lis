# Klar Księgowość (Karolina Lis), demo website

![Klar Księgowość homepage](docs/preview.webp)

Demo website for a small online accounting office:
https://karolina-lis.vercel.app

> Demo site. The person, the company name, the logo and the contact details are
> fictional. The booking calendar and the contact form send nothing.

The site is in Polish, built with plain HTML and Tailwind CSS, no framework and
no backend.

## What is on the site

- **Hero with upcoming tax deadlines:** a card that lists the next VAT and JPK_V7,
  ZUS, PIT and CIT dates, counted from today. Deadlines that fall on a weekend or
  a Polish public holiday are moved to the next working day and marked as moved.
- **Sections:** online accounting, who the office works with, services, about,
  why work together, how cooperation starts, blog, FAQ, free consultation and
  contact.
- **Consultation booking calendar (demo):** working days from tomorrow up to
  eight weeks ahead, without weekends and public holidays, with time slots and
  a short form. It confirms on the page and says the booking was not sent.
- **Quote request form (demo):** validates and shows a confirmation, nothing is
  sent.
- **Blog:** three articles on 2027 topics: KSeF for the smallest companies,
  choosing a form of taxation, and ZUS contributions.
- Privacy policy, cookie notice (essential storage only), Open Graph image,
  `sitemap.xml` and `robots.txt` for search engines.

## Files

```
index.html                       the main page, with its scripts inline
blog-*.html                      blog articles
polityka-prywatnosci.html        privacy policy
assets/site.css                  built Tailwind CSS (do not edit by hand)
assets/                          logo, photos, blog images, Open Graph image
tailwind.config.js, tailwind.input.css   Tailwind source
sitemap.xml, robots.txt          for search engines
vercel.json                      static deploy, no build step
```

## Editing the styles

After changing classes in the HTML or `tailwind.input.css`, rebuild the CSS:

```sh
npx tailwindcss@3 -i tailwind.input.css -o assets/site.css --minify
```

## Deploy

Vercel serves the repository root as a static site on each push to `main`
(`vercel.json`: no build command). To preview locally, open the folder with any
static server, for example `npx serve .`.
