import fs from 'fs';
import path from 'path';
import { ImageResponse } from 'next/og';

export const ogSize = { width: 1200, height: 630 };

const asset = (name: string) => fs.readFileSync(path.join(process.cwd(), 'assets', name));

/** `photo` is a 580×630 JPEG inside public/blog/. Without it, the card shows the portrait. */
export function ogCard(title: string, detail: string, photo?: string) {
  const image = photo
    ? { src: `data:image/jpeg;base64,${fs.readFileSync(path.join(process.cwd(), 'public', 'blog', photo)).toString('base64')}`, width: 580, height: 630 }
    : { src: `data:image/png;base64,${asset('og-avatar.png').toString('base64')}`, width: 640, height: 640 };

  return new ImageResponse(
    <div style={{ display: 'flex', width: '100%', height: '100%', background: '#fbfbf9', color: '#141414', fontFamily: 'Inter' }}>
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 620, padding: 56 }}>
        <div style={{ display: 'flex', fontSize: title.length > 40 ? 52 : 80, lineHeight: 1.1, letterSpacing: '-0.045em', textWrap: 'balance' }}>{title}</div>
        <div style={{ display: 'flex', fontSize: 26, lineHeight: 1.4, color: '#595959' }}>{detail}</div>
      </div>
      <img {...image} alt="" />
    </div>,
    { ...ogSize, fonts: [{ name: 'Inter', data: asset('Inter-SemiBold.ttf'), weight: 600 }] },
  );
}
