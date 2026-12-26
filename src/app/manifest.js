
export default function manifest() {
  return {
    id: "/",
    name: "PazarMart - Online Shopping Store",
    short_name: "PazarMart",
    description:
      "Shop groceries, kitchen essentials, mobile phones, laptops, beauty products, electronics, and much more at PazarMart.",

    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "any",

    background_color: "#ffffff",
    theme_color: "#df5414",

    categories: ["shopping", "food", "lifestyle"],

    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
        purpose: "any"
      }
    ],
  };
}
