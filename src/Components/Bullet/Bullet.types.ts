import type { JSX } from "react";
import type { Vector3 } from "three";

export type IBullet = {
  angle: number;
  bulletId: string;
  playerId: string;
  position: Vector3;
};

export type IBulletProps = IBullet & {
  onHit: (position: Vector3) => void;
} & JSX.IntrinsicElements["group"];

export type BulletData = {
  type: "bullet";
  playerId: string;
  damage: number;
};
