'use client'

import { useRef, useEffect, useState } from 'react'
import * as THREE from 'three'
import type { Building } from '@/types'
import { useCartStore } from '@/store/cartStore'

interface Props {
  buildings: Building[]
  cityName?: string
}

export default function CityWorld({ buildings, cityName = 'Grand Mall' }: Props) {
  const mountRef = useRef<HTMLDivElement>(null)
  const [nearBuilding, setNearBuilding] = useState<Building | null>(null)
  const [shopBuilding, setShopBuilding] = useState<Building | null>(null)
  const [cartOpen, setCartOpen] = useState(false)
  const nearBuildingRef = useRef<Building | null>(null)
  const shopOpenRef = useRef(false)
  const { items, addItem, removeItem, changeQty, clearCart, total, count } = useCartStore()

  useEffect(() => {
    const mount = mountRef.current!
    let W = mount.clientWidth
    let H = mount.clientHeight

    // ── RENDERER ──────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setSize(W, H)
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    mount.appendChild(renderer.domElement)

    // ── SCENE ─────────────────────────────────────────────────
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x9ecde8)
    scene.fog = new THREE.Fog(0xb8d8ee, 45, 110)

    // ── CAMERA ────────────────────────────────────────────────
    const camera = new THREE.PerspectiveCamera(68, W / H, 0.1, 200)
    camera.position.set(0, 1.72, 12)

    // ── LIGHTS ────────────────────────────────────────────────
    scene.add(new THREE.AmbientLight(0xfff0d8, 0.75))
    const sun = new THREE.DirectionalLight(0xffe4a0, 2.4)
    sun.position.set(25, 45, 15)
    sun.castShadow = true
    sun.shadow.mapSize.set(2048, 2048)
    sun.shadow.camera.left = -60; sun.shadow.camera.right = 60
    sun.shadow.camera.top = 60; sun.shadow.camera.bottom = -60
    sun.shadow.bias = -0.001
    scene.add(sun)
    const bounce = new THREE.DirectionalLight(0xffe8c0, 0.4)
    bounce.position.set(-10, 5, -15); scene.add(bounce)
    scene.add(new THREE.HemisphereLight(0x9ecde8, 0x8B7355, 0.5))

    // ── MATERIALS ─────────────────────────────────────────────
    const mGrass    = new THREE.MeshLambertMaterial({ color: 0x6aaa4a })
    const mAsphalt  = new THREE.MeshLambertMaterial({ color: 0x4a4a4a })
    const mRoadLine = new THREE.MeshLambertMaterial({ color: 0xeeeeaa })
    const mPavement = new THREE.MeshLambertMaterial({ color: 0xd4ccbc })
    const mCurb     = new THREE.MeshLambertMaterial({ color: 0xb8b0a0 })
    const mSteel    = new THREE.MeshLambertMaterial({ color: 0x909090 })
    const mTrunk    = new THREE.MeshLambertMaterial({ color: 0x5C4033 })
    const mLeaf     = [
      new THREE.MeshLambertMaterial({ color: 0x3a8a3a }),
      new THREE.MeshLambertMaterial({ color: 0x4a9a3a }),
      new THREE.MeshLambertMaterial({ color: 0x2a7a2a }),
    ]

    // ── GROUND ────────────────────────────────────────────────
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), mGrass)
    ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground)

    // ── ROADS ─────────────────────────────────────────────────
    ;[[120,12,0,0],[12,120,0,0]].forEach(([w,d,x,z]) => {
      const r = new THREE.Mesh(new THREE.PlaneGeometry(w,d), mAsphalt)
      r.rotation.x = -Math.PI/2; r.position.set(x,0.01,z); r.receiveShadow = true; scene.add(r)
    })
    for (let i = -5; i <= 5; i++) {
      const d1 = new THREE.Mesh(new THREE.PlaneGeometry(2.5,0.18), mRoadLine)
      d1.rotation.x = -Math.PI/2; d1.position.set(i*9,0.03,0); scene.add(d1)
      const d2 = new THREE.Mesh(new THREE.PlaneGeometry(0.18,2.5), mRoadLine)
      d2.rotation.x = -Math.PI/2; d2.position.set(0,0.03,i*9); scene.add(d2)
    }
    ;[{w:120,d:4,x:0,z:-8},{w:120,d:4,x:0,z:8},{w:4,d:120,x:-8,z:0},{w:4,d:120,x:8,z:0}].forEach(p => {
      const sw = new THREE.Mesh(new THREE.PlaneGeometry(p.w,p.d), mPavement)
      sw.rotation.x = -Math.PI/2; sw.position.set(p.x,0.02,p.z); sw.receiveShadow = true; scene.add(sw)
    })
    ;[[-6,0,120,0.15,0.3],[6,0,120,0.15,0.3],[0,-6,0.3,0.15,120],[0,6,0.3,0.15,120]].forEach(([cx,cz,cw,ch,cd]) => {
      const c = new THREE.Mesh(new THREE.BoxGeometry(cw,ch,cd), mCurb)
      c.position.set(cx,0.1,cz); scene.add(c)
    })

    // ── PLAZA ─────────────────────────────────────────────────
    const plaza = new THREE.Mesh(new THREE.PlaneGeometry(14,14), mPavement)
    plaza.rotation.x = -Math.PI/2; plaza.position.set(0,0.025,0); scene.add(plaza)
    const tileMat = new THREE.MeshLambertMaterial({ color: 0xc0b8a8 })
    for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) {
      if ((i+j)%2 === 0) {
        const t = new THREE.Mesh(new THREE.PlaneGeometry(2.4,2.4), tileMat)
        t.rotation.x = -Math.PI/2; t.position.set(i*2.8,0.03,j*2.8); scene.add(t)
      }
    }

    // ── FOUNTAIN ──────────────────────────────────────────────
    const mStone  = new THREE.MeshLambertMaterial({ color: 0xb0a898 })
    const mWater  = new THREE.MeshLambertMaterial({ color: 0x5ab5e0, transparent: true, opacity: 0.8 })
    const mMarble = new THREE.MeshLambertMaterial({ color: 0xd8d0c8 })
    const fBase = new THREE.Mesh(new THREE.CylinderGeometry(3.5,4,0.5,16), mStone)
    fBase.position.y = 0.25; fBase.castShadow = true; scene.add(fBase)
    const fBasin = new THREE.Mesh(new THREE.CylinderGeometry(3.3,3.3,0.25,16), mWater)
    fBasin.position.y = 0.55; scene.add(fBasin)
    const fCol = new THREE.Mesh(new THREE.CylinderGeometry(0.25,0.35,2.2,10), mMarble)
    fCol.position.y = 1.35; scene.add(fCol)
    const fBowl = new THREE.Mesh(new THREE.CylinderGeometry(1.4,0.8,0.25,12), mStone)
    fBowl.position.y = 2.6; scene.add(fBowl)
    const fSpout = new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.15,0.5,8), mMarble)
    fSpout.position.y = 2.95; scene.add(fSpout)
    const fLight = new THREE.PointLight(0x88ccff, 1.5, 10)
    fLight.position.y = 0.5; scene.add(fLight)

    // ── LAMP POSTS ────────────────────────────────────────────
    const mPost  = new THREE.MeshLambertMaterial({ color: 0x444444 })
    const mGlobe = new THREE.MeshLambertMaterial({ color: 0xfffce8, emissive: 0xfff5a0, emissiveIntensity: 0.6 })
    ;[[-10,-7],[10,-7],[-10,7],[10,7],[-18,0],[18,0],[0,-18],[0,18],[-6,-7],[6,-7],[-6,7],[6,7]].forEach(([lx,lz]) => {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.09,5,8), mPost)
      pole.position.set(lx,2.5,lz); pole.castShadow = true; scene.add(pole)
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.04,1.5,6), mPost)
      arm.rotation.z = Math.PI/6; arm.position.set(lx+0.65,5.05,lz); scene.add(arm)
      const globe = new THREE.Mesh(new THREE.SphereGeometry(0.16,7,7), mGlobe)
      globe.position.set(lx+1.15,4.67,lz); scene.add(globe)
      const pl = new THREE.PointLight(0xfff8e0, 0.7, 12)
      pl.position.set(lx+1.15,4.5,lz); scene.add(pl)
    })

    // ── BENCHES ───────────────────────────────────────────────
    const mWood = new THREE.MeshLambertMaterial({ color: 0x7a5230 })
    const mMet  = new THREE.MeshLambertMaterial({ color: 0x555555 })
    ;[[-5,-7,0],[5,-7,0],[-5,7,Math.PI],[5,7,Math.PI],[0,-14,Math.PI/2],[0,14,-Math.PI/2]].forEach(([bx,bz,br]) => {
      const bG = new THREE.Group()
      for (let i = 0; i < 4; i++) {
        const sl = new THREE.Mesh(new THREE.BoxGeometry(0.1,0.07,1.4), mWood)
        sl.position.set(-0.15+i*0.1,0.5,0); bG.add(sl)
      }
      ;[-0.55,0.55].forEach(lz2 => {
        const lg = new THREE.Mesh(new THREE.BoxGeometry(0.5,0.5,0.06), mMet)
        lg.position.set(0,0.25,lz2); bG.add(lg)
      })
      bG.position.set(bx,0,bz); bG.rotation.y = br; scene.add(bG)
    })

    // ── TREES ─────────────────────────────────────────────────
    ;[[-12,-12],[-12,12],[12,-12],[12,12],[-18,-5],[-18,5],[18,-5],[18,5],[0,-22],[0,22],[-22,0],[22,0],[-9,-9],[9,-9],[-9,9],[9,9]].forEach(([tx,tz],ti) => {
      const tG = new THREE.Group()
      const tH = 3 + Math.random() * 2
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.15,0.22,tH,7), mTrunk)
      trunk.position.y = tH/2; trunk.castShadow = true; tG.add(trunk)
      for (let l = 0; l < 3; l++) {
        const cone = new THREE.Mesh(new THREE.ConeGeometry(1.4-l*0.25,(1.2-l*0.1)*2,8), mLeaf[(ti+l)%3])
        cone.position.y = tH-0.3+l*0.9; cone.castShadow = true; tG.add(cone)
      }
      tG.position.set(tx,0,tz); tG.rotation.y = Math.random()*Math.PI; scene.add(tG)
    })

    // ── FLOWER PLANTERS ───────────────────────────────────────
    const mPot = new THREE.MeshLambertMaterial({ color: 0x8B6040 })
    const mFlowers = [
      new THREE.MeshLambertMaterial({ color: 0xff6688 }),
      new THREE.MeshLambertMaterial({ color: 0xff9944 }),
      new THREE.MeshLambertMaterial({ color: 0xffee44 }),
    ]
    ;[[-4,-10],[4,-10],[-4,10],[4,10],[-10,-4],[-10,4],[10,-4],[10,4]].forEach(([px,pz],pi) => {
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.4,0.3,0.5,8), mPot)
      pot.position.set(px,0.25,pz); scene.add(pot)
      for (let f = 0; f < 5; f++) {
        const a = f/5*Math.PI*2
        const fl = new THREE.Mesh(new THREE.SphereGeometry(0.14,5,5), mFlowers[(pi+f)%3])
        fl.position.set(px+Math.cos(a)*0.22,0.72,pz+Math.sin(a)*0.22); scene.add(fl)
      }
    })

    // ── CLOUDS ────────────────────────────────────────────────
    const mCloud = new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 })
    ;[[30,25,-40],[-25,30,-50],[45,28,30],[-50,22,20],[10,32,-60],[-40,26,50]].forEach(([cx,cy,cz]) => {
      const cG = new THREE.Group()
      ;[[0,0,0,3.5,1.4,2.5],[2.5,0.5,0,2.5,1.2,2],[-2,0.3,0,2.8,1.2,2],[0,0,1.5,2.5,1.1,1.8]].forEach(([px,py,pz,sx,sy,sz]) => {
        const c = new THREE.Mesh(new THREE.SphereGeometry(1,6,5), mCloud)
        c.scale.set(sx,sy,sz); c.position.set(px,py,pz); cG.add(c)
      })
      cG.position.set(cx,cy,cz); scene.add(cG)
    })

    // ── SURROUNDING CITY ──────────────────────────────────────
    const bColors = [0xe0d8ce,0xd4ccbf,0xccc4b5,0xe8e0d5,0xd0c8bc]
    for (let i = 0; i < 24; i++) {
      const ang = (i/24)*Math.PI*2, dist = 48+Math.random()*22
      const bx = Math.cos(ang)*dist, bz = Math.sin(ang)*dist
      const bw = 8+Math.random()*14, bh = 8+Math.random()*28, bd = 8+Math.random()*12
      const bld = new THREE.Mesh(new THREE.BoxGeometry(bw,bh,bd), new THREE.MeshLambertMaterial({ color: bColors[i%5] }))
      bld.position.set(bx,bh/2,bz); bld.castShadow = true; scene.add(bld)
      const rf = new THREE.Mesh(new THREE.BoxGeometry(bw+0.2,0.4,bd+0.2), new THREE.MeshLambertMaterial({ color: 0x8B7355 }))
      rf.position.set(bx,bh+0.2,bz); scene.add(rf)
    }

    // ── PARKING LOT ───────────────────────────────────────────
    const pk = new THREE.Mesh(new THREE.PlaneGeometry(30,18), new THREE.MeshLambertMaterial({ color: 0x3a3a3a }))
    pk.rotation.x = -Math.PI/2; pk.position.set(-38,0.01,0); scene.add(pk)
    const carColors = [0xcc2222,0x2244aa,0x228822,0xccaa22,0x444444,0xffffff]
    for (let i = 0; i < 6; i++) {
      const cM = new THREE.MeshLambertMaterial({ color: carColors[i] })
      const car = new THREE.Mesh(new THREE.BoxGeometry(3.8,1.4,1.9), cM)
      car.position.set(-51+i*2.2,0.7,-3); scene.add(car)
      const top = new THREE.Mesh(new THREE.BoxGeometry(2.2,0.9,1.8), cM)
      top.position.set(-51+i*2.2,1.75,-3); scene.add(top)
    }

    // ── BUILDINGS FROM DB ─────────────────────────────────────
    const buildingData: Array<{ building: Building; entrance: THREE.Vector3 }> = []

    buildings.forEach(building => {
      const g = new THREE.Group()
      const accent = parseInt(building.accentColor.replace('#',''), 16)
      const wall   = parseInt(building.wallColor.replace('#',''), 16)
      const sc     = building.accentColor
      const r = (accent >> 16) & 255
      const gv = (accent >> 8) & 255
      const bv = accent & 255
      const bH = 10

      // Body
      const body = new THREE.Mesh(new THREE.BoxGeometry(16,bH,13), new THREE.MeshLambertMaterial({ color: wall }))
      body.position.y = bH/2; body.castShadow = true; body.receiveShadow = true; g.add(body)

      // Side walls darker
      const sideColor = Math.floor(wall * 0.92)
      const sL = new THREE.Mesh(new THREE.BoxGeometry(0.2,bH,13), new THREE.MeshLambertMaterial({ color: sideColor }))
      sL.position.set(-8,bH/2,0); g.add(sL)
      const sR = sL.clone(); sR.position.x = 8; g.add(sR)

      // Accent band
      const band = new THREE.Mesh(new THREE.BoxGeometry(16.1,0.35,13.1), new THREE.MeshLambertMaterial({ color: accent }))
      band.position.set(0,bH*0.35,0); g.add(band)

      // Glass front
      const glass = new THREE.Mesh(new THREE.BoxGeometry(15.6,bH-0.4,0.15), new THREE.MeshLambertMaterial({ color: 0xb8d8f0, transparent: true, opacity: 0.38 }))
      glass.position.set(0,bH/2,6.6); g.add(glass)

      // Frame dividers
      const frameM = new THREE.MeshLambertMaterial({ color: 0x888888 })
      ;[-5,0,5].forEach(fx => {
        const fr = new THREE.Mesh(new THREE.BoxGeometry(0.1,bH,0.2), frameM)
        fr.position.set(fx,bH/2,6.6); g.add(fr)
      })

      // Parapet
      const par = new THREE.Mesh(new THREE.BoxGeometry(16.4,0.6,13.4), new THREE.MeshLambertMaterial({ color: 0xd0c8be }))
      par.position.y = bH+0.3; g.add(par)

      // Fascia sign
      const fascia = new THREE.Mesh(new THREE.BoxGeometry(16,2.2,0.3), new THREE.MeshLambertMaterial({ color: accent }))
      fascia.position.set(0,bH+1.6,6.55); g.add(fascia)

      // Canvas sign texture
      const sC = document.createElement('canvas'); sC.width = 1024; sC.height = 128
      const sCtx = sC.getContext('2d')!
      sCtx.fillStyle = `rgb(${Math.max(0,r-30)},${Math.max(0,gv-30)},${Math.max(0,bv-30)})`
      sCtx.fillRect(0,0,1024,128)
      sCtx.strokeStyle = 'rgba(255,255,255,0.4)'; sCtx.lineWidth = 3
      sCtx.strokeRect(4,4,1016,120)
      sCtx.font = 'bold 64px serif'; sCtx.textAlign = 'left'; sCtx.textBaseline = 'middle'
      sCtx.fillStyle = '#ffffff'
      sCtx.fillText(building.icon || '🏪', 28, 64)
      sCtx.font = 'bold 52px Arial'
      sCtx.shadowColor = 'rgba(0,0,0,0.5)'; sCtx.shadowBlur = 6
      sCtx.fillText(building.name.toUpperCase(), 110, 58)
      sCtx.font = '22px Arial'; sCtx.fillStyle = 'rgba(255,255,255,0.75)'; sCtx.shadowBlur = 0
      sCtx.fillText(building.tagline || '', 112, 96)
      const signB = new THREE.Mesh(new THREE.BoxGeometry(15.4,2.0,0.05), new THREE.MeshLambertMaterial({ map: new THREE.CanvasTexture(sC) }))
      signB.position.set(0,bH+1.6,6.72); g.add(signB)

      // LED strip
      const ledM = new THREE.MeshLambertMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.8 })
      const led = new THREE.Mesh(new THREE.BoxGeometry(15.6,0.1,0.08), ledM)
      led.position.set(0,bH+2.72,6.58); g.add(led)

      // Rooftop billboard
      const pylonM = new THREE.MeshLambertMaterial({ color: 0x444444 })
      ;[-3,3].forEach(px => {
        const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.3,3.5,0.3), pylonM)
        pylon.position.set(px,bH+3.8,6.3); g.add(pylon)
      })
      const bbBack = new THREE.Mesh(new THREE.BoxGeometry(12,2.8,0.25), new THREE.MeshLambertMaterial({ color: 0x222222 }))
      bbBack.position.set(0,bH+5.2,6.3); g.add(bbBack)
      const bbFrame = new THREE.Mesh(new THREE.BoxGeometry(12.3,3.1,0.18), new THREE.MeshLambertMaterial({ color: accent, emissive: accent, emissiveIntensity: 0.4 }))
      bbFrame.position.set(0,bH+5.2,6.2); g.add(bbFrame)

      // Billboard canvas
      const bbC = document.createElement('canvas'); bbC.width = 1024; bbC.height = 256
      const bbCtx = bbC.getContext('2d')!
      bbCtx.fillStyle = `rgb(${Math.floor(r*0.2)},${Math.floor(gv*0.2)},${Math.floor(bv*0.2)})`
      bbCtx.fillRect(0,0,1024,256)
      bbCtx.strokeStyle = `rgba(${r},${gv},${bv},0.9)`; bbCtx.lineWidth = 6
      bbCtx.strokeRect(6,6,1012,244)
      bbCtx.font = '110px serif'; bbCtx.textAlign = 'left'; bbCtx.textBaseline = 'middle'
      bbCtx.fillStyle = '#ffffff'
      bbCtx.fillText(building.icon || '🏪', 30, 128)
      bbCtx.font = 'bold 88px Arial'
      bbCtx.shadowColor = `rgb(${r},${gv},${bv})`; bbCtx.shadowBlur = 20
      bbCtx.fillText(building.name.toUpperCase(), 165, 110)
      bbCtx.shadowBlur = 0; bbCtx.font = '32px Arial'
      bbCtx.fillStyle = `rgba(${r},${gv},${bv},1)`
      bbCtx.fillText((building.tagline || '').toUpperCase(), 168, 168)
      const billboard = new THREE.Mesh(new THREE.BoxGeometry(11.8,2.6,0.05), new THREE.MeshLambertMaterial({ map: new THREE.CanvasTexture(bbC) }))
      billboard.position.set(0,bH+5.2,6.45); g.add(billboard)
      const bbL = new THREE.PointLight(accent, 1.2, 12)
      bbL.position.set(0,bH+7,8); g.add(bbL)

      // Canopy
      const canopy = new THREE.Mesh(new THREE.BoxGeometry(7,0.18,3.5), new THREE.MeshLambertMaterial({ color: accent }))
      canopy.position.set(0,3.2,8.3); g.add(canopy)
      ;[-2.8,2.8].forEach(cx => {
        const sup = new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.07,3.2,6), mSteel)
        sup.position.set(cx,1.6,9.8); g.add(sup)
      })

      // Door
      const doorFr = new THREE.Mesh(new THREE.BoxGeometry(4.2,3.8,0.15), new THREE.MeshLambertMaterial({ color: 0x555555 }))
      doorFr.position.set(0,1.9,6.7); g.add(doorFr)
      const dGlass = new THREE.MeshLambertMaterial({ color: 0x90c8f0, transparent: true, opacity: 0.4 })
      ;[-0.95,0.95].forEach(dx => {
        const dp = new THREE.Mesh(new THREE.BoxGeometry(1.8,3.6,0.08), dGlass)
        dp.position.set(dx,1.9,6.75); g.add(dp)
      })

      // Ground stripe
      const str = new THREE.Mesh(new THREE.BoxGeometry(16.2,0.35,0.12), new THREE.MeshLambertMaterial({ color: accent }))
      str.position.set(0,0.18,6.6); g.add(str)

      // Lights
      const sL2 = new THREE.PointLight(accent, 0.8, 18); sL2.position.set(0,2,9); g.add(sL2)
      const sL3 = new THREE.PointLight(0xfff8f0, 1.5, 12); sL3.position.set(0,bH-1,5); g.add(sL3)

      g.position.set(building.position.x, 0, building.position.z)
      g.rotation.y = building.rotation
      scene.add(g)

      const entrance = new THREE.Vector3(0,0,10.5)
        .applyEuler(new THREE.Euler(0, building.rotation, 0))
        .add(new THREE.Vector3(building.position.x, 0, building.position.z))
      buildingData.push({ building, entrance })
    })

    // ── PLAYER ────────────────────────────────────────────────
    const playerGroup = new THREE.Group()
    const mSkin  = new THREE.MeshLambertMaterial({ color: 0xFFAA77 })
    const mShirt = new THREE.MeshLambertMaterial({ color: 0x3366cc })
    const mPants = new THREE.MeshLambertMaterial({ color: 0x2a2a4a })
    const mShoes = new THREE.MeshLambertMaterial({ color: 0x222222 })
    const mHair  = new THREE.MeshLambertMaterial({ color: 0x1a0a00 })
    const mWhite = new THREE.MeshLambertMaterial({ color: 0xffffff })

    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.52,0.62,0.28), mShirt)
    torso.position.y = 1.08; torso.castShadow = true; playerGroup.add(torso)
    const collar = new THREE.Mesh(new THREE.BoxGeometry(0.3,0.12,0.3), mWhite)
    collar.position.set(0,1.35,0); playerGroup.add(collar)
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.38,0.4,0.34), mSkin)
    head.position.y = 1.66; head.castShadow = true; playerGroup.add(head)
    const hairTop = new THREE.Mesh(new THREE.BoxGeometry(0.4,0.14,0.36), mHair)
    hairTop.position.set(0,1.89,0); playerGroup.add(hairTop)
    ;[-0.1,0.1].forEach(ex => {
      const ew = new THREE.Mesh(new THREE.BoxGeometry(0.12,0.1,0.04), mWhite)
      ew.position.set(ex,1.67,0.15); playerGroup.add(ew)
      const eye = new THREE.Mesh(new THREE.BoxGeometry(0.08,0.07,0.05), new THREE.MeshLambertMaterial({ color: 0x1a1a1a }))
      eye.position.set(ex,1.67,0.17); playerGroup.add(eye)
    })
    ;[{n:'la',x:-0.36},{n:'ra',x:0.36}].forEach(({n,x}) => {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.18,0.32,0.2), mShirt)
      arm.position.set(x,1.12,0); arm.name = n; playerGroup.add(arm)
    })
    ;[{n:'ll',x:-0.14},{n:'rl',x:0.14}].forEach(({n,x}) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.22,0.38,0.24), mPants)
      leg.position.set(x,0.56,0); leg.name = n; playerGroup.add(leg)
      const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.22,0.1,0.3), mShoes)
      shoe.position.set(x,0.05,0.03); playerGroup.add(shoe)
    })
    playerGroup.position.set(0,0,10)
    scene.add(playerGroup)

    // ── NPCs ──────────────────────────────────────────────────
    const NPC_CONFIGS = [
      {shirt:0xCC3344,pants:0x224466,skin:0xFFCC88,hair:0x111111},
      {shirt:0x228844,pants:0x44221A,skin:0xFFAA66,hair:0x3B2005},
      {shirt:0x884499,pants:0x334422,skin:0xFFCC99,hair:0x1a1a1a},
      {shirt:0xCC8833,pants:0x223344,skin:0xF5A87A,hair:0x6B3A2A},
      {shirt:0x3366AA,pants:0x443322,skin:0xFFBB88,hair:0x000000},
      {shirt:0x886633,pants:0x2a2a44,skin:0xFFD0A0,hair:0x2a1a00},
      {shirt:0x446644,pants:0x553322,skin:0xE8A070,hair:0x110800},
      {shirt:0xDD4477,pants:0x334455,skin:0xFFC090,hair:0x221100},
    ]
    const NPC_ROUTES = [
      [{x:-15,z:0},{x:15,z:0}],[{x:0,z:-15},{x:0,z:15}],
      [{x:-12,z:-6},{x:12,z:6}],[{x:12,z:-6},{x:-12,z:6}],
      [{x:-8,z:8},{x:8,z:-8}],[{x:8,z:8},{x:-8,z:-8}],
      [{x:-6,z:-12},{x:6,z:12}],[{x:6,z:-12},{x:-6,z:12}],
    ]
    const npcList: Array<{group:THREE.Group;route:any[];targetIdx:number;speed:number;walkT:number}> = []

    NPC_CONFIGS.forEach((cfg, i) => {
      const g = new THREE.Group()
      const sk = new THREE.MeshLambertMaterial({ color: cfg.skin })
      const sh = new THREE.MeshLambertMaterial({ color: cfg.shirt })
      const pa = new THREE.MeshLambertMaterial({ color: cfg.pants })
      const hr = new THREE.MeshLambertMaterial({ color: cfg.hair })
      const nt = new THREE.Mesh(new THREE.BoxGeometry(0.46,0.58,0.24), sh)
      nt.position.y = 1.07; nt.castShadow = true; g.add(nt)
      const nh = new THREE.Mesh(new THREE.BoxGeometry(0.34,0.36,0.30), sk)
      nh.position.y = 1.59; g.add(nh)
      const nht = new THREE.Mesh(new THREE.BoxGeometry(0.36,0.13,0.32), hr)
      nht.position.set(0,1.78,0); g.add(nht)
      const nla = new THREE.Mesh(new THREE.BoxGeometry(0.16,0.5,0.18), sh)
      nla.position.set(-0.32,0.96,0); nla.name='nla'; g.add(nla)
      const nra = new THREE.Mesh(new THREE.BoxGeometry(0.16,0.5,0.18), sh)
      nra.position.set(0.32,0.96,0); nra.name='nra'; g.add(nra)
      ;[-0.12,0.12].forEach((lx,li) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.19,0.38,0.2), pa)
        leg.position.set(lx,0.56,0); leg.name = li===0?'nll':'nrl'; g.add(leg)
        const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.21,0.1,0.28), new THREE.MeshLambertMaterial({ color: 0x111111 }))
        shoe.position.set(lx,0.04,0.02); g.add(shoe)
      })
      const route = NPC_ROUTES[i % NPC_ROUTES.length]
      g.position.set(route[0].x, 0, route[0].z)
      scene.add(g)
      npcList.push({ group: g, route, targetIdx: 1, speed: 0.55+Math.random()*0.5, walkT: Math.random()*Math.PI*2 })
    })

    // ── INPUT ─────────────────────────────────────────────────
    const keys: Record<string, boolean> = {}
    let camYaw = 0, camPitch = 0.35, camDist = 6.5, walkT = 0

    const onKeyDown = (e: KeyboardEvent) => {
      keys[e.code] = true
      if (e.code === 'KeyE' && nearBuildingRef.current && !shopOpenRef.current) {
        setShopBuilding(nearBuildingRef.current)
        shopOpenRef.current = true
      }
      if (e.code === 'Escape') {
        if (shopOpenRef.current) {
          setShopBuilding(null)
          shopOpenRef.current = false
          return
        }
        if (document.pointerLockElement) document.exitPointerLock()
      }
    }
    const onKeyUp = (e: KeyboardEvent) => { keys[e.code] = false }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)

    renderer.domElement.addEventListener('click', () => {
      if (!shopOpenRef.current) renderer.domElement.requestPointerLock()
    })
    const onMouseMove = (e: MouseEvent) => {
      if (document.pointerLockElement !== renderer.domElement || shopOpenRef.current) return
      camYaw   -= e.movementX * 0.003
      camPitch -= e.movementY * 0.003
      camPitch  = Math.max(0.12, Math.min(0.82, camPitch))
    }
    const onWheel = (e: WheelEvent) => {
      if (document.pointerLockElement !== renderer.domElement) return
      camDist += e.deltaY * 0.01
      camDist = Math.max(3, Math.min(14, camDist))
    }
    window.addEventListener('mousemove', onMouseMove)
    renderer.domElement.addEventListener('wheel', onWheel, { passive: true })

    // ── MINIMAP CANVAS ────────────────────────────────────────
    const mmCanvas = document.getElementById('gm-minimap') as HTMLCanvasElement
    const mmCtx = mmCanvas?.getContext('2d')
    function drawMinimap() {
      if (!mmCtx) return
      mmCtx.clearRect(0,0,320,320)
      mmCtx.save()
      mmCtx.beginPath(); mmCtx.arc(160,160,158,0,Math.PI*2); mmCtx.clip()
      mmCtx.fillStyle = '#2a3a2a'; mmCtx.fillRect(0,0,320,320)
      const sc = 320/80, cx = 160, cy = 160
      mmCtx.fillStyle = '#555'
      mmCtx.fillRect(0,cy-7,320,14); mmCtx.fillRect(cx-7,0,14,320)
      mmCtx.fillStyle = '#888'; mmCtx.fillRect(cx-8,cy-8,16,16)
      buildings.forEach(b => {
        const sx = cx+b.position.x*sc, sy = cy+b.position.z*sc
        mmCtx.fillStyle = b.accentColor
        mmCtx.fillRect(sx-9,sy-9,18,18)
        mmCtx.fillStyle = 'rgba(255,255,255,0.8)'
        mmCtx.font = 'bold 10px sans-serif'; mmCtx.textAlign = 'center'
        mmCtx.fillText(b.icon||'🏪', sx, sy+4)
      })
      npcList.forEach(n => {
        const nx = cx+n.group.position.x*sc, ny = cy+n.group.position.z*sc
        mmCtx.fillStyle = '#aaffaa'
        mmCtx.beginPath(); mmCtx.arc(nx,ny,2,0,Math.PI*2); mmCtx.fill()
      })
      const px = cx+playerGroup.position.x*sc, py = cy+playerGroup.position.z*sc
      mmCtx.fillStyle = '#fff'
      mmCtx.shadowColor = 'rgba(200,169,110,0.8)'; mmCtx.shadowBlur = 6
      mmCtx.beginPath(); mmCtx.arc(px,py,5,0,Math.PI*2); mmCtx.fill()
      mmCtx.shadowBlur = 0
      mmCtx.strokeStyle = '#c8a96e'; mmCtx.lineWidth = 2
      mmCtx.beginPath(); mmCtx.moveTo(px,py)
      mmCtx.lineTo(px+Math.sin(-playerGroup.rotation.y)*14, py+Math.cos(-playerGroup.rotation.y)*14)
      mmCtx.stroke()
      if (nearBuildingRef.current) {
        const b = nearBuildingRef.current
        const sx = cx+b.position.x*sc, sy = cy+b.position.z*sc
        mmCtx.strokeStyle = 'rgba(255,255,255,0.8)'; mmCtx.lineWidth = 2
        mmCtx.strokeRect(sx-11,sy-11,22,22)
      }
      mmCtx.restore()
    }

    // ── ANIMATION LOOP ────────────────────────────────────────
    const clock = new THREE.Clock()
    let frameId: number

    const animate = () => {
      frameId = requestAnimationFrame(animate)
      const dt = Math.min(clock.getDelta(), 0.05)

      if (!shopOpenRef.current) {
        const dir = new THREE.Vector3()
        if (keys['KeyW']||keys['ArrowUp'])    dir.z -= 1
        if (keys['KeyS']||keys['ArrowDown'])  dir.z += 1
        if (keys['KeyA']||keys['ArrowLeft'])  dir.x -= 1
        if (keys['KeyD']||keys['ArrowRight']) dir.x += 1
        const moving = dir.length() > 0.01

        if (moving) {
          dir.normalize().multiplyScalar(5.5*dt)
          dir.applyEuler(new THREE.Euler(0,camYaw,0))
          let nx = playerGroup.position.x + dir.x
          let nz = playerGroup.position.z + dir.z
          playerGroup.rotation.y = Math.atan2(dir.x, dir.z)
          let blocked = false
          buildingData.forEach(({ building }) => {
            const ddx = nx - building.position.x
            const ddz = nz - building.position.z
            const cr = Math.cos(-building.rotation)
            const sr = Math.sin(-building.rotation)
            const lx = ddx*cr - ddz*sr
            const lz2 = ddx*sr + ddz*cr
            if (Math.abs(lx) < 8.5 && lz2 < 7.5 && lz2 > -7) blocked = true
          })
          if (!blocked && Math.abs(nx) < 55) playerGroup.position.x = nx
          if (!blocked && Math.abs(nz) < 55) playerGroup.position.z = nz
          walkT += dt * 9
        }

        playerGroup.children.forEach(c => {
          if (c.name==='ll') c.rotation.x = moving ? Math.sin(walkT)*0.55 : 0
          if (c.name==='rl') c.rotation.x = moving ? -Math.sin(walkT)*0.55 : 0
          if (c.name==='la') c.rotation.x = moving ? -Math.sin(walkT)*0.4 : 0
          if (c.name==='ra') c.rotation.x = moving ? Math.sin(walkT)*0.4 : 0
        })

        // Near building detection
        let best: Building | null = null; let bestD = Infinity
        buildingData.forEach(({ building, entrance }) => {
          const dx = playerGroup.position.x - entrance.x
          const dz = playerGroup.position.z - entrance.z
          const d = Math.sqrt(dx*dx+dz*dz)
          if (d < 5.5 && d < bestD) { best = building; bestD = d }
        })
        if (best !== nearBuildingRef.current) {
          nearBuildingRef.current = best
          setNearBuilding(best)
        }
      }

      // NPC animation
      npcList.forEach(n => {
        const t = n.route[n.targetIdx]
        const dx = t.x - n.group.position.x
        const dz = t.z - n.group.position.z
        const d = Math.sqrt(dx*dx+dz*dz)
        if (d < 0.4) { n.targetIdx = (n.targetIdx+1)%n.route.length; return }
        n.group.position.x += dx/d*n.speed*dt
        n.group.position.z += dz/d*n.speed*dt
        n.group.rotation.y = Math.atan2(dx,dz)
        n.walkT += dt*7
        const sw = Math.sin(n.walkT)
        n.group.children.forEach(c => {
          if (c.name==='nll') c.rotation.x = sw*0.55
          if (c.name==='nrl') c.rotation.x = -sw*0.55
          if (c.name==='nla') c.rotation.x = -sw*0.35
          if (c.name==='nra') c.rotation.x = sw*0.35
        })
      })

      // Camera
      const target = playerGroup.position.clone().add(new THREE.Vector3(0,1.5,0))
      const desired = new THREE.Vector3(
        playerGroup.position.x + Math.sin(camYaw)*Math.cos(camPitch)*camDist,
        playerGroup.position.y + 1.5 + Math.sin(camPitch)*camDist,
        playerGroup.position.z + Math.cos(camYaw)*Math.cos(camPitch)*camDist
      )
      camera.position.lerp(desired, 0.12)
      camera.lookAt(target)

      drawMinimap()
      renderer.render(scene, camera)
    }
    animate()

    const onResize = () => {
      W = mount.clientWidth; H = mount.clientHeight
      camera.aspect = W/H; camera.updateProjectionMatrix()
      renderer.setSize(W,H)
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement)
    }
  }, [buildings])

  return (
    <div style={{ width: '100vw', height: '100vh', overflow: 'hidden', position: 'relative' }}>
      {/* 3D Canvas */}
      <div ref={mountRef} style={{ width: '100%', height: '100%', cursor: 'crosshair' }} />

      {/* TOP HUD */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, padding: '16px 24px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', pointerEvents: 'none' }}>
        {/* Brand */}
        <div style={{ background: 'rgba(15,12,8,0.88)', border: '1px solid rgba(200,169,110,0.35)', borderRadius: 12, padding: '10px 18px', display: 'flex', alignItems: 'center', gap: 12, backdropFilter: 'blur(12px)' }}>
          <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'linear-gradient(135deg,#8a6d3a,#c8a96e)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🏬</div>
          <div>
            <div style={{ fontFamily: 'Georgia', fontSize: 14, color: '#e8d5a0', letterSpacing: 2 }}>GRAND MALL</div>
            <div style={{ fontSize: 9, color: '#7a8a7a', letterSpacing: 2 }}>{cityName.toUpperCase()}</div>
          </div>
        </div>
        {/* Cart button */}
        <div style={{ pointerEvents: 'all' }}>
          <button onClick={() => setCartOpen(true)} style={{ background: 'rgba(15,12,8,0.88)', border: '1px solid rgba(200,169,110,0.35)', borderRadius: '12px 4px 12px 12px', padding: '10px 18px', display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', color: '#e8d5a0', fontSize: 13, fontWeight: 700, backdropFilter: 'blur(12px)' }}>
            <span style={{ fontSize: 18 }}>🛍️</span>
            <span>My Cart</span>
            <div style={{ background: 'linear-gradient(135deg,#c0392b,#e74c3c)', color: '#fff', borderRadius: '50%', width: 20, height: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 800 }}>{count()}</div>
          </button>
        </div>
      </div>

      {/* BOTTOM HUD */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '0 24px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', pointerEvents: 'none' }}>
        <div style={{ background: 'rgba(15,12,8,0.88)', border: '1px solid rgba(200,169,110,0.35)', borderRadius: 10, padding: '10px 16px', fontSize: 11, color: '#8a9a8a', lineHeight: 2, backdropFilter: 'blur(10px)' }}>
          <b style={{ color: '#e8d5a0' }}>W A S D</b> Move &nbsp;·&nbsp;
          <b style={{ color: '#e8d5a0' }}>Mouse</b> Look &nbsp;·&nbsp;
          <b style={{ color: '#e8d5a0' }}>E</b> Enter Shop &nbsp;·&nbsp;
          <b style={{ color: '#e8d5a0' }}>Esc</b> Unlock
        </div>
        {/* Minimap */}
        <div style={{ width: 160, height: 160, position: 'relative' }}>
          <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: 'rgba(15,12,8,0.88)', border: '2px solid #8a6d3a' }} />
          <div style={{ position: 'absolute', top: 4, left: '50%', transform: 'translateX(-50%)', fontFamily: 'Georgia', fontSize: 11, color: '#c8a96e', fontWeight: 600, zIndex: 2 }}>N</div>
          <canvas id="gm-minimap" width={320} height={320} style={{ width: 160, height: 160, borderRadius: '50%', position: 'relative', zIndex: 1 }} />
        </div>
      </div>

      {/* E KEY PROMPT */}
      {nearBuilding && !shopBuilding && (
        <div style={{ position: 'absolute', bottom: 110, left: '50%', transform: 'translateX(-50%)', display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(15,12,8,0.88)', border: '1px solid rgba(200,169,110,0.35)', borderRadius: 30, padding: '11px 24px', backdropFilter: 'blur(12px)', pointerEvents: 'none' }}>
          <div style={{ width: 26, height: 26, borderRadius: 6, background: 'linear-gradient(135deg,#8a6d3a,#c8a96e)', color: '#1a1410', fontWeight: 800, fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>E</div>
          <span style={{ color: '#e8d5a0', fontSize: 13, fontWeight: 700 }}>Enter {nearBuilding.name}</span>
        </div>
      )}

      {/* SHOP INTERIOR */}
      {shopBuilding && (
        <ShopScreen
          building={shopBuilding}
          onClose={() => { setShopBuilding(null); shopOpenRef.current = false }}
          cartItems={items}
          onAdd={addItem}
          onRemove={removeItem}
          onQty={changeQty}
          onCheckout={() => {}}
        />
      )}

      {/* CART PANEL */}
      {cartOpen && (
        <CartPanel
          items={items}
          total={total()}
          onClose={() => setCartOpen(false)}
          onRemove={removeItem}
          onQty={changeQty}
          onCheckout={() => { setCartOpen(false) }}
        />
      )}
    </div>
  )
}

// ── SHOP SCREEN ───────────────────────────────────────────────
function ShopScreen({ building, onClose, cartItems, onAdd, onRemove, onQty, onCheckout }: any) {
  const [products, setProducts] = useState<any[]>([])
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [successOpen, setSuccessOpen] = useState(false)
  const { clearCart, total, count } = useCartStore()

  useEffect(() => {
    fetch(`/api/products?buildingId=${building._id}`)
      .then(r => r.json())
      .then(({ data }) => setProducts(data || []))
  }, [building._id])

  const shopTotal = cartItems.reduce((a: number, c: any) => a + c.price * c.qty, 0)
  const shopCount = cartItems.reduce((a: number, c: any) => a + c.qty, 0)

  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 50, background: '#f0e6d2', display: 'flex', flexDirection: 'column' }}>
      {/* Top bar with gold line */}
      <div style={{ height: 6, background: 'linear-gradient(90deg,transparent,#c8a96e,#e8d5a0,#c8a96e,transparent)' }} />

      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg,#2a1f12,#1a1308)', padding: '0 32px', height: 72, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #8a6d3a', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 46, height: 46, borderRadius: '50%', background: 'linear-gradient(135deg,#8a6d3a,#c8a96e)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>{building.icon}</div>
          <div>
            <div style={{ fontFamily: 'Georgia', fontSize: 20, color: '#e8d5a0', letterSpacing: 2 }}>{building.name}</div>
            <div style={{ fontSize: 11, color: '#8a7a5a', letterSpacing: 2, textTransform: 'uppercase' }}>{building.tagline}</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={onClose} style={{ padding: '9px 22px', borderRadius: 8, background: 'transparent', border: '1px solid #8a6d3a', color: '#e8d5a0', fontSize: 12, fontWeight: 800, cursor: 'pointer' }}>← Continue Exploring</button>
          <button onClick={() => cartItems.length > 0 && setCheckoutOpen(true)} style={{ padding: '9px 22px', borderRadius: 8, background: 'linear-gradient(135deg,#8a6d3a,#c8a96e)', border: 'none', color: '#1a1410', fontSize: 12, fontWeight: 800, cursor: 'pointer' }}>🛒 Purchase Now</button>
        </div>
      </div>

      {/* Gold divider */}
      <div style={{ height: 1, background: 'linear-gradient(90deg,transparent,#8a6d3a,#c8a96e,#8a6d3a,transparent)', flexShrink: 0 }} />

      {/* Body */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        {/* Products */}
        <div style={{ flex: 1, padding: '24px 28px', overflowY: 'auto' }}>
          <div style={{ fontFamily: 'Georgia', fontSize: 11, color: '#c8a96e', letterSpacing: 4, textTransform: 'uppercase', marginBottom: 20 }}>{building.tagline}</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(185px,1fr))', gap: 16 }}>
            {products.map((p: any) => {
              const pid = `${building._id}-${p._id}`
              const inCart = cartItems.find((c: any) => c.pid === pid)
              const disc = p.mrp ? Math.round((1-p.price/p.mrp)*100) : 0
              return (
                <div key={p._id} style={{ background: '#fff', borderRadius: 12, border: '1px solid #e8ddd0', overflow: 'hidden', transition: 'transform 0.2s' }}>
                  <div style={{ height: 130, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 58, background: 'linear-gradient(135deg,#faf5ee,#f0e8d8)', position: 'relative' }}>
                    {p.emoji}
                    {disc > 0 && <div style={{ position: 'absolute', top: 8, right: 8, background: 'linear-gradient(135deg,#8a6d3a,#c8a96e)', color: '#1a1410', fontSize: 9, fontWeight: 800, padding: '3px 8px', borderRadius: 20 }}>-{disc}%</div>}
                    {p.badge && !disc && <div style={{ position: 'absolute', top: 8, right: 8, background: 'linear-gradient(135deg,#1a56a0,#2d7dd2)', color: '#fff', fontSize: 9, fontWeight: 800, padding: '3px 8px', borderRadius: 20 }}>{p.badge}</div>}
                  </div>
                  <div style={{ padding: '12px 14px 14px' }}>
                    <div style={{ fontSize: 9, color: '#b09060', textTransform: 'uppercase', letterSpacing: 2, marginBottom: 3 }}>{p.brand}</div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: '#2a1f12', marginBottom: 5, lineHeight: 1.3 }}>{p.name}</div>
                    <div style={{ fontSize: 15, fontWeight: 900, color: '#2a1f12', marginBottom: 4 }}>
                      ₹{p.price.toLocaleString()}
                      {p.mrp && <span style={{ fontSize: 10, color: '#b09080', textDecoration: 'line-through', marginLeft: 6 }}>₹{p.mrp.toLocaleString()}</span>}
                    </div>
                    <div style={{ fontSize: 10, color: '#c8a030', marginBottom: 11 }}>{'★'.repeat(Math.round(p.rating || 4))}{'☆'.repeat(5-Math.round(p.rating || 4))}</div>
                    <button
                      onClick={() => onAdd({ pid, productId: p._id, name: p.name, price: p.price, emoji: p.emoji, imageUrl: p.imageUrl, buildingName: building.name, buildingId: building._id, brand: p.brand })}
                      style={{ width: '100%', padding: 9, borderRadius: 7, border: 'none', cursor: 'pointer', fontWeight: 800, fontSize: 11, letterSpacing: 1, textTransform: 'uppercase', background: inCart ? 'linear-gradient(135deg,#1a4a2a,#2a6a3a)' : 'linear-gradient(135deg,#2a1f12,#3a2a18)', color: inCart ? '#a0f0b0' : '#e8d5a0' }}
                    >
                      {inCart ? '✓ Added' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Cart Sidebar */}
        <div style={{ width: 300, background: 'linear-gradient(180deg,#faf2e8,#f0e6d8)', borderLeft: '1px solid #ddd0b8', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
          <div style={{ padding: '18px 20px 14px', background: 'linear-gradient(135deg,#2a1f12,#1a1308)', borderBottom: '1px solid #8a6d3a' }}>
            <div style={{ fontFamily: 'Georgia', fontSize: 13, color: '#e8d5a0', letterSpacing: 2 }}>Shopping Cart</div>
            <div style={{ fontSize: 10, color: '#7a6a4a', marginTop: 3 }}>{shopCount} items</div>
          </div>
          <div style={{ flex: 1, overflowY: 'auto', padding: '12px 14px' }}>
            {cartItems.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px 0', color: '#7a6a4a' }}>
                <div style={{ fontSize: 36, marginBottom: 8 }}>🛒</div>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1 }}>CART IS EMPTY</div>
              </div>
            ) : cartItems.map((item: any) => (
              <div key={item.pid} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', padding: '10px 0', borderBottom: '1px solid #e0d0b8' }}>
                <div style={{ fontSize: 24, flexShrink: 0 }}>{item.emoji}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#2a1f12', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.name}</div>
                  <div style={{ fontSize: 12, fontWeight: 800, color: '#2a1f12', marginTop: 2 }}>₹{(item.price*item.qty).toLocaleString()}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 5 }}>
                    <button onClick={() => onQty(item.pid,-1)} style={{ background: 'linear-gradient(135deg,#2a1f12,#3a2a18)', color: '#c8a96e', border: 'none', width: 20, height: 20, borderRadius: 4, fontSize: 13, cursor: 'pointer', fontWeight: 700 }}>-</button>
                    <span style={{ fontSize: 11, fontWeight: 700, color: '#2a1f12' }}>{item.qty}</span>
                    <button onClick={() => onQty(item.pid,1)} style={{ background: 'linear-gradient(135deg,#2a1f12,#3a2a18)', color: '#c8a96e', border: 'none', width: 20, height: 20, borderRadius: 4, fontSize: 13, cursor: 'pointer', fontWeight: 700 }}>+</button>
                  </div>
                </div>
                <button onClick={() => onRemove(item.pid)} style={{ background: 'none', border: 'none', color: '#c8a090', cursor: 'pointer', fontSize: 13 }}>✕</button>
              </div>
            ))}
          </div>
          <div style={{ padding: '14px 16px', borderTop: '1px solid #ddd0b8', background: 'linear-gradient(135deg,#2a1f12,#1a1308)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#7a6a4a', marginBottom: 5 }}><span>SUBTOTAL</span><span>₹{shopTotal.toLocaleString()}</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 15, fontWeight: 900, color: '#e8d5a0', marginBottom: 14, fontFamily: 'Georgia' }}><span>TOTAL</span><span>₹{shopTotal.toLocaleString()}</span></div>
            <button
              onClick={() => cartItems.length > 0 && setCheckoutOpen(true)}
              disabled={cartItems.length === 0}
              style={{ width: '100%', padding: 13, borderRadius: 8, background: cartItems.length > 0 ? 'linear-gradient(135deg,#8a6d3a,#c8a96e)' : '#5a4a2a', color: '#1a1410', border: 'none', fontSize: 12, fontWeight: 800, cursor: cartItems.length > 0 ? 'pointer' : 'not-allowed', letterSpacing: 1 }}
            >
              Proceed to Checkout →
            </button>
          </div>
        </div>
      </div>

      {/* CHECKOUT MODAL */}
      {checkoutOpen && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 80, background: 'rgba(10,8,4,0.75)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: 'linear-gradient(160deg,#2a2018,#1a1410)', border: '1px solid #8a6d3a', borderRadius: 16, width: '90%', maxWidth: 520, overflow: 'hidden' }}>
            <div style={{ height: 3, background: 'linear-gradient(90deg,transparent,#c8a96e,transparent)' }} />
            <div style={{ padding: '22px 28px 16px', borderBottom: '1px solid rgba(200,169,110,0.2)', display: 'flex', justifyContent: 'space-between' }}>
              <h2 style={{ fontFamily: 'Georgia', fontSize: 18, color: '#e8d5a0', letterSpacing: 2 }}>Order Summary</h2>
              <span style={{ color: '#7a6a4a', fontSize: 12 }}>{shopCount} items</span>
            </div>
            <div style={{ padding: '20px 28px 28px' }}>
              <div style={{ background: 'rgba(0,0,0,0.25)', border: '1px solid rgba(200,169,110,0.15)', borderRadius: 10, padding: 14, marginBottom: 16, maxHeight: 200, overflowY: 'auto' }}>
                {cartItems.map((item: any) => (
                  <div key={item.pid} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#a09070', padding: '5px 0', borderBottom: '1px solid rgba(200,169,110,0.08)' }}>
                    <span>{item.emoji} {item.name}{item.qty>1?` x${item.qty}`:''}</span>
                    <span>₹{(item.price*item.qty).toLocaleString()}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 16, fontWeight: 900, color: '#e8d5a0', padding: '14px 0 0', fontFamily: 'Georgia' }}>
                <span>Grand Total</span><span>₹{shopTotal.toLocaleString()}</span>
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
                <button
                  onClick={async () => {
  try {
    await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        items: cartItems.map((i: any) => ({
          productId:    i.productId,
          name:         i.name,
          price:        i.price,
          qty:          i.qty,
          buildingName: i.buildingName,
          emoji:        i.emoji,
          brand:        i.brand,
        })),
        total:  shopTotal,
        cityId: building.cityId || '',
      }),
    })
  } catch (e) {
    console.error('Order save failed', e)
  }
  clearCart()
  setCheckoutOpen(false)
  setSuccessOpen(true)
}}
                  style={{ flex: 1, padding: 13, background: 'linear-gradient(135deg,#8a6d3a,#c8a96e)', color: '#1a1410', border: 'none', borderRadius: 8, fontSize: 12, fontWeight: 800, cursor: 'pointer' }}
                >✓ Place Order</button>
                <button onClick={() => setCheckoutOpen(false)} style={{ padding: '13px 20px', background: 'transparent', border: '1px solid rgba(200,169,110,0.25)', color: '#7a6a4a', borderRadius: 8, cursor: 'pointer', fontSize: 12, fontWeight: 700 }}>Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUCCESS */}
      {successOpen && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 90, background: 'rgba(10,8,4,0.8)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: 'linear-gradient(160deg,#2a2018,#1a1410)', border: '1px solid #8a6d3a', borderRadius: 16, width: '90%', maxWidth: 440, padding: '44px 36px', textAlign: 'center' }}>
            <div style={{ height: 3, background: 'linear-gradient(90deg,transparent,#c8a96e,transparent)', margin: '-44px -36px 40px' }} />
            <div style={{ fontSize: 64, marginBottom: 16 }}>🎉</div>
            <h2 style={{ fontFamily: 'Georgia', fontSize: 24, color: '#e8d5a0', letterSpacing: 3, marginBottom: 10 }}>Order Placed!</h2>
            <div style={{ fontFamily: 'Georgia', fontSize: 30, fontWeight: 700, color: '#c8a96e', margin: '14px 0 18px' }}>₹{shopTotal.toLocaleString()}</div>
            <div style={{ color: '#7a8a7a', fontSize: 12, lineHeight: 1.9, marginBottom: 28 }}>
              Thank you for shopping at Grand Mall!<br />
              Estimated delivery: <strong style={{ color: '#c8a96e' }}>2-4 business days</strong>
            </div>
            <button
              onClick={() => { setSuccessOpen(false); onClose() }}
              style={{ padding: '13px 40px', background: 'linear-gradient(135deg,#8a6d3a,#c8a96e)', color: '#1a1410', border: 'none', borderRadius: 8, fontSize: 12, fontWeight: 800, cursor: 'pointer', letterSpacing: 1.5 }}
            >Continue Shopping</button>
          </div>
        </div>
      )}
    </div>
  )
}

// ── CART PANEL (from HUD) ─────────────────────────────────────
function CartPanel({ items, total, onClose, onRemove, onQty, onCheckout }: any) {
  return (
    <div style={{ position: 'absolute', top: 0, right: 0, width: 420, height: '100vh', background: 'linear-gradient(180deg,#2a2018,#1a1410)', borderLeft: '1px solid #8a6d3a', zIndex: 60, display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: 22, borderBottom: '1px solid rgba(200,169,110,0.2)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ fontFamily: 'Georgia', fontSize: 16, color: '#e8d5a0', letterSpacing: 2 }}>🛍️ My Cart</h2>
        <button onClick={onClose} style={{ background: 'none', border: '1px solid rgba(200,169,110,0.2)', color: '#7a6a4a', fontSize: 18, cursor: 'pointer', borderRadius: 6, width: 30, height: 30 }}>✕</button>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px' }}>
        {items.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <div style={{ fontSize: 52, marginBottom: 14 }}>🛍️</div>
            <div style={{ fontFamily: 'Georgia', color: '#e8d5a0', fontSize: 13, letterSpacing: 2 }}>CART IS EMPTY</div>
          </div>
        ) : items.map((item: any) => (
          <div key={item.pid} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', padding: '14px 0', borderBottom: '1px solid rgba(200,169,110,0.1)' }}>
            <div style={{ fontSize: 28 }}>{item.emoji}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#e8d5a0' }}>{item.name}{item.qty>1?` x${item.qty}`:''}</div>
              <div style={{ fontSize: 10, color: '#7a6a4a', margin: '2px 0' }}>{item.buildingName}</div>
              <div style={{ fontFamily: 'Georgia', fontSize: 13, color: '#c8a96e' }}>₹{(item.price*item.qty).toLocaleString()}</div>
            </div>
            <button onClick={() => onRemove(item.pid)} style={{ background: 'none', border: 'none', color: '#5a4a2a', cursor: 'pointer', fontSize: 14 }}>✕</button>
          </div>
        ))}
      </div>
      <div style={{ padding: 20, borderTop: '1px solid rgba(200,169,110,0.15)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'Georgia', fontSize: 15, fontWeight: 600, color: '#e8d5a0', marginBottom: 14 }}>
          <span>Total</span><span>₹{total.toLocaleString()}</span>
        </div>
        <button onClick={onCheckout} disabled={items.length===0} style={{ width: '100%', padding: 14, background: items.length>0?'linear-gradient(135deg,#8a6d3a,#c8a96e)':'#5a4a2a', color: '#1a1410', border: 'none', borderRadius: 8, fontSize: 12, fontWeight: 800, cursor: items.length>0?'pointer':'not-allowed', letterSpacing: 1.5 }}>
          Checkout →
        </button>
      </div>
    </div>
  )
}