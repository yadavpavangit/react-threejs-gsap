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
    camera.position.z = 0.92;
    gl.toneMapping = THREE.ReinhardToneMapping;
    gl.outputColorSpace = THREE.SRGBColorSpace;
  });

  const { actions } = useAnimations(model.animations, model.scene);

  useEffect(() => {
    actions["Take 001"].play();
  }, [actions]);

  const [normalMap, branchesMap, branchesNoramlMap] = useTexture([
    "/images/dog_normals.jpg",
    "/images/branches_diffuse.jpg",
    "/images/branches_normals.jpg",
  ]).map((textures) => {
    textures.flipY = false;
    textures.colorSpace = THREE.SRGBColorSpace;
    return textures;
  });

  const [
    ma1,
    mat2,
    mat3,
    mat4,
    mat5,
    mat6,
    mat7,
    mat8,
    mat9,
    mat10,
    mat11,
    mat12,
    mat13,
    mat14,
    mat15,
    mat16,
    mat17,
    mat18,
    mat19,
    mat20,
  ] = useTexture([
    "/matcap/mat-1.png",
    "/matcap/mat-2.png",
    "/matcap/mat-3.png",
    "/matcap/mat-4.png",
    "/matcap/mat-5.png",
    "/matcap/mat-6.png",
    "/matcap/mat-7.png",
    "/matcap/mat-8.png",
    "/matcap/mat-9.png",
    "/matcap/mat-10.png",
    "/matcap/mat-11.png",
    "/matcap/mat-12.png",
    "/matcap/mat-13.png",
    "/matcap/mat-14.png",
    "/matcap/mat-15.png",
    "/matcap/mat-16.png",
    "/matcap/mat-17.png",
    "/matcap/mat-18.png",
    "/matcap/mat-19.png",
    "/matcap/mat-20.png",
  ]).map((textures) => {
    textures.colorSpace = THREE.SRGBColorSpace;
    return textures;
  });

  const material = useRef({
    uMatcap1: { value: mat19 },
    uMatcap2: { value: mat2 },
    uProgress: { value: 1.5 },
  });

  const dogMaterial = new THREE.MeshMatcapMaterial({
    normalMap: normalMap,
    matcap: mat2,
  });
  const branchMaterial = new THREE.MeshMatcapMaterial({
    normalMap: branchesNoramlMap,
    matcap: branchesMap,
  });

  function onBeforeCompile(shader) {
    shader.uniforms.uMatcapTexture1 = material.current.uMatcap1;
    shader.uniforms.uMatcapTexture2 = material.current.uMatcap2;
    shader.uniforms.uProgress = material.current.uProgress;

    // Store reference to shader uniforms for GSAP animation

    shader.fragmentShader = shader.fragmentShader.replace(
      "void main() {",
      `
        uniform sampler2D uMatcapTexture1;
        uniform sampler2D uMatcapTexture2;
        uniform float uProgress;

        void main() {
        `,
    );

    shader.fragmentShader = shader.fragmentShader.replace(
      "vec4 matcapColor = texture2D( matcap, uv );",
      `
          vec4 matcapColor1 = texture2D( uMatcapTexture1, uv );
          vec4 matcapColor2 = texture2D( uMatcapTexture2, uv );
          float transitionFactor  = 0.2;
          
          float progress = smoothstep(uProgress - transitionFactor,uProgress, (vViewPosition.x+vViewPosition.y)*0.5 + 0.5);

          vec4 matcapColor = mix(matcapColor2, matcapColor1, progress );
        `,
    );
  }

  dogMaterial.onBeforeCompile = onBeforeCompile;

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
        endTrigger: "#section-4",
        start: "top top",
        end: "bottom bottom",
        // markers: true,
        scrub: true,
      },
    });

    tl.to(refModel.current.scene.position, {
      z: "-=0.6",
      y: "+=0.2",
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
          x: `-=0.89`,
          z: "+=0.45",
          y: "-=0.2",
        },
        "third",
      );
  }, []);

  function attachHoverMatcap(selector, matcapTexture) {
    const element = document.querySelector(selector);
    if (!element) return;

    element.addEventListener("mouseenter", () => {
      material.current.uMatcap1.value = matcapTexture;
      gsap.to(material.current.uProgress, {
        value: 0.0,
        duration: 0.3,
        onComplete: () => {
          material.current.uMatcap2.value = material.current.uMatcap1.value;
          material.current.uProgress.value = 1.5;
        },
      });
    });
  }

  // ON HOVER CHANGE MODEL MAT COLOR
  useEffect(() => {
    attachHoverMatcap(`.title[img-title="tomorrowland"]`, mat19);
    attachHoverMatcap(`.title[img-title="navy-pier"]`, mat8);
    attachHoverMatcap(`.title[img-title="msi-chicago"]`, mat9);
    attachHoverMatcap(`.title[img-title="phone"]`, mat12);
    attachHoverMatcap(`.title[img-title="kikk"]`, mat10);
    attachHoverMatcap(`.title[img-title="kennedy"]`, mat11);
    attachHoverMatcap(`.title[img-title="opera"]`, mat3);

    document.querySelector(".titles").addEventListener("mouseleave", () => {
      material.current.uMatcap1.value = mat2;
      gsap.to(material.current.uProgress, {
        value: 0.0,
        duration: 0.3,
        onComplete: () => {
          material.current.uMatcap2.value = material.current.uMatcap1.value;
          material.current.uProgress.value = 1;
        },
      });
    });
  });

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
