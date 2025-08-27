import './App.css'
import {Canvas} from '@react-three/fiber'


function App() {

  return (
    // always in args width comes first then height then depth
    // more the number of LineSegments(lines) more smoother the surface will be 
    // but only with args not with position
      <div id='canvas-container'>
        <Canvas camera={{position:[2,5,5]}}>
           <mesh position={[0,0,1]} rotateX={7}>
            <boxGeometry args={[2,5,1]}/>
            {/* <sphereGeometry args={[2,20,20]}/>
            <tetrahedronGeometry args={[2,2,1]}/>
             <meshStandardMaterial color='blue'/>
             <torusKnotGeometry args={[1.7,.3,256,256]}/> */}
             {/* <dodecahedronGeometry args={[2,4,6]}/> */}
            <meshPhongMaterial color='lightblue'/>
            
          </mesh>
            <directionalLight position={[3,5,1]}/>
        </Canvas>
      </div>
    
  )
}

export default App;
