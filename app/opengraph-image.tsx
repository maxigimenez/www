import { ogCard, ogSize } from '@/lib/og';
import { site } from '@/lib/site';

export const alt = 'Maxi Gimenez, in a pixelated Game Boy style photo';
export const size = ogSize;
export const contentType = 'image/png';

export default function Image() {
  return ogCard(site.name, 'Engineering Manager at Currents');
}
