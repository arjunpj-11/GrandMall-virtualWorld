'use client'

import { useEffect, useRef } from 'react'
import type { Building } from '@/types'

interface Props {
  buildings: Building[]
  playerPos: { x: number; z: number }
  playerRot: number
}

export default function MiniMap({ buildings, playerPos, playerRot }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    const W = 160, H = 160
    ctx.clearRect(0, 0, W, H)

    ctx.save()
    ctx.beginPath()
    ctx.arc(80, 80, 78, 0, Math.PI * 2)
    ctx.clip()

    ctx.fillStyle = '#2a3a2a'
    ctx.fillRect(0, 0, W, H)

    const sc = W / 80
    const cx = 80, cy = 80

    ctx.fillStyle = '#555'
    ctx.fillRect(0, cy - 7, W, 14)
    ctx.fillRect(cx - 7, 0, 14, H)

    buildings.forEach(b => {
      const bx = cx + b.position.x * sc
      const bz = cy + b.position.z * sc
      ctx.fillStyle = b.accentColor
      ctx.fillRect(bx - 8, bz - 8, 16, 16)
      ctx.fillStyle = 'rgba(255,255,255,0.8)'
      ctx.font = 'bold 9px sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(b.icon || '🏪', bx, bz + 4)
    })

    const px = cx + playerPos.x * sc
    const pz = cy + playerPos.z * sc
    ctx.fillStyle = '#fff'
    ctx.shadowColor = 'rgba(200,169,110,0.8)'
    ctx.shadowBlur = 6
    ctx.beginPath()
    ctx.arc(px, pz, 5, 0, Math.PI * 2)
    ctx.fill()
    ctx.shadowBlur = 0

    ctx.strokeStyle = '#c8a96e'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(px, pz)
    ctx.lineTo(px + Math.sin(-playerRot) * 12, pz + Math.cos(-playerRot) * 12)
    ctx.stroke()

    ctx.restore()
  }, [buildings, playerPos, playerRot])

  return (
    <canvas
      ref={canvasRef}
      width={160}
      height={160}
      style={{ borderRadius: '50%', display: 'block' }}
    />
  )
}