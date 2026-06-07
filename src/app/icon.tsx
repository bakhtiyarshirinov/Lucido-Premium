import { ImageResponse } from 'next/og'

export const size = { width: 32, height: 32 }
export const contentType = 'image/png'

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          background: '#000000',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <span
          style={{
            color: '#C9A84C',
            fontSize: 20,
            fontWeight: 800,
            fontFamily: 'sans-serif',
            letterSpacing: '-0.02em',
            lineHeight: 1,
          }}
        >
          L
        </span>
      </div>
    ),
    { ...size }
  )
}
