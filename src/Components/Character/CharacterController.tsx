import { CameraControls } from "@react-three/drei";
import {
  CapsuleCollider,
  RigidBody,
  vec3,
  type IntersectionEnterPayload,
  type RapierRigidBody,
} from "@react-three/rapier";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Group } from "three";
import {
  ANIMATIONS,
  FIRE_RATE,
  MOVEMENT_SPEED,
  WEAPON_OFFSET,
} from "../../constants";
import { useFrame, useThree } from "@react-three/fiber";
import { isHost } from "playroomkit";
import { CharacterSolder } from "./CharacterSoldier";
import type { ICharacterControllerProps } from "./CharacterController.types";
import type { BulletData } from "../Bullet";
import { CharacterInfo } from "./CharacterInfo";
import { Crosshair } from "./Crosshair";

export const CharacterController = ({
  joystick,
  state,
  userPlayer,
  onFire,
  onKilled,
  ...props
}: ICharacterControllerProps) => {
  const character = useRef<Group>(null);
  const controls = useRef<CameraControls>(null);
  const group = useRef<Group>(null);
  const lastShoot = useRef<number>(0);
  const rigidBody = useRef<RapierRigidBody>(null);
  const [animation, setAnimation] = useState(ANIMATIONS.IDLE);
  const scene = useThree((state) => state.scene);

  useEffect(() => {
    if (isHost()) {
      spawnRandomly();
    }
  }, []);

  useFrame((_, delta) => {
    const dead = state.getState("dead");

    // Camera follow
    if (controls.current && rigidBody.current) {
      const cameraDistanceY = window.innerWidth < 1024 ? 16 : 20;
      const cameraDistanceZ = window.innerWidth < 1024 ? 12 : 16;
      const playerWorldPosition = vec3(rigidBody.current.translation());

      controls.current.setLookAt(
        playerWorldPosition.x,
        playerWorldPosition.y + (dead ? 12 : cameraDistanceY),
        playerWorldPosition.z + (dead ? 2 : cameraDistanceZ),
        playerWorldPosition.x,
        playerWorldPosition.y + 1.5,
        playerWorldPosition.z,
      );
    }

    if (dead) {
      setAnimation(ANIMATIONS.DEATH);
      return;
    }

    // Update player position based on joystick state
    const angle = joystick.angle();

    if (joystick.isJoystickPressed() && angle) {
      setAnimation(ANIMATIONS.RUN);
      character.current.rotation.y = angle;

      // Move character in its own direction
      const impulse = {
        x: Math.sin(angle) * MOVEMENT_SPEED * delta,
        y: 0,
        z: Math.cos(angle) * MOVEMENT_SPEED * delta,
      };

      rigidBody.current.applyImpulse(impulse, true);
    } else {
      setAnimation(ANIMATIONS.IDLE);
    }

    if (isHost()) {
      state.setState("position", rigidBody.current?.translation());
    } else {
      const position = state.getState("position");

      if (position && rigidBody.current) {
        rigidBody.current.setTranslation(position, true);
      }
    }

    // Check if fire button is pressed
    if (joystick.isPressed("fire")) {
      setAnimation(ANIMATIONS.IDLE_SHOOT);

      if (isHost()) {
        if (Date.now() - lastShoot.current > FIRE_RATE) {
          lastShoot.current = Date.now();
          onFire({
            angle,
            bulletId: `${state.id}-${+new Date()}`,
            playerId: state.id,
            position: vec3(rigidBody.current.translation()),
          });
        }
      }
    }
  });

  const spawnRandomly = useCallback(() => {
    const spawns = [];

    for (let i = 0; i < 1000; i++) {
      const spawn = scene.getObjectByName(`spawn_${i}`);

      if (spawn) {
        spawns.push(spawn);
      } else {
        break;
      }
    }

    const spawnPosition =
      spawns[Math.floor(Math.random() * spawns.length)].position;
    rigidBody.current.setTranslation(spawnPosition, true);
  }, [scene]);

  const onIntersectionEnter = useCallback(
    (payload: IntersectionEnterPayload) => {
      const { damage, playerId, type } = (payload.other.rigidBody.userData ||
        {}) as BulletData;

      const deaths = state.getState("deaths");
      const health = state.getState("health");

      if (isHost() && type === "bullet" && health > 0) {
        const newHealth = health - damage;

        if (newHealth <= 0) {
          state.setState("deaths", deaths + 1);
          state.setState("dead", true);
          state.setState("health", 0);
          rigidBody.current.setEnabled(false);

          setTimeout(() => {
            spawnRandomly();
            rigidBody.current.setEnabled(true);
            state.setState("health", 100);
            state.setState("dead", false);
          }, 2000);

          onKilled(state.id, playerId);
        } else {
          state.setState("health", newHealth);
        }
      }
    },
    [state, onFire],
  );

  return (
    <group ref={group} {...props}>
      {userPlayer && <CameraControls ref={controls} />}
      <RigidBody
        ref={rigidBody}
        colliders={false}
        linearDamping={12}
        lockRotations
        type={isHost() ? "dynamic" : "kinematicPosition"}
        onIntersectionEnter={onIntersectionEnter}
      >
        <group ref={character}>
          <CharacterSolder
            color={state.getProfile().color}
            animation={animation}
          />
          <CharacterInfo state={state} />
          {userPlayer && (
            <Crosshair
              position={[WEAPON_OFFSET.x, WEAPON_OFFSET.y, WEAPON_OFFSET.z]}
            />
          )}
        </group>
        <CapsuleCollider args={[0.7, 0.6]} position={[0, 1.28, 0]} />
      </RigidBody>
    </group>
  );
};
