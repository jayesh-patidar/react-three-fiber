import { useGLTF } from "@react-three/drei";
import { RigidBody } from "@react-three/rapier";
import { useEffect } from "react";
import { Mesh } from "three";

export const Map = () => {
  const map = useGLTF("src/assets/models/map.glb");

  useEffect(() => {
    map.scene.traverse((child) => {
      if (child instanceof Mesh && child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  });

  return (
    <RigidBody colliders="trimesh" type="fixed">
      <primitive object={map.scene}></primitive>;
    </RigidBody>
  );
};

useGLTF.preload("src/assets/models/map.glb");
