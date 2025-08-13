// Starfield.js
'use client'
import { Canvas } from '@react-three/fiber'
import { Stars } from '@react-three/drei'

export default function Starfield() {
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      zIndex: -1,
      pointerEvents: 'none' // 👈 Allows clicks to pass through
    }}>
      <Canvas style={{ background: 'transparent' }}>
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      </Canvas>
    </div>
  )
}
