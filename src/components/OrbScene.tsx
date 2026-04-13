import { Canvas, useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import type { SiteMode } from './ModeSwitch'

type FrameState = {
  pointer: { x: number; y: number }
  clock: { getElapsedTime: () => number }
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}

function Orb({ mode }: { mode: SiteMode }) {
  const group = useRef<THREE.Group | null>(null)
  const core = useRef<THREE.Mesh | null>(null)
  const wire = useRef<THREE.Mesh | null>(null)

  const palette = useMemo(() => {
    if (mode === 'creative') {
      return {
        emissive: new THREE.Color('#ff39de'),
        accent: new THREE.Color('#ffd244'),
      }
    }
    return {
      emissive: new THREE.Color('#00f5ff'),
      accent: new THREE.Color('#c13bff'),
    }
  }, [mode])

  useFrame((state: FrameState, dt: number) => {
    const g = group.current
    const c = core.current
    const w = wire.current
    if (!g || !c || !w) return

    const px = state.pointer.x
    const py = state.pointer.y
    const time = state.clock.getElapsedTime()

    const targetRX = py * 0.4 + Math.sin(time * 0.35) * 0.08
    const targetRY = px * 0.7 + Math.cos(time * 0.28) * 0.06

    g.rotation.x = lerp(g.rotation.x, targetRX, 1 - Math.pow(0.001, dt))
    g.rotation.y = lerp(g.rotation.y, targetRY, 1 - Math.pow(0.001, dt))
    g.rotation.z = Math.sin(time * 0.25) * 0.08

    const pulse = 0.35 + (Math.sin(time * 1.4) * 0.5 + 0.5) * 0.6
    ;(c.material as THREE.MeshStandardMaterial).emissiveIntensity = pulse
    ;(w.material as THREE.MeshBasicMaterial).opacity = 0.25 + pulse * 0.25
  })

  return (
    <group ref={group} position={[0, 0, 0]}>
      <mesh ref={core}>
        <icosahedronGeometry args={[1.15, 3]} />
        <meshStandardMaterial
          color={new THREE.Color('#0b1118')}
          emissive={palette.emissive}
          emissiveIntensity={0.55}
          metalness={0.8}
          roughness={0.25}
        />
      </mesh>
      <mesh ref={wire} scale={1.02}>
        <icosahedronGeometry args={[1.18, 2]} />
        <meshBasicMaterial
          color={palette.accent}
          wireframe
          transparent
          opacity={0.45}
        />
      </mesh>
    </group>
  )
}

export function OrbScene({ mode }: { mode: SiteMode }) {
  return (
    <div className="relative h-[420px] w-[420px] max-w-[80vw]">
      <div className="absolute inset-0 rounded-full bg-accent/10 blur-2xl" />
      <Canvas
        className="relative z-10"
        camera={{ position: [0, 0, 4.2], fov: 45 }}
        dpr={[1, 1.6]}
      >
        <color attach="background" args={['transparent']} />
        <ambientLight intensity={0.55} />
        <directionalLight position={[3, 3, 4]} intensity={1.25} />
        <pointLight position={[-3, -2, 2]} intensity={0.75} color="#00f5ff" />
        <Orb mode={mode} />
      </Canvas>
      <div className="pointer-events-none absolute inset-0 rounded-full shadow-neon" />
    </div>
  )
}
