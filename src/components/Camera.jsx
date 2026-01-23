import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import {
  OrbitControls,
  useAnimations,
  useGLTF,
  useTexture,
} from "@react-three/drei";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

function Dog() {
  gsap.registerPlugin(useGSAP(), ScrollTrigger);
  const model = useGLTF("/models/dog.drc.glb");

  useThree(({ camera, scene, gl }) => {
    camera.position.z = 0.9;
    gl.toneMapping = THREE.ReinhardToneMapping;
    gl.outputColorSpace = THREE.SRGBColorSpace;
  });

  const { actions } = useAnimations(model.animations, model.scene);

  useEffect(() => {
    actions["Take 001"].play();
  }, [actions]);

  const [normalMap, sampleMatCap, branchesMap, branchesNoramlMap] = useTexture([
    "/images/dog_normals.jpg",
    "/matcap/mat-2.png",
    "/images/branches_diffuse.jpg",
    "/images/branches_normals.jpg",
  ]).map((textures) => {
    textures.flipY = false;
    textures.colorSpace = THREE.SRGBColorSpace;
    return textures;
  });

  const dogMaterial = new THREE.MeshMatcapMaterial({
    normalMap: normalMap,
    matcap: sampleMatCap,
  });
  const branchMaterial = new THREE.MeshMatcapMaterial({
    normalMap: branchesNoramlMap,
    matcap: branchesMap,
  });

  model.scene.traverse((child) => {
    if (child.name.includes("DOG")) {
      child.material = dogMaterial;
    } else {
      child.material = branchMaterial;
    }
  });

  const refModel = useRef(model);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#section-1",
        endTrigger: "#section-3",
        start: "top top",
        end: "bottom bottom",
        markers: true,
        scrub: true,
      },
    });

    tl.to(refModel.current.scene.position, {
      z: "-=0.8",
      y: "+=0.3",
    })
      .to(refModel.current.scene.rotation, {
        x: `+=${Math.PI / 18}`,
      })
      .to(
        refModel.current.scene.rotation,
        {
          y: `-=${Math.PI}`,
        },
        "third",
      )
      .to(
        refModel.current.scene.position,
        {
          x: `-=0.9`,
          z: "+=0.55",
          y: "-=0.2",
        },
        "third",
      );
  }, []);

  return (
    <>
      <primitive
        object={model.scene}
        position={[0.3, -1.17, 0]} //position={[x, y, z]}
        scale={[2, 2, 2]}
        rotation={[0, Math.PI / 4.8, 0.01]}
      />
      <directionalLight position={[0, 5, 5]} color={0xfffff} intensity={10} />
      {/* <OrbitControls /> */}
    </>
  );
}

export default Dog;

// const textures = useTexture({
//   normalMap: "/images/dog_normals.jpg",
//   sampleMatCap: "/matcap/mat-2.png",
// });

// textures.normalMap.flipY = false;
// textures.sampleMatCap.colorSpace = THREE.SRGBColorSpace;
