import * as THREE from "three";
import { DRACOLoader, GLTF, GLTFLoader } from "three-stdlib";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";
import { decryptFile } from "./decrypt";

const setCharacter = (
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera
) => {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("/draco/");
  loader.setDRACOLoader(dracoLoader);

  const loadCharacter = async (): Promise<GLTF | null> => {
    try {
      const encryptedBlob = await decryptFile(
        "/models/character.enc",
        "Character3D#@"
      );
      const blobUrl = URL.createObjectURL(new Blob([encryptedBlob]));

      return await new Promise<GLTF | null>((resolve, reject) => {
        loader.load(
          blobUrl,
          async (gltf) => {
            URL.revokeObjectURL(blobUrl);
            const character = gltf.scene;
            await renderer.compileAsync(character, camera, scene);

            character.traverse((child: THREE.Object3D) => {
              if ((child as THREE.Mesh).isMesh) {
                const mesh = child as THREE.Mesh;
                const name = child.name.toLowerCase();
                const baseMat = mesh.material as THREE.MeshStandardMaterial | undefined;

                if (baseMat && "color" in baseMat && baseMat.color) {
                  // Clone shared material so each body part gets its own color
                  const mat = baseMat.clone();

                  if (name.includes("shirt")) {
                    mat.map = null;
                    mat.color.set("#2563eb"); // Cobalt Blue Hoodie/Shirt
                    mat.roughness = 0.72;
                    mat.metalness = 0.05;
                    mat.needsUpdate = true;
                    mesh.material = mat;
                  } else if (name.includes("pant")) {
                    mat.map = null;
                    mat.color.set("#1f2937"); // Deep Slate Pants
                    mat.roughness = 0.8;
                    mat.needsUpdate = true;
                    mesh.material = mat;
                  } else if (name.includes("shoe")) {
                    mat.map = null;
                    mat.color.set("#e5e7eb"); // Clean Off-White Sneakers
                    mat.roughness = 0.55;
                    mat.needsUpdate = true;
                    mesh.material = mat;
                  } else if (name.includes("sole")) {
                    mat.map = null;
                    mat.color.set("#4a90e2"); // Editorial Blue Soles
                    mat.roughness = 0.6;
                    mat.needsUpdate = true;
                    mesh.material = mat;
                  } else if (name.includes("hair") || name.includes("eyebrow")) {
                    mat.map = null;
                    mat.color.set("#2b1e16"); // Warm Espresso Hair
                    mat.roughness = 0.85;
                    mat.needsUpdate = true;
                    mesh.material = mat;
                  } else if (
                    name.includes("hand") ||
                    name.includes("neck") ||
                    name.includes("ear") ||
                    name.includes("face") ||
                    name.includes("head") ||
                    name.includes("plane007") ||
                    name.includes("plane.007")
                  ) {
                    mat.map = null;
                    mat.color.set("#d9a784"); // Natural Warm Skin Tone
                    mat.roughness = 0.65;
                    mat.needsUpdate = true;
                    mesh.material = mat;
                  } else if (
                    name.includes("leg") ||
                    name.includes("stand") ||
                    name.includes("base") ||
                    name.includes("frame") ||
                    name.includes("plane003") ||
                    name.includes("plane.003") ||
                    name.includes("plane004") ||
                    name.includes("plane.004")
                  ) {
                    mat.map = null;
                    mat.color.set("#3e2723"); // Dark Brown Stands & Legs
                    mat.roughness = 0.65;
                    mat.metalness = 0.1;
                    mat.needsUpdate = true;
                    mesh.material = mat;
                  } else if (
                    name.includes("chair") ||
                    name === "cube002" ||
                    name === "cube.002"
                  ) {
                    mat.map = null;
                    mat.color.set("#3e2723"); // Dark Brown Chair (seat & legs are one mesh)
                    mat.roughness = 0.65;
                    mat.metalness = 0.1;
                    mat.needsUpdate = true;
                    mesh.material = mat;
                  } else if (
                    name.includes("table") ||
                    name.includes("desk") ||
                    name === "plane" ||
                    name.includes("plane002") ||
                    name.includes("plane.002")
                  ) {
                    mat.map = null;
                    mat.color.set("#c89b6e"); // Light Brown Table
                    mat.roughness = 0.72;
                    mat.metalness = 0.05;
                    mat.needsUpdate = true;
                    mesh.material = mat;
                  } else if (name.includes("keys")) {
                    mat.map = null;
                    mat.color.set("#18181b"); // Matte Obsidian Keys
                    mat.roughness = 0.5;
                    mat.needsUpdate = true;
                    mesh.material = mat;
                  }
                }

                mesh.castShadow = true;
                mesh.receiveShadow = true;
                mesh.frustumCulled = true;
              }
            });

            resolve(gltf);
            setCharTimeline(character, camera);
            setAllTimeline();
            const footR = character.getObjectByName("footR");
            if (footR) footR.position.y = 3.36;
            const footL = character.getObjectByName("footL");
            if (footL) footL.position.y = 3.36;
            dracoLoader.dispose();
          },
          undefined,
          (error) => {
            URL.revokeObjectURL(blobUrl);
            console.error("Error loading GLTF model:", error);
            reject(error);
          }
        );
      });
    } catch (err) {
      console.error("Error decrypting or loading character:", err);
      throw err;
    }
  };

  return { loadCharacter };
};

export default setCharacter;
