import * as THREE from "three";
import { RGBELoader } from "three-stdlib";
import { gsap } from "gsap";

const setLighting = (scene: THREE.Scene) => {
  const directionalLight = new THREE.DirectionalLight(0xfff4e6, 0); // Warm studio key light
  directionalLight.intensity = 0;
  directionalLight.position.set(-0.47, -0.32, -1);
  directionalLight.castShadow = true;
  directionalLight.shadow.mapSize.width = 1024;
  directionalLight.shadow.mapSize.height = 1024;
  directionalLight.shadow.camera.near = 0.5;
  directionalLight.shadow.camera.far = 50;
  scene.add(directionalLight);

  const rimLight = new THREE.DirectionalLight(0x4a90e2, 0); // Editorial blue rim light
  rimLight.position.set(3.5, 5, -2.5);
  scene.add(rimLight);

  const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x1e293b, 0); // Vibrant blue/slate ambient fill
  scene.add(hemiLight);

  const pointLight = new THREE.PointLight(0x60a5fa, 0, 100, 3); // Soft cool screen glow
  pointLight.position.set(3, 12, 4);
  pointLight.castShadow = true;
  scene.add(pointLight);

  new RGBELoader()
    .setPath("/models/")
    .load("char_enviorment.hdr", function (texture) {
      texture.mapping = THREE.EquirectangularReflectionMapping;
      scene.environment = texture;
      scene.environmentIntensity = 0;
      scene.environmentRotation.set(5.76, 85.85, 1);
    });

  function setPointLight(screenLight: THREE.Object3D | null) {
    if (screenLight && "material" in screenLight) {
      const mesh = screenLight as THREE.Mesh;
      const mat = mesh.material as THREE.MeshStandardMaterial | undefined;
      if (mat && typeof mat.opacity === "number" && mat.opacity > 0.9) {
        pointLight.intensity = (mat.emissiveIntensity || 0) * 40;
        return;
      }
    }
    pointLight.intensity = 0;
  }
  const duration = 2.5;
  const ease = "power3.inOut";
  function turnOnLights() {
    gsap.to(scene, {
      environmentIntensity: 1.2, 
      duration: duration,
      ease: ease,
    });
    gsap.to(directionalLight, {
      intensity: 3.2,
      duration: duration,
      ease: ease,
    });
    gsap.to(rimLight, {
      intensity: 3.4,
      duration: duration,
      ease: ease,
    });
    gsap.to(hemiLight, {
      intensity: 1.4,
      duration: duration,
      ease: ease,
    });
    gsap.to(".character-rim", {
      y: "55%",
      opacity: 1,
      delay: 0.2,
      duration: 2,
    });
  }

  return { setPointLight, turnOnLights };
};

export default setLighting;