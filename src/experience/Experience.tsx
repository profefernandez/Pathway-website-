import { useEffect, useRef } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { CameraControls, CameraControlsImpl, ContactShadows, Html, Line, RoundedBox } from '@react-three/drei'
import { MathUtils, PCFShadowMap } from 'three'
import { stops, type StopId } from '../content/journey-stops'

function Camera({ current, reducedMotion }: { current: StopId; reducedMotion: boolean }) {
  const controls = useRef<CameraControls>(null)
  useEffect(() => {
    const destination = stops.find((stop) => stop.id === current)!
    const [x, , z] = destination.position
    const overview = current === 'welcome'
    void controls.current?.setLookAt(overview ? 19 : x + 12, overview ? 20 : 13, overview ? 24 : z + 15, overview ? 0 : x * 0.6, 0, overview ? 0 : z * 0.6, !reducedMotion)
  }, [current, reducedMotion])
  const { ACTION } = CameraControlsImpl
  return <CameraControls ref={controls} makeDefault minDistance={15} maxDistance={40} minPolarAngle={MathUtils.degToRad(30)} maxPolarAngle={MathUtils.degToRad(70)} smoothTime={reducedMotion ? 0 : 0.8} mouseButtons={{ left: ACTION.ROTATE, middle: ACTION.NONE, right: ACTION.NONE, wheel: ACTION.NONE }} touches={{ one: ACTION.TOUCH_ROTATE, two: ACTION.NONE, three: ACTION.NONE }} />
}

function ContextMonitor({ onUnavailable }: { onUnavailable: () => void }) {
  const canvas = useThree((state) => state.gl.domElement)
  useEffect(() => {
    function lost(event: Event) { event.preventDefault(); onUnavailable() }
    canvas.addEventListener('webglcontextlost', lost)
    return () => canvas.removeEventListener('webglcontextlost', lost)
  }, [canvas, onUnavailable])
  return null
}

function Block({ position, size, color, radius = 0.12 }: { position: [number, number, number]; size: [number, number, number]; color: string; radius?: number }) {
  return <RoundedBox args={size} radius={Math.min(radius, ...size.map((value) => value / 2 - 0.001))} smoothness={3} position={position} castShadow receiveShadow><meshStandardMaterial color={color} roughness={0.78} /></RoundedBox>
}

function Tree({ x, z, scale = 1 }: { x: number; z: number; scale?: number }) {
  return <group position={[x, 0, z]} scale={scale}>
    <mesh position={[0, 0.7, 0]} castShadow><cylinderGeometry args={[0.07, 0.12, 1.4, 6]} /><meshStandardMaterial color="#8f7761" /></mesh>
    <mesh position={[0, 1.65, 0]} castShadow><icosahedronGeometry args={[0.77, 1]} /><meshStandardMaterial color="#7a9270" roughness={1} /></mesh>
    <mesh position={[0.25, 2.1, 0]} castShadow><icosahedronGeometry args={[0.55, 1]} /><meshStandardMaterial color="#94a27b" roughness={1} /></mesh>
  </group>
}

function Pavilion({ index, active, onNavigate }: { index: number; active: boolean; onNavigate: (id: StopId) => void }) {
  const stop = stops[index]
  const [x, , z] = stop.position
  return <group position={[x, 0.12, z]}>
    <Block position={[0, 0, 0]} size={[3.5, 0.22, 2.9]} color={active ? '#d9b78c' : '#e5dfcd'} />
    {index === 0 ? <group>
      <Block position={[0, 0.35, 0]} size={[2.8, 0.6, 1.8]} color="#bd7455" />
      <Block position={[0, 0.72, 0]} size={[3, 0.2, 2]} color="#f4ead8" />
      <mesh position={[0, 1.7, 0]} castShadow><torusGeometry args={[0.72, 0.09, 12, 48]} /><meshStandardMaterial color="#b76a3d" metalness={0.4} roughness={0.4} /></mesh>
      <mesh position={[0, 1.7, 0]}><sphereGeometry args={[0.25, 20, 20]} /><meshStandardMaterial color="#f7cf71" emissive="#d79c33" emissiveIntensity={0.25} /></mesh>
    </group> : <>
      <Block position={[0, 0.3, 0]} size={[3, 0.5, 2.4]} color="#eee7d7" />
      <Block position={[0, 1.1, -0.95]} size={[3, 1.8, 0.2]} color={index === 1 ? '#67677b' : '#e4d7bf'} />
      {[-1.35, 1.35].map((px) => <Block key={px} position={[px, 1.25, 0.9]} size={[0.12, 2, 0.12]} color="#aa8d6a" radius={0.03} />)}
      <Block position={[0, 2.3, 0]} size={[3.4, 0.18, 2.8]} color={index === 2 ? '#829d8b' : index === 4 ? '#b495ac' : '#d8c6a5'} />
      {index === 1 && <><Block position={[0, 1.35, -0.8]} size={[2.4, 1.25, 0.08]} color="#e2dfd4" radius={0.03} /><mesh position={[0, 1.35, -0.72]} rotation={[0, 0, -Math.PI / 2]}><circleGeometry args={[0.3, 3]} /><meshBasicMaterial color="#a46d52" /></mesh>{[-0.7, 0.1, 0.9].map((px) => <Block key={px} position={[px, 0.72, 0.4]} size={[0.5, 0.6, 0.6]} color="#8d7f89" />)}</>}
      {index === 2 && <><Block position={[0, 0.8, 0]} size={[2.3, 0.2, 1]} color="#678d82" />{[-0.7, 0, 0.7].map((px) => <mesh key={px} position={[px, 1.25, 0]} castShadow><icosahedronGeometry args={[0.3, 1]} /><meshStandardMaterial color="#a2c2b5" metalness={0.3} roughness={0.3} /></mesh>)}</>}
      {index === 3 && [-0.8, 0, 0.8].map((px, i) => <Block key={px} position={[px, 1 + i * 0.2, 0]} size={[0.5, 1 + i * 0.4, 0.5]} color={['#be8555', '#d2ad71', '#ead0a1'][i]} />)}
      {index === 4 && [-0.75, 0.75].map((px) => <group key={px}><Block position={[px, 1.05, 0]} size={[0.85, 1.6, 0.8]} color="#66667e" /><Block position={[px, 1.35, 0.42]} size={[0.6, 0.55, 0.04]} color="#b3d2c0" radius={0.02} /></group>)}
      {index === 5 && [-0.85, 0, 0.85].map((px, i) => <group key={px}><Block position={[px, 0.8, 0]} size={[0.6, 0.9, 0.7]} color="#c6d0cc" /><mesh position={[px, 1.5, 0]} castShadow><sphereGeometry args={[0.25 + i * 0.03, 16, 16]} /><meshStandardMaterial color="#bb8e62" roughness={0.5} /></mesh></group>)}
      {index === 6 && <><Block position={[-0.8, 0.7, 0.2]} size={[0.8, 0.8, 0.8]} color="#a4ac8e" /><Block position={[0.8, 0.7, 0.2]} size={[0.8, 0.8, 0.8]} color="#a4ac8e" /><Block position={[0, 0.6, 0.3]} size={[0.6, 0.15, 0.7]} color="#a88963" /></>}
    </>}
    <Html position={[0, 2.9, 0]} center distanceFactor={26} zIndexRange={[2, 0]}>
      <button className={`scene-label ${active ? 'selected' : ''}`} tabIndex={-1} aria-hidden="true" onClick={() => onNavigate(stop.id)}><span>{String(index + 1).padStart(2, '0')}</span>{stop.short}</button>
    </Html>
  </group>
}

export default function Experience({ current, reducedMotion, onUnavailable, onNavigate }: { current: StopId; reducedMotion: boolean; onUnavailable: () => void; onNavigate: (id: StopId) => void }) {
  return <Canvas shadows={{ type: PCFShadowMap }} dpr={[1, 1.5]} camera={{ position: [19, 20, 24], fov: 36 }} frameloop="demand" gl={{ antialias: true, alpha: true }} fallback={<p role="status">3D is unavailable. Use the journey menu or simplified view.</p>}>
    <ContextMonitor onUnavailable={onUnavailable} />
    <Camera current={current} reducedMotion={reducedMotion} />
    <ambientLight intensity={1.5} />
    <hemisphereLight args={['#fff5df', '#b5c3a0', 1.4]} />
    <directionalLight position={[5, 14, 8]} intensity={3} castShadow shadow-mapSize={[1024, 1024]} shadow-camera-left={-15} shadow-camera-right={15} shadow-camera-top={15} shadow-camera-bottom={-15} shadow-bias={-0.001} />
    <group rotation={[0, -0.2, 0]}>
      <Block position={[0, -0.5, 0]} size={[19, 0.8, 16]} radius={1.6} color="#c7cdb5" />
      <Block position={[0, -0.07, 0]} size={[18.8, 0.12, 15.8]} radius={1.5} color="#dce0cc" />
      <Line points={[[0, 0.03, 6], [-3, 0.03, 4], [-5, 0.03, 1], [-4, 0.03, -4], [1, 0.03, -5], [6, 0.03, -2], [6, 0.03, 3], [3, 0.03, 4], [1, 0.03, 1], [0, 0.03, 6]]} color="#eae1c9" lineWidth={22} />
      {stops.map((stop, index) => <Pavilion key={stop.id} index={index} active={current === stop.id} onNavigate={onNavigate} />)}
      {([[-7, -5], [-7, -2], [-7, 4], [-5.8, 5.5], [-2, 6], [3, 6], [8, 5], [8, 0], [7, -5.5], [4, -6.5], [-1, -6.5], [-2, -1]] as const).map(([x, z], i) => <Tree key={i} x={x} z={z} scale={0.8 + (i % 3) * 0.15} />)}
      {[-2, 2].map((x) => <group key={x}><Block position={[x, 0.18, 2]} size={[0.9, 0.3, 0.7]} color="#aab692" /><mesh position={[x, 0.5, 2]}><sphereGeometry args={[0.4, 10, 10]} /><meshStandardMaterial color="#9aa87e" /></mesh></group>)}
    </group>
    <ContactShadows position={[0, -1, 0]} opacity={0.25} scale={35} blur={3} far={12} resolution={256} frames={1} />
  </Canvas>
}
