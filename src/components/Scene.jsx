
import React, { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Html, useGLTF, ScrollControls, useScroll, Float } from '@react-three/drei'
import { useLocation } from 'react-router-dom'
import * as THREE from 'three'

function Avatar({ route }){
  // Try to load /assets/avatar.glb; if not present, fallback to CyberOrb
  try {
    // Will throw in dev if file missing, caught by boundary (we also guard below)
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const { scene } = useGLTF('/assets/avatar.glb')
    const ref = useRef()
    useFrame((state, delta)=>{
      if(!ref.current) return
      ref.current.rotation.y += 0.3 * delta
      const t = route === '/projects' ? 1.3 : route === '/about' ? 1.05 : 1.0
      ref.current.scale.lerp(new THREE.Vector3(t,t,t), 0.08)
    })
    return <primitive ref={ref} object={scene} position={[0,-0.8,0]} />
  } catch(e){
    return <CyberOrb route={route} />
  }
}

function CyberOrb({ route }){
  const ref = useRef()
  useFrame((_, delta)=>{
    if(!ref.current) return
    ref.current.rotation.y += 0.2 * delta
    ref.current.rotation.x += 0.05 * delta
    const target = route === '/projects' ? 1.5 : route === '/about' ? 1.1 : 1.0
    ref.current.scale.lerp(new THREE.Vector3(target, target, target), 0.05)
  })
  return (
    <mesh ref={ref} position={[0, 0.2, 0]}>
      <torusKnotGeometry args={[0.6, 0.2, 128, 32]} />
      <meshStandardMaterial metalness={0.9} roughness={0.1} emissive={'#00ffff'} emissiveIntensity={0.15} />
    </mesh>
  )
}

function StoryEnvironment(){
  const g = useMemo(()=> new THREE.Color('#000011'), [])
  return (
    <group>
      <color attach="background" args={['#00000f']} />
      <fog attach="fog" args={[g, 6, 18]} />
      <ambientLight intensity={0.6} />
      <directionalLight intensity={0.9} position={[4,6,4]} />
      <gridHelper args={[10, 10, '#0c0c18', '#0c0c18']} position={[0,-1.5,0]} />
    </group>
  )
}

function ScrollStory({ route }){
  const ref = useRef()
  const scroll = useScroll()
  useFrame(()=>{
    const y = scroll.offset // 0..1
    if(!ref.current) return
    // subtle camera rail effect
    ref.current.position.z = 4 - y * 1.2
    ref.current.position.y = 1.2 + Math.sin(y*Math.PI)*0.2
    ref.current.lookAt(0,0,0)
  })
  return <perspectiveCamera ref={ref} fov={40} position={[0,1.2,4]} makeDefault />
}

export default function Scene(){
  const location = useLocation()
  return (
    <Canvas>
      <ScrollControls pages={2} damping={0.25}>
        <StoryEnvironment />
        <Float floatIntensity={1.2} rotationIntensity={0.4}>
          <Avatar route={location.pathname} />
        </Float>
        <ScrollStory route={location.pathname} />
        <Html position={[0,-1.2,0]} center>
          <div className="notice">Tip: scroll to animate the scene.</div>
        </Html>
      </ScrollControls>
      <OrbitControls enableRotate={false} enableZoom={false} enablePan={false} />
    </Canvas>
  )
}
