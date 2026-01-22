import "./index.css";
import Camera from "./components/Camera";
import { Canvas } from "@react-three/fiber";

function App() {
  return (
    <main>
      <Canvas
        style={{
          minHeight: "100vh",
          width: "100vw",
          position: "fixed",
          top: 0,
          left: 0,
          zIndex: 1,
          backgroundImage: "url(/images/background-l.png)",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
        }}
      >
        <Camera />
      </Canvas>

      <section></section>
      <section></section>
      <section></section>
    </main>
  );
}

export default App;
