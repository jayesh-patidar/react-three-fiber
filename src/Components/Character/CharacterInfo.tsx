import { Billboard, Text } from "@react-three/drei";
import type { ICharacterInfoProps } from "./CharacterInfo.types";

export const CharacterInfo = ({ state }: ICharacterInfoProps) => {
  const health = state.getState("health");
  const { name } = state.getProfile();

  return (
    <Billboard position={2.5}>
      <Text position-y={0.36} fontSize={0.4}>
        {name}
      </Text>
      <mesh position-z={-0.1}>
        <planeGeometry args={[1, 0.2]} />
        <meshBasicMaterial color="black" transparent opacity={0.5} />
      </mesh>
      <mesh scale-x={health / 100} position-x={-0.5 * (1 - health / 100)}>
        <planeGeometry args={[1, 0.2]} />
        <meshBasicMaterial color="red" />
      </mesh>
    </Billboard>
  );
};
