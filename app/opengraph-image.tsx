import { ogCard, ogSize } from '@/lib/og';
import { site } from '@/lib/site';

export const alt = 'Maxi Gimenez, with a pixel-art portrait in front of Mount Fuji';
export const size = ogSize;
export const contentType = 'image/png';

export default function Image() {
  return ogCard(site.name, 'Engineering Manager at Currents');
}
