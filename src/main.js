import {
  Scene, Character, OrbitControls, Grid, SkyDome
} from '@viggle/splat-engine';
import './style.css';

const canvas = document.querySelector('#canvas');
const status = document.querySelector('#status');
const fileInput = document.querySelector('#file');

let scene, controls, character, objectUrl;

function message(text) { status.textContent = text; }

async function start() {
  try {
    scene = await Scene.create(canvas, { fov: 45 });
    scene.start();

    controls = new OrbitControls({
      distance: 4,
      pitch: 15,
      target: { x: 0, y: 0.8, z: 0 }
    });
    controls.attach({ canvas, cameraEntity: scene.cameraEntity });
    scene.app.on('update', () => controls.update());

    SkyDome.create(scene, {
      topColor: '#263955',
      bottomColor: '#080b12'
    });
    Grid.create(scene);
    message('Renderer ready. Choose your .vsplat file.');
  } catch (error) {
    console.error(error);
    message('Renderer startup failed: ' + (error?.message || error));
  }
}

fileInput.addEventListener('change', async () => {
  const file = fileInput.files?.[0];
  if (!file) return;
  if (!file.name.toLowerCase().endsWith('.vsplat')) {
    message('Please choose a .vsplat file.');
    return;
  }
  try {
    message(`Loading ${file.name} (${(file.size / 1048576).toFixed(1)} MB)…`);
    if (objectUrl) URL.revokeObjectURL(objectUrl);
    objectUrl = URL.createObjectURL(file);
    if (character?.destroy) character.destroy();
    character = await Character.load(scene, objectUrl);
    message('Character loaded. Drag to orbit; pinch to zoom.');
  } catch (error) {
    console.error(error);
    message('Could not load file: ' + (error?.message || error));
  }
});

document.querySelector('#reset').addEventListener('click', () => {
  if (!controls) return;
  controls.distance = 4;
  controls.pitch = 15;
  controls.target = { x: 0, y: 0.8, z: 0 };
});

start();
