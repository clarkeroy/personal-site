'use client'

import { useState, useEffect } from 'react'

const MAX_OFFSET = 12
const MOUSE_SENSITIVITY = 0.015
const TILT_SENSITIVITY = 0.25 // gamma/beta degrees to px

export default function HeroPortrait() {
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const isTouchDevice =
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0

    const onMouseMove = (e: MouseEvent) => {
      if (isTouchDevice) return
      const centerX = window.innerWidth / 2
      const centerY = window.innerHeight / 2
      const dx = (centerX - e.clientX) * MOUSE_SENSITIVITY
      const dy = (centerY - e.clientY) * MOUSE_SENSITIVITY
      setOffset({
        x: Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, dx)),
        y: Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, dy)),
      })
    }

    const onDeviceOrientation = (e: DeviceOrientationEvent) => {
      if (!isTouchDevice) return
      const gamma = e.gamma ?? 0 // left-right tilt, -90 to 90
      const beta = e.beta ?? 90  // front-back, ~90 when upright
      const dx = (gamma * TILT_SENSITIVITY)
      const dy = ((beta - 90) * TILT_SENSITIVITY)
      setOffset({
        x: Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, dx)),
        y: Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, dy)),
      })
    }

    const reset = () => setOffset({ x: 0, y: 0 })

    window.addEventListener('mousemove', onMouseMove)
    document.body.addEventListener('mouseleave', reset)

    if (typeof DeviceOrientationEvent !== 'undefined') {
      const requestPermission = (DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> }).requestPermission
      if (typeof requestPermission === 'function') {
        const enableOrientation = () => {
          requestPermission()
            .then(() => window.addEventListener('deviceorientation', onDeviceOrientation))
            .catch(() => {})
          document.documentElement.removeEventListener('touchstart', enableOrientation)
          document.documentElement.removeEventListener('click', enableOrientation)
        }
        document.documentElement.addEventListener('touchstart', enableOrientation, { once: true })
        document.documentElement.addEventListener('click', enableOrientation, { once: true })
      } else {
        window.addEventListener('deviceorientation', onDeviceOrientation)
      }
    }

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      document.body.removeEventListener('mouseleave', reset)
      window.removeEventListener('deviceorientation', onDeviceOrientation)
    }
  }, [])

  return (
    <div className="hero-image-wrapper">
      <img
        src="/assets/portrait.jpeg"
        alt="Portrait"
        className="hero-portrait"
        style={{
          transform: `translate(${offset.x}px, ${offset.y}px)`,
          transition: 'transform 0.15s ease-out',
        }}
      />
    </div>
  )
}
