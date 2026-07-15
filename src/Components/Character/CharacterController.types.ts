import type { Joystick, PlayerState } from "playroomkit";
import type { JSX } from "react";
import type { IBullet } from "../Bullet";

export type ICharacter = {
  joystick: Joystick;
  state: PlayerState;
};

export type ICharacterControllerProps = ICharacter & {
  userPlayer: boolean;
  onFire: (bullet: IBullet) => void;
  onKilled: (victimId: string, killerId: string) => void;
} & JSX.IntrinsicElements["group"];
