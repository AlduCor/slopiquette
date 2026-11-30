import '@blossom-carousel/web/style.css';
import { mountScene } from './example-scenes.jsx';
import { setSceneRenderer } from './example-renderer.js';
setSceneRenderer(mountScene);
await import('./app.js');
