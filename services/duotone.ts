import { svgUri } from './illustrations';
// Uploaded images are presented in the same indigo-to-gold tonal system as the demo gallery.
export function brandedImage(uri: string) {
 if (!uri.startsWith('data:')) return uri;
 return svgUri(`<defs><filter id="brand"><feColorMatrix type="matrix" values=".1675 .5636 .0569 0 .1961 .1209 .4071 .0411 0 .1961 -.0425 -.1430 -.0145 0 .4824 0 0 0 1 0"/></filter></defs><image href="${uri}" x="0" y="0" width="400" height="520" preserveAspectRatio="xMidYMid slice" filter="url(#brand)"/>`, 400, 520);
}
