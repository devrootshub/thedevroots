// Site-wide settings. Change values here, not in the templates.
export default {
  title: "Dev Roots",
  year: new Date().getFullYear(),
  url: "https://thedevroots.com",
  author: "DZ",
  email: "hello.devroots@gmail.com",
  github: "https://github.com/devrootshub",
  description:
    "DZ's digital garden: notes from 12 years in operations and the move into systems, automation, AI and full-stack development.",

  // Where the contact form sends messages.
  // Today: Formspree. After the Cloudflare Worker is live, change to "/api/contact".
  contactEndpoint: "https://formspree.io/f/myzzpkan",

  // Cloudflare Web Analytics token. Leave empty until the site is added in Cloudflare.
  cfBeaconToken: "",

  // Default image used when a page is shared (LinkedIn, WhatsApp, etc.)
  ogImage: "/images/og-default.png",
};
