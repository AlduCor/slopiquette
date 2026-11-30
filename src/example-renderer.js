// Keep the DOM/agent controller usable without React (including static fallback).
export let sceneRenderer;
export function setSceneRenderer(renderer) { sceneRenderer = renderer; }
