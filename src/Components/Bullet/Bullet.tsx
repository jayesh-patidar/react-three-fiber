import {
  RigidBody,
  vec3,
  type IntersectionEnterPayload,
  type RapierRigidBody,
} from "@react-three/rapier";
import { useCallback, useEffect, useRef } from "react";
import { BULLET_SPEED, WEAPON_OFFSET } from "../../constants";
import type { BulletData, IBulletProps } from "./Bullet.types";
import { isHost } from "playroomkit";
import { MeshBasicMaterial } from "three";

export const Bullet = ({ angle, playerId, position, onHit }: IBulletProps) => {
  const rigidBody = useRef<RapierRigidBody>(null);
  const bulletMaterial = new MeshBasicMaterial({
    color: "hotpink",
    toneMapped: false,
  });

  const playAudio = async () => {
    const audio = new Audio("src/assets/audios/rifle.mp3");
    await audio.play();
  };

  useEffect(() => {
    const velocity = {
      x: Math.sin(angle) * BULLET_SPEED,
      y: 0,
      z: Math.cos(angle) * BULLET_SPEED,
    };

    rigidBody.current.setLinvel(velocity, true);

    playAudio();
  }, []);

  const onIntersectionEnter = useCallback(
    (payload: IntersectionEnterPayload) => {
      const { type } = (payload.other.rigidBody.userData || {}) as BulletData;

      if (isHost() && type !== "bullet") {
        rigidBody.current.setEnabled(false);
        onHit(vec3(rigidBody.current.translation()));
      }
    },
    [onHit],
  );

  return (
    <group position={[position.x, position.y, position.z]} rotation-y={angle}>
      <group position={[WEAPON_OFFSET.x, WEAPON_OFFSET.y, WEAPON_OFFSET.z]}>
        <RigidBody
          ref={rigidBody}
          gravityScale={0}
          sensor
          onIntersectionEnter={onIntersectionEnter}
          userData={
            {
              type: "bullet",
              playerId,
              damage: 10,
            } as BulletData
          }
        >
          <mesh position-z={0.25} material={bulletMaterial} castShadow>
            <boxGeometry args={[0.05, 0.05, 0.5]} />
          </mesh>
        </RigidBody>
      </group>
    </group>
  );
};
