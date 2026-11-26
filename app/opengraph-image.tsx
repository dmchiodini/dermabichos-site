import { ImageResponse } from 'next/og';

/** Imagem que aparece ao compartilhar o link no WhatsApp, Instagram, Facebook etc. */
export const alt = 'Dermabichos, dermatologia e estética animal na Vila Olímpia, São Paulo';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center',
          padding: '80px', background: 'linear-gradient(135deg, #F9F3F6 0%, #F1DFE9 60%, #EAF2FA 100%)', color: '#444242',
        }}
      >
        <div style={{ fontSize: 34, color: '#AA5D8B', fontWeight: 700, letterSpacing: 2 }}>DERMABICHOS</div>
        <div style={{ fontSize: 84, fontWeight: 300, marginTop: 24, lineHeight: 1.05 }}>A pele do seu pet,</div>
        <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.05 }}>vista de perto.</div>
        <div style={{ fontSize: 32, marginTop: 36, color: '#2F6E92' }}>
          Dermatologia e estética animal · Vila Olímpia, São Paulo
        </div>
      </div>
    ),
    size,
  );
}
