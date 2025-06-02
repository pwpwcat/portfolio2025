import { useGLTF } from '@react-three/drei'

export default function CatModel(props: any) {
    const { scene } = useGLTF('/models/cat.glb')
    return <primitive object={scene} {...props} />
}
