import { ImageResponse } from 'next/og'

export const alt = 'LUCIDO Premium — Bakıda Lüks Kişi Geyimi'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          background: '#000000',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'sans-serif',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Corner accents */}
        <div style={{ position: 'absolute', top: 40, left: 40, width: 60, height: 60, borderTop: '1px solid rgba(201,168,76,0.4)', borderLeft: '1px solid rgba(201,168,76,0.4)', display: 'flex' }} />
        <div style={{ position: 'absolute', top: 40, right: 40, width: 60, height: 60, borderTop: '1px solid rgba(201,168,76,0.4)', borderRight: '1px solid rgba(201,168,76,0.4)', display: 'flex' }} />
        <div style={{ position: 'absolute', bottom: 40, left: 40, width: 60, height: 60, borderBottom: '1px solid rgba(201,168,76,0.4)', borderLeft: '1px solid rgba(201,168,76,0.4)', display: 'flex' }} />
        <div style={{ position: 'absolute', bottom: 40, right: 40, width: 60, height: 60, borderBottom: '1px solid rgba(201,168,76,0.4)', borderRight: '1px solid rgba(201,168,76,0.4)', display: 'flex' }} />

        {/* Content */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          {/* Wordmark */}
          <span
            style={{
              color: '#ffffff',
              fontSize: 120,
              fontWeight: 900,
              letterSpacing: '0.2em',
              lineHeight: 1,
            }}
          >
            LUCIDO
          </span>

          {/* Italian stripe */}
          <div style={{ display: 'flex', width: 200, height: 3, marginTop: 28, marginBottom: 28 }}>
            <div style={{ flex: 1, background: '#009246' }} />
            <div style={{ flex: 1, background: '#ffffff' }} />
            <div style={{ flex: 1, background: '#ce2b37' }} />
          </div>

          <span
            style={{
              color: '#C9A84C',
              fontSize: 22,
              fontWeight: 300,
              letterSpacing: '0.3em',
            }}
          >
            PREMIUM
          </span>

          <span
            style={{
              color: 'rgba(255,255,255,0.45)',
              fontSize: 18,
              fontWeight: 300,
              letterSpacing: '0.15em',
              marginTop: 20,
            }}
          >
            Bakı · Azərbaycan
          </span>
        </div>
      </div>
    ),
    { ...size }
  )
}
