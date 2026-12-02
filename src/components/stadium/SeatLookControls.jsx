import { useEffect } from 'react'
import { useThree } from '@react-three/fiber'

import * as THREE from 'three'

function SeatLookControls({ enabled }) {
  const { camera, gl } = useThree()

  useEffect(() => {
    if (!enabled) return

    const element = gl.domElement

    let isDragging = false
    let previousX = 0
    let previousY = 0

    const sensitivity = 0.004

    // Use yaw-pitch-roll order for natural camera rotation.
    camera.rotation.order = 'YXZ'

    const handlePointerDown = (event) => {
      if (event.button !== 0) return

      isDragging = true

      previousX = event.clientX
      previousY = event.clientY

      element.setPointerCapture(event.pointerId)
    }

    const handlePointerMove = (event) => {
      if (!isDragging) return

      const deltaX = event.clientX - previousX
      const deltaY = event.clientY - previousY

      previousX = event.clientX
      previousY = event.clientY

      // Horizontal 360° rotation.
      camera.rotation.y -= deltaX * sensitivity

      // Vertical look control.
      camera.rotation.x -= deltaY * sensitivity

      // Prevent unnatural camera flipping.
      camera.rotation.x = THREE.MathUtils.clamp(
        camera.rotation.x,
        -1.25,
        1.25
      )
    }

    const handlePointerUp = (event) => {
      isDragging = false

      if (element.hasPointerCapture(event.pointerId)) {
        element.releasePointerCapture(event.pointerId)
      }
    }

    const handleContextMenu = (event) => {
      event.preventDefault()
    }

    element.addEventListener('pointerdown', handlePointerDown)
    element.addEventListener('pointermove', handlePointerMove)
    element.addEventListener('pointerup', handlePointerUp)
    element.addEventListener('pointercancel', handlePointerUp)
    element.addEventListener('contextmenu', handleContextMenu)

    return () => {
      element.removeEventListener('pointerdown', handlePointerDown)
      element.removeEventListener('pointermove', handlePointerMove)
      element.removeEventListener('pointerup', handlePointerUp)
      element.removeEventListener('pointercancel', handlePointerUp)
      element.removeEventListener('contextmenu', handleContextMenu)
    }
  }, [enabled, camera, gl])

  return null
}

export default SeatLookControls