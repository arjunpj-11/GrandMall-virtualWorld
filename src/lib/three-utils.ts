import * as THREE from 'three'

export function hexToThreeColor(hex: string): number {
  return parseInt(hex.replace('#', ''), 16)
}

export function createCanvasTexture(
  icon: string,
  name: string,
  tagline: string,
  accentColor: string
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 128
  const ctx = canvas.getContext('2d')!
  const hex = accentColor.replace('#', '')
  const r = parseInt(hex.substring(0, 2), 16)
  const g = parseInt(hex.substring(2, 4), 16)
  const b = parseInt(hex.substring(4, 6), 16)
  ctx.fillStyle = `rgb(${Math.max(0,r-30)},${Math.max(0,g-30)},${Math.max(0,b-30)})`
  ctx.fillRect(0, 0, 1024, 128)
  ctx.strokeStyle = 'rgba(255,255,255,0.4)'
  ctx.lineWidth = 3
  ctx.strokeRect(4, 4, 1016, 120)
  ctx.font = 'bold 64px serif'
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = '#ffffff'
  ctx.fillText(icon, 28, 64)
  ctx.font = 'bold 52px Arial'
  ctx.shadowColor = 'rgba(0,0,0,0.5)'
  ctx.shadowBlur = 6
  ctx.fillText(name.toUpperCase(), 110, 58)
  ctx.font = '22px Arial'
  ctx.fillStyle = 'rgba(255,255,255,0.75)'
  ctx.shadowBlur = 0
  ctx.fillText(tagline, 112, 96)
  return new THREE.CanvasTexture(canvas)
}