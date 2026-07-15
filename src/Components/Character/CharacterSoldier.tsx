import { useAnimations, useGLTF } from "@react-three/drei";
import { useGraph } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { Color, LoopOnce, Mesh, MeshStandardMaterial, type Group } from "three";
import { SkeletonUtils } from "three-stdlib";
import type {
  ICharacterSoldierProps,
  GLTFResult,
} from "./CharacterSoldier.types";
import {
  ANIMATIONS,
  MAIN_CHARACTER_MATERIAL_NAME,
  WEAPONS,
} from "../../constants";

export const CharacterSolder = ({
  animation = ANIMATIONS.IDLE,
  color = "black",
  weapon = WEAPONS.AK,
  ...props
}: ICharacterSoldierProps) => {
  const group = useRef<Group>(null);
  const { scene, animations } = useGLTF(
    "src/assets/models/Character_Soldier.gltf",
  ) as unknown as GLTFResult;
  // Skinned meshes cannot be re-used in threejs without cloning them
  const clone = useMemo(() => SkeletonUtils.clone(scene), [scene]);
  // useGraph creates two flat object collections for nodes and materials
  const { nodes, materials } = useGraph(clone) as unknown as GLTFResult;
  const { actions } = useAnimations(animations, group);
  const playerColorMaterial = useMemo(
    () => new MeshStandardMaterial({ color: new Color(color) }),
    [color],
  );

  if (actions.Death) {
    actions.Death.loop = LoopOnce;
    actions.Death.clampWhenFinished = true;
  }

  useEffect(() => {
    actions[animation].reset().fadeIn(0.2).play();

    return () => {
      actions[animation]?.fadeOut(0.2);
    };
  }, [animation]);

  useEffect(() => {
    // HIDING NON_SELECTED WEAPONS
    Object.values(WEAPONS).forEach((wp) => {
      const isCurrentWeapon = weapon === wp;
      nodes[wp].visible = isCurrentWeapon;
    });

    // ASSIGNING CHARACTER COLOR
    nodes.Body.traverse((child) => {
      if (
        child instanceof Mesh &&
        child.isMesh &&
        child.material.name === MAIN_CHARACTER_MATERIAL_NAME
      ) {
        child.material = playerColorMaterial;
      }

      if (child instanceof Mesh && child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });

    nodes.Head.traverse((child) => {
      if (
        child instanceof Mesh &&
        child.isMesh &&
        child.material.name === MAIN_CHARACTER_MATERIAL_NAME
      ) {
        child.material = playerColorMaterial;
      }
    });

    clone.traverse((child) => {
      if (
        child instanceof Mesh &&
        child.isMesh &&
        child.material.name === "Character_Main"
      ) {
        child.material = playerColorMaterial;
      }

      if (child instanceof Mesh && child.isMesh) {
        child.castShadow = true;
      }
    });
  }, [nodes, clone]);

  return (
    <group ref={group} {...props} dispose={null}>
      <group name="Scene">
        <group name="CharacterArmature">
          <primitive object={nodes.Root} />
          <group name="Body_1">
            <skinnedMesh
              name="Cube004"
              geometry={nodes.Cube004.geometry}
              material={materials.Skin}
              skeleton={nodes.Cube004.skeleton}
            />
            <skinnedMesh
              name="Cube004_1"
              geometry={nodes.Cube004_1.geometry}
              material={materials.DarkGrey}
              skeleton={nodes.Cube004_1.skeleton}
            />
            <skinnedMesh
              name="Cube004_2"
              geometry={nodes.Cube004_2.geometry}
              material={materials.Pants}
              skeleton={nodes.Cube004_2.skeleton}
            />
            <skinnedMesh
              name="Cube004_3"
              geometry={nodes.Cube004_3.geometry}
              material={playerColorMaterial}
              skeleton={nodes.Cube004_3.skeleton}
            />
            <skinnedMesh
              name="Cube004_4"
              geometry={nodes.Cube004_4.geometry}
              material={materials.Black}
              skeleton={nodes.Cube004_4.skeleton}
            />
          </group>
        </group>
      </group>
    </group>
  );
};

useGLTF.preload("src/assets/models/Character_Soldier.gltf");
