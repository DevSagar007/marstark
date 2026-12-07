/** Free photos from Unsplash (Unsplash License). Keys are referenced by content and API data. */
const unsplash = (id: string) => `https://images.unsplash.com/${id}`;

export const images = {
  hero: unsplash("photo-1583295125721-766a0088cd3f"),
  rowHouses: unsplash("photo-1767286794705-90a999ee905f"),
  brickHouses: unsplash("photo-1778407700950-0344964d278f"),
  apartmentBlock: unsplash("photo-1731611538799-bcadda7e119e"),
  keys: unsplash("photo-1741156386380-0236c72eb6f9"),
  meeting: unsplash("photo-1780733066519-df99b3123d30"),
  canal: unsplash("photo-1542379589-60723c4ece4e"),
  // Acquisition cards (API returns these keys in `image`).
  utrecht: unsplash("photo-1459679749680-18eb1eb37418"),
  dusseldorf: unsplash("photo-1600081926892-4530ddcb3af7"),
  haarlem: unsplash("photo-1776163656838-bbd3e98e45f0"),
  koln: unsplash("photo-1658248709373-e1e4a79bc192"),
  rotterdam: unsplash("photo-1597440739027-d375de6f9522"),
  nijmegen: unsplash("photo-1501525776-246410718e63"),
} as const;

export type ImageKey = keyof typeof images;

export function imageFor(key: string): string {
  return key in images ? images[key as ImageKey] : images.rowHouses;
}
