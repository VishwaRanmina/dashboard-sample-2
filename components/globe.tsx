"use client"

import { Suspense, useMemo, useRef } from "react"
import { Canvas, useFrame, useLoader } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"
import * as THREE from "three"
import { destinations, type Destination } from "@/lib/travel-data"

const GOLD = "#f3e5ab"
const GOLD_DEEP = "#d4af37"
const RADIUS = 1.4

/** Convert lat/lng (degrees) to a point on a sphere of given radius. */
function latLngToVec3(lat: number, lng: number, radius: number) {
  const phi = (90 - lat) * (Math.PI / 180)
  const theta = (lng + 180) * (Math.PI / 180)
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  )
}

function EarthSphere() {
  const texture = useLoader(THREE.TextureLoader, "/assets/3d/texture_earth.png")
  return (
    <mesh>
      <sphereGeometry args={[RADIUS, 64, 64]} />
      <meshStandardMaterial
        map={texture}
        roughness={0.85}
        metalness={0.1}
        emissive={new THREE.Color("#0A1128")}
        emissiveIntensity={0.35}
      />
    </mesh>
  )
}

function Atmosphere() {
  return (
    <mesh scale={1.18}>
      <sphereGeometry args={[RADIUS, 48, 48]} />
      <meshBasicMaterial
        color={GOLD}
        transparent
        opacity={0.06}
        side={THREE.BackSide}
      />
    </mesh>
  )
}

function Marker({ destination }: { destination: Destination }) {
  const ringRef = useRef<THREE.Mesh>(null)
  const pos = useMemo(
    () => latLngToVec3(destination.lat, destination.lng, RADIUS + 0.01),
    [destination],
  )
  // Orient the ring flat against the sphere surface
  const quaternion = useMemo(() => {
    const q = new THREE.Quaternion()
    q.setFromUnitVectors(new THREE.Vector3(0, 0, 1), pos.clone().normalize())
    return q
  }, [pos])

  useFrame((state) => {
    const ring = ringRef.current
    if (!ring) return
    const t = (state.clock.elapsedTime * 0.9 + destination.rank * 0.5) % 1.6
    const scale = 1 + t * 2.2
    ring.scale.setScalar(scale)
    const mat = ring.material as THREE.MeshBasicMaterial
    mat.opacity = Math.max(0, 0.7 - t / 1.6)
  })

  return (
    <group position={pos} quaternion={quaternion}>
      {/* solid dot */}
      <mesh>
        <circleGeometry args={[0.025, 24]} />
        <meshBasicMaterial color={GOLD} />
      </mesh>
      {/* pulsing ring */}
      <mesh ref={ringRef}>
        <ringGeometry args={[0.026, 0.04, 32]} />
        <meshBasicMaterial color={GOLD} transparent side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}

function Arc({ from, to }: { from: THREE.Vector3; to: THREE.Vector3 }) {
  const points = useMemo(() => {
    // Lift the midpoint off the surface to create an arc
    const mid = from.clone().add(to).multiplyScalar(0.5)
    const dist = from.distanceTo(to)
    mid.normalize().multiplyScalar(RADIUS + dist * 0.55)
    const curve = new THREE.QuadraticBezierCurve3(from, mid, to)
    return curve.getPoints(50)
  }, [from, to])

  const geometry = useMemo(
    () => new THREE.BufferGeometry().setFromPoints(points),
    [points],
  )

  return (
    <primitive
      object={
        new THREE.Line(
          geometry,
          new THREE.LineBasicMaterial({
            color: GOLD_DEEP,
            transparent: true,
            opacity: 0.5,
          }),
        )
      }
    />
  )
}

function GlobeContent() {
  const groupRef = useRef<THREE.Group>(null)
  const hub = destinations[0]
  const hubPos = useMemo(
    () => latLngToVec3(hub.lat, hub.lng, RADIUS + 0.01),
    [hub],
  )

  useFrame((state) => {
    const group = groupRef.current
    if (!group) return
    // slow auto-rotation
    group.rotation.y += 0.0016
    // gentle tilt toward the cursor
    const targetX = -state.pointer.y * 0.3
    const targetZ = state.pointer.x * 0.15
    group.rotation.x += (targetX - group.rotation.x) * 0.05
    group.rotation.z += (targetZ - group.rotation.z) * 0.05
  })

  return (
    <group ref={groupRef} rotation={[0.25, 0, 0]}>
      <EarthSphere />
      <Atmosphere />
      {destinations.map((d) => (
        <Marker key={d.country} destination={d} />
      ))}
      {destinations.slice(1).map((d) => (
        <Arc
          key={`arc-${d.country}`}
          from={hubPos}
          to={latLngToVec3(d.lat, d.lng, RADIUS + 0.01)}
        />
      ))}
    </group>
  )
}

export function Globe() {
  return (
    <div className="h-full min-h-[320px] w-full">
      <Canvas camera={{ position: [0, 0, 4], fov: 42 }} dpr={[1, 2]}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 3, 5]} intensity={1.4} color={GOLD} />
        <directionalLight position={[-5, -2, -3]} intensity={0.4} color="#4a6cf7" />
        <Suspense fallback={null}>
          <GlobeContent />
        </Suspense>
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          rotateSpeed={0.4}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={(2 * Math.PI) / 3}
        />
      </Canvas>
    </div>
  )
}
