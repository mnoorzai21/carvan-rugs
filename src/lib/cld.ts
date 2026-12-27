// Insert Cloudinary transformations into an image URL.
// Example: "c_fill,w_300,h_300" crops to a 300×300 square.
// q_auto and f_auto pick the best quality and format for each browser.
export function cldUrl(url: string, transform: string) {
  return url.replace("/image/upload/", `/image/upload/${transform},q_auto,f_auto/`);
}