import CityClient from './CityClient'

interface Props {
  params: Promise<{ cityId: string }>
}

export default async function CityPage({ params }: Props) {
  try {
    const { cityId } = await params

    const res = await fetch(
      `https://grand-mall.vercel.app/api/cities/${cityId}`,
      { cache: 'no-store' }
    )

    if (!res.ok) throw new Error(`API returned ${res.status}`)

    const { data } = await res.json()

    if (!data) throw new Error('No data returned')

    console.log('City:', data.name)
    console.log('Buildings count:', data.buildings?.length)

    return (
      <CityClient
        buildings={data.buildings || []}
        cityName={data.name}
      />
    )
  } catch (e) {
    console.error('City load error:', e)
    return (
      <div style={{
        width: '100vw', height: '100vh', background: '#0a0e14',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: '#c8a96e', fontFamily: 'Georgia', fontSize: 16, letterSpacing: 2,
      }}>
        Failed to load city.
      </div>
    )
  }
}