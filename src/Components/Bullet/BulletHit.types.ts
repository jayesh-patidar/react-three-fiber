import type { Vector3 } from "three";

export type IBulletHit = {
  hitId: string;
  position: Vector3;
};

export type IBulletHitProps = IBulletHit & {
  nb?: number;
  onEnded: () => void;
};
