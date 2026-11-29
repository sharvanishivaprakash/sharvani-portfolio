/*
  Site content that's shared between pages.
  Anything in [square brackets] is a placeholder: replace it with your own text.
  Images: drop files into /assets and set `image` to the path, e.g. "assets/andaaj/cover.jpg".
  An empty `image` (null) shows a plain placeholder panel.
  The homepage copy (hero, statement, about, design approach) is written straight into index.html.
*/
window.SITE = {
  name: "Sharvani SP",

  // Contact. Leave as placeholders until you add the real ones.
  // The LinkedIn, Instagram, Behance and Medium stickers in "What next ?" use the links below
  // (a "#" one says "coming soon" when clicked). The Gmail button there always writes to `email`.
  email: "sharvanishivaprakash@gmail.com",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/sharvanishivaprakash" },
    { label: "Behance", href: "https://www.behance.net/sharvanshivapr" },
    { label: "Instagram", href: "https://www.instagram.com/sharvaniac" },
    { label: "Medium", href: "https://medium.com/@sharvanishivaprakash" },
    { label: "Resume", href: "assets/Sharvani_Shivaprakash_Resume.pdf" }
  ],

  // Selected works, in order (two per row). `tags` show under the summary.
  // `hover` is a second image that fades in over the cover when someone hovers the card (null: no swap).
  // `href` (optional) opens a page of its own instead of project.html?p=<slug> (the protest story lives in /protest).
  projects: [
    {
      slug: "andaaj",
      title: "Andaaj",
      summary: "Translating nutrition into the language of the kitchen.",
      tags: ["UI/UX", "Product Design", "Food Systems"],
      image: "assets/final/andaaj-card.webp",
      hover: "assets/final/andaaj-hover.webp",
      meta: { type: "Mobile App", discipline: "UI-UX Design", year: "2026", team: "[Individual / Team]" }
    },
    {
      slug: "sense-lo",
      title: "Sense.lo",
      summary: "Making the invisible weight of an environment visible.",
      tags: ["UI/UX", "Data Visualization", "Dashboard Design"],
      image: "assets/final/senselo-cover.webp",
      hover: "assets/final/senselo-hover.webp",
      meta: { type: "[Project type]", discipline: "[Discipline]", year: "[Year]", team: "[Individual / Team]" }
    },
    {
      slug: "protest",
      title: "One Voice to a Movement",
      summary: "Every protest begins the same way. Somebody decides they will not stay silent.",
      tags: ["Interactive Data Storytelling", "Data Visualization", "Coding"],
      image: "assets/final/protest-cover.webp",
      hover: "assets/final/protest-hover.webp",
      href: "protest/",
      meta: { type: "[Project type]", discipline: "[Discipline]", year: "[Year]", team: "[Individual / Team]" }
    },
    {
      slug: "time-wanderers",
      title: "Time Wanderers",
      summary: "What if you could uncover history instead of just reading it?",
      tags: ["Multimodal Interaction", "Coding", "Experiential Design"],
      image: "assets/final/timewanderers-cover.webp",
      hover: "assets/final/timewanderers-hover.webp",
      meta: { type: "[Project type]", discipline: "[Discipline]", year: "[Year]", team: "[Individual / Team]" }
    },
    {
      slug: "janapada-bhoomi",
      title: "Janapada Bhoomi",
      summary: "Bringing folk music culture to life through interaction.",
      tags: ["Physical Computing", "Arduino Prototyping", "Sound Interaction"],
      image: "assets/final/janapada-cover.webp",
      hover: "assets/final/janapada-hover.webp",
      meta: { type: "[Project type]", discipline: "[Discipline]", year: "[Year]", team: "[Individual / Team]" }
    }
  ]
};
