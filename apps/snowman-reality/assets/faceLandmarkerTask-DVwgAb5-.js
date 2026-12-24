import { FaceLandmarker, FilesetResolver } from "./vision_bundle---i8LJYd.js";

const WASM_URL = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.32/wasm";
const MODEL_URL = "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task";

export async function createCameraFaceLandmarker(numFaces = 1, signal) {
  if (signal?.aborted) throw new DOMException("Aborted", "AbortError");
  const fileset = await FilesetResolver.forVisionTasks(WASM_URL);
  if (signal?.aborted) throw new DOMException("Aborted", "AbortError");
  for (const delegate of ["GPU", "CPU"]) {
    try {
      return await FaceLandmarker.createFromOptions(fileset, {
        baseOptions: { modelAssetPath: MODEL_URL, delegate },
        runningMode: "VIDEO",
        numFaces,
      });
    } catch (e) {
      console.warn(`FaceLandmarker ${delegate} failed`, e);
    }
  }
  throw new Error("FaceLandmarker failed on both GPU and CPU");
}
