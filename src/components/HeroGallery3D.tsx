import { Float, Image, Environment } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { useMemo, useRef, useState, useEffect } from 'react'
import * as THREE from 'three'
import { assets } from '../assets'
import type { SiteMode } from './ModeSwitch'

function GalleryPlane({ url, position, rotation, scale, index, mode }: any) {
  const meshRef: any = useRef(null)
  const imageRef: any = useRef(null)
  const [hovered, setHover] = useState(false)

  const lerp = (a: number, b: number, t: number) => a + (b - a) * t

  useFrame((state: any, dt: number) => {
    if (meshRef.current) {
      // Subtle follow cursor
      const targetX = (state.pointer.x * 2)
      const targetY = (state.pointer.y * 2)
      meshRef.current.position.y += (targetY - meshRef.current.position.y) * 0.05
      meshRef.current.position.x += (targetX - meshRef.current.position.x) * 0.05

      if (imageRef.current && imageRef.current.material) {
        imageRef.current.material.zoom = lerp(
          imageRef.current.material.zoom,
          hovered ? 1 : 1.15,
          0.1
        )
        imageRef.current.material.grayscale = lerp(
          imageRef.current.material.grayscale,
          hovered ? 0 : 0.6,
          0.1
        )
      }
    }
  })

  // Theme glow color
  const glowColor = useMemo(() => {
    return mode === 'creative' ? '#ff39de' : '#00f5ff'
  }, [mode])

  return (
    <Float
      speed={1.5}
      rotationIntensity={0.8}
      floatIntensity={hovered ? 2 : 1}
      floatingRange={[-0.1, 0.1]}
    >
      <group position={position} rotation={rotation} scale={scale}>
        <mesh
          ref={meshRef}
          onPointerOver={() => setHover(true)}
          onPointerOut={() => setHover(false)}
        >
          <planeGeometry args={[1, 1.3]} />
          <meshBasicMaterial transparent opacity={0} />
          <Image
            ref={imageRef}
            url={url}
            transparent
            zoom={1.15}
            grayscale={0.6}
            position={[0, 0, 0.01]}
          />
          {hovered && (
             <pointLight position={[0,0,1]} intensity={3} color={glowColor} distance={4} />
          )}
          <mesh position={[0, 0, -0.01]}>
             <planeGeometry args={[1.05, 1.35]} />
             <meshBasicMaterial color={hovered ? glowColor : '#1a1a2e'} opacity={hovered ? 0.8 : 0.3} transparent />
          </mesh>
        </mesh>
      </group>
    </Float>
  )
}

export function HeroGallery3D({ mode }: { mode: SiteMode }) {
  // Use user's assets
  const galleryItems = useMemo(() => [
    { url: assets.penguin.penguinFinal, pos: [-2.5, 0.5, 0], rot: [0, 0.3, -0.05], scale: 1.8 },
    { url: assets.c3.c3Rig2, pos: [2.5, -0.2, 0.5], rot: [0, -0.3, 0.05], scale: 1.6 },
    { url: assets.gear.gearBottom, pos: [0, 1.5, -1], rot: [0.2, 0, 0], scale: 1.4 },
    { url: assets.gun.gunD, pos: [-1.2, -1.5, 1], rot: [-0.1, 0.4, 0.1], scale: 1.5 },
    { url: assets.sc.sce, pos: [1.8, 1.8, -0.5], rot: [0.1, -0.2, -0.1], scale: 1.5 },
  ], [])

  return (
    <div className="relative h-[600px] w-full max-w-[90vw]">
      <div className="absolute inset-0 rounded-full bg-accent/10 blur-[100px]" />
      <Canvas
        className="relative z-10"
        camera={{ position: [0, 0, 5], fov: 50 }}
        dpr={[1, 2]}
      >
        <color attach="background" args={['transparent']} />
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <Environment preset="city" />
        
        {galleryItems.map((item: any, idx: number) => (
          <GalleryPlane 
            key={idx}
            index={idx}
            url={item.url} 
            position={item.pos} 
            rotation={item.rot} 
            scale={item.scale} 
            mode={mode}
          />
        ))}

        <Float speed={1} rotationIntensity={0.5} floatIntensity={0.5}>
          <mesh position={[0,0,-2]}>
            <torusGeometry args={[3, 0.02, 16, 100]} />
            <meshBasicMaterial color={mode === 'creative' ? '#ff39de' : '#00f5ff'} transparent opacity={0.2} />
          </mesh>
        </Float>
      </Canvas>
      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)] rounded-full" />
    </div>
  )
}
