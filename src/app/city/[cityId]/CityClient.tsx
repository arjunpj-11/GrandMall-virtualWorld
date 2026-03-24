'use client'

import dynamic from 'next/dynamic'

const CityWorld = dynamic(() => import('@/components/three/CityWorld'), {
  ssr: false,
  loading: () => (
    <div style={{
      width: '100vw', height: '100vh',
      background: '#0a0e14',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      color: '#c8a96e', fontFamily: 'Georgia, serif',
      letterSpacing: 4, gap: 20,
    }}>
      <div style={{ fontSize: 48 }}>🏬</div>
      <div style={{ fontSize: 14 }}>LOADING CITY...</div>
      <div style={{
        width: 200, height: 2,
        background: 'rgba(200,169,110,0.2)',
        borderRadius: 1, overflow: 'hidden',
      }}>
        <div style={{
          width: '60%', height: '100%',
          background: 'linear-gradient(90deg, #8a6d3a, #c8a96e)',
          borderRadius: 1,
          animation: 'load 1.5s ease-in-out infinite',
        }}/>
      </div>
    </div>
  ),
})

interface Props {
  buildings: any[]
  cityName: string
}

export default function CityClient({ buildings, cityName }: Props) {
  return (
    <main style={{ width: '100vw', height: '100vh', overflow: 'hidden' }}>
      <CityWorld buildings={buildings} cityName={cityName} />
    </main>
  )
}