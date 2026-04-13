import { Float, Image, Environment, ContactShadows, PresentationControls } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { assets } from '../assets'
import type { SiteMode } from './ModeSwitch'

function GalleryCard({ url, position, rotation, index }: any) {
  const meshRef: any = useRef(null)
  const imageRef: any = useRef(null)
  const [hovered, setHover] = useState(false)

  // Local lerp helper to avoid THREE.MathUtils issues in some ts configs
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t

  useFrame((state, dt) => {
    if (meshRef.current) {
      // Smooth subtle hover float based on pointer and hover state
      const targetZ = hovered ? 0.8 : 0
      const targetY = hovered ? 0.3 : 0
      meshRef.current.position.z = lerp(meshRef.current.position.z, targetZ, 0.1)
      meshRef.current.position.y = lerp(meshRef.current.position.y, targetY, 0.1)
      
      const targetRotX = (state.pointer.y * 0.1)
      const targetRotY = (state.pointer.x * 0.1)
      meshRef.current.rotation.x = lerp(meshRef.current.rotation.x, targetRotX, 0.1)
      meshRef.current.rotation.y = lerp(meshRef.current.rotation.y, targetRotY, 0.1)
    }
    if (imageRef.current && imageRef.current.material) {
      imageRef.current.material.zoom = lerp(imageRef.current.material.zoom, hovered ? 1 : 1.1, 0.1)
      imageRef.current.material.grayscale = lerp(imageRef.current.material.grayscale, hovered ? 0 : 0.4, 0.1)
    }
  })

  return (
    <group position={position} rotation={rotation}>
      <mesh
        ref={meshRef}
        onPointerOver={(e) => { e.stopPropagation(); setHover(true) }}
        onPointerOut={() => setHover(false)}
      >
        <planeGeometry args={[2.2, 3]} />
        <meshBasicMaterial transparent opacity={0} />
        <Image
          ref={imageRef}
          url={url}
          transparent
          zoom={1.1}
          grayscale={0.4}
          side={THREE.DoubleSide}
          toneMapped={false}
          position={[0, 0, 0.02]}
        />
        {/* Intense Core Glow */}
        {hovered && (
          <pointLight position={[0, 0, 1.5]} intensity={3} distance={6} color="#00f5ff" />
        )}
        {/* Chrome Backing plate for premium look */}
        <mesh position={[0, 0, -0.05]}>
           <planeGeometry args={[2.3, 3.1]} />
           <meshPhysicalMaterial 
             color="#0a0a14" 
             metalness={1.0} 
             roughness={0.15} 
             clearcoat={1} 
             clearcoatRoughness={0.1}
           />
        </mesh>
      </mesh>
    </group>
  )
}

function CarouselGenerator({ items }: { items: any[] }) {
  const groupRef: any = useRef(null)
  
  useFrame((state) => {
    if (!groupRef.current) return
    // Auto rotate very slowly, push further with pointer X
    const t = state.clock.getElapsedTime()
    groupRef.current.rotation.y = (t * 0.05) + (state.pointer.x * 0.3)
    groupRef.current.rotation.x = lerp(groupRef.current.rotation.x, state.pointer.y * 0.1, 0.1)
  })

  const radius = 3.8

  // Local lerp implementation just for scope
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t

  return (
    <group ref={groupRef} position={[0, 0, -1]}>
      {items.map((item, i) => {
        const angle = (i / items.length) * Math.PI * 2
        const x = Math.sin(angle) * radius
        const z = Math.cos(angle) * radius
        return (
          <GalleryCard 
            key={i} 
            index={i} 
            url={item.url} 
            position={[x, 0, z]} 
            rotation={[0, angle, 0]} 
          />
        )
      })}
    </group>
  )
}

export function HeroGallery3D({ mode }: { mode: SiteMode }) {
  // Use user's assets directly in standard carousel
  const galleryItems = useMemo(() => [
    { url: assets.penguin.penguinFinal },
    { url: assets.c3.c3Rig2 },
    { url: assets.gear.gearBottom },
    { url: assets.gun.gunD },
    { url: assets.sc.sce },
  ], [])

  return (
    <div className="relative h-[700px] w-full max-w-[100vw] overflow-hidden rounded-[30px] border border-line/20 bg-panel/10 shadow-[0_0_80px_hsl(var(--accent)/0.03)] -mx-4 md:mx-0">
      <div className="absolute inset-0 bg-gradient-radial from-accent/10 to-transparent blur-[80px]" />
      
      {/* Floating UI Helper Overlay */}
      <div className="absolute bottom-8 right-8 z-20 text-[10px] text-muted font-mono uppercase tracking-widest bg-panel/70 px-4 py-2 border border-line/40 backdrop-blur rounded-full flex items-center gap-3">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
        </span>
        Drag & Explore
      </div>

      <Canvas
        className="relative z-10"
        camera={{ position: [0, 0, 7.5], fov: 45 }}
        dpr={[1, 2]}
      >
        <color attach="background" args={['transparent']} />
        <ambientLight intensity={0.4} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} color="#00f5ff" />
        <directionalLight position={[-10, -10, -5]} intensity={1} color="#ff39de" />
        <Environment preset="city" />
        
        {/* Presentation Controls allow dragging without breaking auto-spin */}
        <PresentationControls 
          global 
          rotation={[0, 0, 0]} 
          polar={[-0.1, 0.1]} 
          azimuth={[-Infinity, Infinity]} 
          config={{ mass: 2, tension: 400, friction: 30 }}
        >
          <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.8}>
            <CarouselGenerator items={galleryItems} />
          </Float>
        </PresentationControls>
        
        {/* Premium floor reflections */}
        <ContactShadows position={[0, -3.8, 0]} opacity={0.7} scale={20} blur={2} far={4} color="#00f5ff" />
      </Canvas>
      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)] rounded-[30px]" />
    </div>
  )
}
