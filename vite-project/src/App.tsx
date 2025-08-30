import { Canvas } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"
//import * as THREE from 'three'
import './App.css'
import './styles.css'

function Box() {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]}/>
      <meshStandardMaterial color="orange" />
    </mesh>
  )
}

export default function App() {
  return (
    <Canvas>
      <ambientLight />
      <pointLight position={[10, 10, 10]} />
      <Box />
      <OrbitControls />
    </Canvas>
  )
}

