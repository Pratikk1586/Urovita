import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls, useGLTF } from "@react-three/drei";

function KidneyModel() {
    const { scene } = useGLTF("/models/kidney.glb");

    return (
        <primitive
            object={scene}
            scale={2}
        />
    );
}

export default function KidneyScene() {
    return (
        <Canvas camera={{ position: [0, 0, 4], fov: 40 }}>
            <ambientLight intensity={0.6} />

            <directionalLight
                position={[3, 5, 5]}
                intensity={2}
            />

            <Environment preset="studio" />

            <KidneyModel />

            <OrbitControls enableZoom={false} />
        </Canvas>
    );
}