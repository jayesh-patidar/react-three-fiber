import type { JSX } from "react";
import type {
  AnimationClip,
  Bone,
  Mesh,
  MeshStandardMaterial,
  SkinnedMesh,
} from "three";
import type { GLTF } from "three-stdlib";
import type { Animation, Weapon } from "../../constants";

type ActionName =
  | "Death"
  | "Duck"
  | "HitReact"
  | "Idle"
  | "Idle_Shoot"
  | "Jump"
  | "Jump_Idle"
  | "Jump_Land"
  | "No"
  | "Punch"
  | "Run"
  | "Run_Gun"
  | "Run_Shoot"
  | "Walk"
  | "Walk_Shoot"
  | "Wave"
  | "Yes";

interface GLTFAction extends AnimationClip {
  name: ActionName;
}

export type GLTFResult = GLTF & {
  nodes: {
    Body: Mesh;
    Cube003: Mesh;
    Cube003_1: Mesh;
    Cube003_2: Mesh;
    ShoulderPadL: Mesh;
    Cube276: Mesh;
    Cube276_1: Mesh;
    Cube276_2: Mesh;
    Cube276_3: Mesh;
    Cylinder019: Mesh;
    Cylinder019_1: Mesh;
    Cylinder019_2: Mesh;
    Cylinder019_3: Mesh;
    Cube300: Mesh;
    Cube300_1: Mesh;
    Cube300_2: Mesh;
    Cube300_3: Mesh;
    Cylinder027: Mesh;
    Cylinder027_1: Mesh;
    Cylinder027_2: Mesh;
    Cube022: Mesh;
    Cube022_1: Mesh;
    Cube022_2: Mesh;
    Cube016: Mesh;
    Cube016_1: Mesh;
    Cube016_2: Mesh;
    Cube016_3: Mesh;
    Cube290: Mesh;
    Cube290_1: Mesh;
    Cube290_2: Mesh;
    Cube290_3: Mesh;
    Cube298: Mesh;
    Cube298_1: Mesh;
    Cube298_2: Mesh;
    Cube298_3: Mesh;
    Cube000: Mesh;
    Cube000_1: Mesh;
    Cube000_2: Mesh;
    Cube283: Mesh;
    Cube283_1: Mesh;
    Cube283_2: Mesh;
    Cube283_3: Mesh;
    Cylinder025: Mesh;
    Cylinder025_1: Mesh;
    Cylinder025_2: Mesh;
    Cube052: Mesh;
    Cube052_1: Mesh;
    Cube052_2: Mesh;
    Cube052_3: Mesh;
    Cube312: Mesh;
    Cube312_1: Mesh;
    Cube312_2: Mesh;
    Cube282: Mesh;
    Cube282_1: Mesh;
    Cube282_2: Mesh;
    ShoulderPadR: Mesh;
    Cube004: SkinnedMesh;
    Cube004_1: SkinnedMesh;
    Cube004_2: SkinnedMesh;
    Cube004_3: SkinnedMesh;
    Cube004_4: SkinnedMesh;
    Head: Mesh;
    Root: Bone;
  };
  materials: {
    Grey: MeshStandardMaterial;
    Character_Main: MeshStandardMaterial;
    Black: MeshStandardMaterial;
    Grey2: MeshStandardMaterial;
    Wood: MeshStandardMaterial;
    DarkGrey: MeshStandardMaterial;
    LightGrey: MeshStandardMaterial;
    DarkWood: MeshStandardMaterial;
    Red: MeshStandardMaterial;
    Skin: MeshStandardMaterial;
    Pants: MeshStandardMaterial;
  };
  animations: GLTFAction[];
};

export type ICharacterSoldierProps = {
  color?: any;
  animation?: Animation;
  weapon?: Weapon;
} & JSX.IntrinsicElements["group"];
