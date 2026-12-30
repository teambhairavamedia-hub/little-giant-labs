/* Every logo and icon the website uses, in one place.

   To change the logo later, replace the files in public/brand/ with new ones of the same names, sizes and kind, or
   point the paths below at new files. If the new horizontal logo has a different shape, also update `width` and
   `height` (the image's pixel size); the header, intro screen and share image size themselves from these.

   - logo.png: the horizontal logo with a transparent background, original grey lettering and gold aperture, for the
     light theme
   - logo-dark.png: the same logo with white lettering (gold unchanged), for the dark navy theme and the share image
   Both keep the supplied file's 1004×578 canvas; the header and intro show the one matching the theme.
   - icon-48.png, icon-96.png, icon-192.png, icon-512.png, apple-touch-icon.png (180px): square icons (the logo mark in
     its original colours on white) for browser tabs, Google results, phone home screens and the web app manifest
   - /favicon.ico (16, 32 and 48px) stays in the public/ root, where browsers look for it by default

   Browsers keep icons cached for a long time, so the icon addresses carry ICON_VERSION: change it (to the date, say)
   whenever the icon files change, and browsers fetch the new icons instead of showing the old ones. */
const ICON_VERSION = "2026-12-30-2";
const versioned = (path: string) => `${path}?v=${ICON_VERSION}`;

export const brand = {
  logo: {
    light: "/brand/logo.png",
    dark: "/brand/logo-dark.png",
    width: 1004,
    height: 578,
    alt: "Little Giant Labs logo",
  },
  icons: {
    favicon: versioned("/favicon.ico"),
    png48: versioned("/brand/icon-48.png"),
    png96: versioned("/brand/icon-96.png"),
    png192: versioned("/brand/icon-192.png"),
    png512: versioned("/brand/icon-512.png"),
    apple: versioned("/brand/apple-touch-icon.png"),
  },
  // Background of the square icons and of the installed-app splash screen
  iconBackground: "#FFFFFF",
  // Browser toolbar colour for the installed app (the site's navy)
  themeColor: "#0B1B2B",
} as const;
