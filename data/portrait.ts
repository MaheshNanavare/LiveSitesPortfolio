export type Media = {
  kind: "video" | "image";
  // Path under public/, e.g. "/media/hero/portrait.webp".
  // Until a file exists at this path, the site shows a placeholder
  // naming the path, so dropping the file in is all that's needed.
  src: string;
  // Optional smaller copies for images, as an img srcset.
  srcSet?: string;
  // Optional still shown before a video loads.
  poster?: string;
  alt: string;
};

// Portrait photo, used uncropped at 960×1259 with a 640×840 copy, in the
// footer and as the image for shared links. The footer frame matches its
// shape. The shirt and the dark studio backdrop were added with Gemini (the
// original was taken in a garden, in a t-shirt). The backdrop is close to
// --color-iron, so the photo sits on the footer without a hard edge.
export const portrait: Media = {
  kind: "image",
  src: "/media/hero/portrait.webp",
  srcSet: "/media/hero/portrait-sm.webp 640w, /media/hero/portrait.webp 960w",
  alt: "Mahesh Nanavare",
};
