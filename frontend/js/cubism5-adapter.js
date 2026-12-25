// Integration boundary for the licensed Cubism Web Framework + Cubism Core.
// Add the official Live2D Cubism Web runtime after obtaining it under its license.
// Cubism 3+ model data can be handled by the modern runtime, subject to official compatibility.
export class Cubism5Adapter{async loadModel(_modelFile){throw new Error("Cubism Web runtime/Core is not installed. Add the licensed runtime before loading models.")}setParameter(_id,_value){throw new Error("Cubism Web runtime is not installed.")}}