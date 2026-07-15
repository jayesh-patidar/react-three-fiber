import { useEffect, useMemo, useRef } from "react";
import type { IBulletHitProps } from "./BulletHit.types";
import { Color, MathUtils, Vector3 } from "three";
import { isHost } from "playroomkit";
import { Instance, Instances, PositionMesh } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";

const AnimatedBox = ({ scale, target, speed }) => {
  const ref = useRef<PositionMesh>(null);

  useFrame((_, delta) => {
    if (ref.current.scale.x > 0) {
      ref.current.scale.x =
        ref.current.scale.y =
        ref.current.scale.z -=
          speed * delta;
    }

    ref.current.position.lerp(target, speed);
  });

  return <Instance ref={ref} scale={scale} position={[0, 0, 0]} />;
};

export const BulletHit = ({ position, nb = 100, onEnded }: IBulletHitProps) => {
  const boxes = useMemo(
    () =>
      Array.from({ length: nb }, () => ({
        target: new Vector3(
          MathUtils.randFloat(-0.6, 0.6),
          MathUtils.randFloat(-0.6, 0.6),
          MathUtils.randFloat(-0.6, 0.6),
        ),
        scale: 0.1,
        speed: MathUtils.randFloat(0.1, 0.3),
      })),
    [nb],
  );
  const bulletHitcolor = new Color("red");
  bulletHitcolor.multiplyScalar(12);

  useEffect(() => {
    setTimeout(() => {
      if (isHost()) {
        onEnded();
      }
    }, 500);
  }, []);

  return (
    <group position={[position.x, position.y, position.z]}>
      <Instances>
        <boxGeometry />
        <meshStandardMaterial toneMapped={false} color={bulletHitcolor} />
        {boxes.map((box, i) => (
          <AnimatedBox key={i} {...box} />
        ))}
      </Instances>
    </group>
  );
};
