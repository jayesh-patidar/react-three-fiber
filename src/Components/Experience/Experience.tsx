import { useCallback, useEffect, useState } from "react";
import { Map } from "../Map";
import {
  insertCoin,
  Joystick,
  myPlayer,
  useMultiplayerState,
  usePlayersList,
} from "playroomkit";
import { CharacterController, type ICharacter } from "../Character";
import { Bullet, BulletHit, type IBullet, type IBulletHit } from "../Bullet";
import type { Vector3 } from "three";
import { Environment } from "@react-three/drei";

export const Experience = () => {
  const players = usePlayersList();
  const [characters, setCharacters] = useState<ICharacter[]>([]);
  const [bullets, setBullets] = useMultiplayerState<IBullet[]>("bullets", []);
  const [hits, setHits] = useMultiplayerState<IBulletHit[]>("hits", []);

  const start = async () => {
    await insertCoin();
  };

  const onFire = useCallback(
    (bullet: IBullet) => {
      setBullets([...bullets, bullet]);
    },
    [bullets, setBullets],
  );

  const onHit = useCallback(
    (bulletId: string, position: Vector3) => {
      const filteredBullets = bullets.filter(
        (bullet) => bullet.bulletId !== bulletId,
      );

      setBullets(filteredBullets);
      setHits([...hits, { hitId: bulletId, position }]);
    },
    [bullets, hits, setBullets, setHits],
  );

  const onKilled = useCallback(
    (_victim: string, killer: string) => {
      const killerState = players.find((player) => player.id === killer);

      killerState.setState("kills", killerState.getState("kills") + 1);
    },
    [players],
  );

  const onHitEnded = useCallback(
    (hitId: string) => {
      const filteredHits = hits.filter((hit) => hit.hitId !== hitId);

      setHits(filteredHits);
    },
    [hits, setHits],
  );

  useEffect(() => {
    start();
  }, []);

  useEffect(() => {
    players.forEach((player) => {
      player.setState("health", 100);
      player.setState("deaths", 0);
      player.setState("kills", 0);

      setCharacters((characters) => {
        const exists = characters.find(
          (character) => character.state.id === player.id,
        );

        if (exists) {
          return characters;
        }

        return [
          ...characters,
          {
            joystick: new Joystick(player, {
              type: "angular",
              buttons: [{ id: "fire", label: "Fire" }],
            }),
            state: player,
          },
        ];
      });
    });
  }, [players]);

  return (
    <>
      <ambientLight />
      <directionalLight
        position={[25, 18, -25]}
        intensity={2}
        castShadow
        shadow-camera-near={0}
        shadow-camera-far={80}
        shadow-camera-left={-30}
        shadow-camera-right={30}
        shadow-camera-top={25}
        shadow-camera-bottom={-25}
        shadow-mapSize-width={4096}
        shadow-mapSize-height={4096}
        shadow-bias={-0.0001}
      />
      <Map />
      {characters.map(({ joystick, state }) => (
        <CharacterController
          key={state.id}
          joystick={joystick}
          state={state}
          userPlayer={state.id === myPlayer().id}
          onFire={onFire}
          onKilled={onKilled}
        />
      ))}
      {bullets.map((bullet) => (
        <Bullet
          key={bullet.bulletId}
          {...bullet}
          onHit={(position) => onHit(bullet.bulletId, position)}
        />
      ))}
      {hits.map((hit) => (
        <BulletHit
          key={hit.hitId}
          {...hit}
          onEnded={() => onHitEnded(hit.hitId)}
        />
      ))}
      <Environment preset="sunset" />
    </>
  );
};
