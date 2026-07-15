import { Canvas } from "@react-three/fiber";
import "./App.css";
import { Experience, Leaderboard } from "./Components";
import { Loader } from "@react-three/drei";
import { Suspense } from "react";
import { Physics } from "@react-three/rapier";
import { Bloom, EffectComposer } from "@react-three/postprocessing";

export const App = () => {
  return (
    <>
      <Loader />
      <Leaderboard />
      <Canvas shadows camera={{ position: [0, 30, 0], fov: 40, near: 2 }}>
        <color attach="background" args={["#242424"]} />
        <Suspense>
          <Physics>
            <Experience />
          </Physics>
        </Suspense>
        <EffectComposer>
          <Bloom luminanceThreshold={1} intensity={1.5} mipmapBlur />
        </EffectComposer>
      </Canvas>
    </>
  );
};
