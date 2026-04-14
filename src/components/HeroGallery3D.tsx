import {
  ContactShadows,
  Environment,
  Float,
  Image,
  PresentationControls,
  Sparkles,
} from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { assets } from '../assets'

type ShowcaseItem = {
  accent: string
  label: string
  url: string
}

function ShowcaseCard({
  item,
  index,
  total,
}: {
  item: ShowcaseItem
  index: number
  total: number
}) {
  const groupRef = useRef<THREE.Group | null>(null)
  const glowRef = useRef<THREE.Mesh | null>(null)
  const [hovered, setHover] = useState(false)
  const angle = (index / total) * Math.PI * 2
  const base = useMemo(
    () =>
      new THREE.Vector3(
        Math.cos(angle) * 3.5,
        Math.sin(angle * 1.6) * 0.65,
        Math.sin(angle) * 3.2,
      ),
    [angle],
  )
  const target = useMemo(() => new THREE.Vector3(), [])

  useFrame((state, dt) => {
    if (!groupRef.current) return

    const time = state.clock.getElapsedTime()
    const easing = 1 - Math.pow(0.003, dt)

    target.set(
      base.x + state.pointer.x * 0.35,
      base.y + Math.sin(time * 1.2 + index) * 0.12 + (hovered ? 0.35 : 0),
      base.z,
    )

    groupRef.current.position.lerp(target, easing)
    groupRef.current.lookAt(0, state.pointer.y * 0.35, 0)
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      hovered ? 0.1 : 0,
      0.08,
    )

    if (glowRef.current) {
      const material = glowRef.current.material as THREE.MeshPhysicalMaterial
      material.emissiveIntensity = THREE.MathUtils.lerp(
        material.emissiveIntensity,
        hovered ? 0.8 : 0.22,
        0.08,
      )
    }
  })

  return (
    <group ref={groupRef}>
      <mesh
        onPointerOver={(event) => {
          event.stopPropagation()
          setHover(true)
        }}
        onPointerOut={() => setHover(false)}
      >
        <planeGeometry args={[2.18, 3]} />
        <meshBasicMaterial transparent opacity={0} />
        <Image
          url={item.url}
          side={THREE.DoubleSide}
          toneMapped={false}
          scale={[1.98, 2.72, 1]}
          position={[0, 0, 0.02]}
        />
        <mesh ref={glowRef} position={[0, 0, -0.05]}>
          <planeGeometry args={[2.1, 2.85]} />
          <meshPhysicalMaterial
            color="#10161c"
            metalness={0.88}
            roughness={0.2}
            clearcoat={1}
            clearcoatRoughness={0.08}
            emissive={new THREE.Color(item.accent)}
            emissiveIntensity={0.22}
          />
        </mesh>
        <mesh position={[0, 0, -0.08]}>
          <planeGeometry args={[2.22, 3]} />
          <meshStandardMaterial color="#06080d" metalness={0.36} roughness={0.78} />
        </mesh>
      </mesh>
      <pointLight
        position={[0, 0.15, 1.4]}
        intensity={hovered ? 1.8 : 0.55}
        distance={6}
        color={item.accent}
      />
    </group>
  )
}

function StageCore() {
  const coreRef = useRef<THREE.Group | null>(null)
  const ringRef = useRef<THREE.Mesh | null>(null)
  const shellRef = useRef<THREE.Mesh | null>(null)

  useFrame((state, dt) => {
    if (!coreRef.current || !ringRef.current || !shellRef.current) return
    const time = state.clock.getElapsedTime()

    coreRef.current.rotation.y += dt * 0.28
    coreRef.current.rotation.x = THREE.MathUtils.lerp(
      coreRef.current.rotation.x,
      state.pointer.y * 0.22,
      0.05,
    )
    ringRef.current.rotation.z += dt * 0.4
    ringRef.current.rotation.x = Math.sin(time * 0.8) * 0.3
    shellRef.current.rotation.y -= dt * 0.14

    const material = shellRef.current.material as THREE.MeshPhysicalMaterial
    material.emissiveIntensity = 0.45 + (Math.sin(time * 1.4) * 0.5 + 0.5) * 0.35
  })

  return (
    <group ref={coreRef}>
      <mesh ref={shellRef}>
        <icosahedronGeometry args={[1.15, 3]} />
        <meshPhysicalMaterial
          color="#0f161d"
          metalness={0.8}
          roughness={0.18}
          clearcoat={1}
          emissive="#58bfff"
          emissiveIntensity={0.55}
        />
      </mesh>
      <mesh scale={1.1}>
        <icosahedronGeometry args={[1.22, 1]} />
        <meshBasicMaterial color="#f7d7a4" wireframe transparent opacity={0.16} />
      </mesh>
      <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.65, 0.045, 16, 120]} />
        <meshStandardMaterial color="#ff9f57" emissive="#ff9f57" emissiveIntensity={0.4} />
      </mesh>
    </group>
  )
}

function OrbitDeck({ items }: { items: ShowcaseItem[] }) {
  const groupRef = useRef<THREE.Group | null>(null)

  useFrame((state, dt) => {
    if (!groupRef.current) return
    const easing = 1 - Math.pow(0.001, dt)
    groupRef.current.rotation.y += dt * 0.18
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      state.pointer.y * 0.18,
      easing,
    )
  })

  return (
    <group ref={groupRef} position={[0, 0.15, -0.45]}>
      {items.map((item, index) => (
        <ShowcaseCard key={item.label} item={item} index={index} total={items.length} />
      ))}
    </group>
  )
}

export function HeroGallery3D() {
  const galleryItems = useMemo<ShowcaseItem[]>(
    () => [
      { accent: '#59c7ff', label: 'Penguin', url: assets.penguin.penguinFinal },
      { accent: '#ff9f57', label: 'C3', url: assets.c3.c3Rig2 },
      { accent: '#f7d7a4', label: 'Gear', url: assets.gear.gearBottom },
      { accent: '#59c7ff', label: 'Prop', url: assets.gun.gunD },
      { accent: '#ff9f57', label: 'Robot', url: assets.sc.sce },
    ],
    [],
  )

  return (
    <div className="glass-panel relative h-[680px] w-full overflow-hidden rounded-[36px] p-3 md:h-[720px]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(89,199,255,0.18),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(255,159,87,0.16),transparent_30%)]" />
      <div className="absolute left-5 top-5 z-20 text-[10px] uppercase tracking-[0.22em] text-muted">
        motion-driven showcase
      </div>
      <div className="absolute bottom-6 right-6 z-20 flex items-center gap-3 rounded-full border border-line/60 bg-panel/75 px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-muted backdrop-blur">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
        </span>
        drag and orbit
      </div>

      <Canvas className="relative z-10" camera={{ position: [0, 0.35, 8.2], fov: 40 }} dpr={[1, 2]}>
        <color attach="background" args={['transparent']} />
        <ambientLight intensity={0.65} />
        <directionalLight position={[8, 10, 5]} intensity={1.5} color="#59c7ff" />
        <directionalLight position={[-6, -6, -4]} intensity={1.1} color="#ff9f57" />
        <pointLight position={[0, 0, 4]} intensity={0.9} color="#f7d7a4" />
        <Environment preset="city" />
        <Sparkles count={70} scale={[10, 5, 10]} size={2.4} speed={0.25} color="#f7d7a4" />

        <PresentationControls
          global
          rotation={[0.04, 0, 0]}
          polar={[-0.2, 0.28]}
          azimuth={[-Infinity, Infinity]}
          config={{ mass: 2.4, tension: 380, friction: 28 }}
        >
          <Float speed={1.2} rotationIntensity={0.18} floatIntensity={0.55}>
            <StageCore />
            <OrbitDeck items={galleryItems} />
          </Float>
        </PresentationControls>

        <ContactShadows
          position={[0, -3.3, 0]}
          opacity={0.55}
          scale={18}
          blur={2.2}
          far={4.5}
          color="#59c7ff"
        />
      </Canvas>
      <div className="pointer-events-none absolute inset-0 rounded-[36px] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)]" />
    </div>
  )
}
