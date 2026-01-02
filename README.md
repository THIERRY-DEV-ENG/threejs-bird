# 🐦 threejs-flying-bird

A **beginner-friendly Three.js project** that demonstrates how to build a **flying bird animation** using pure Three.js.
This project goes beyond a rotating cube and introduces **real motion, grouping, and animation logic** — the foundations of serious 3D web development.

---

## 🎯 Purpose of This Project

This project exists to help you understand **how Three.js actually works**, not just how to copy effects.

By building a flying bird, you learn how to:

* Structure 3D objects logically
* Animate using math (`sin`, `cos`)
* Control position vs rotation
* Think in **systems**, not isolated shapes

This is the transition from **toy demos** → **real Three.js thinking**.

---

## 🚀 What This Project Does

* Creates a **simple bird** using basic geometries
* Groups body and wings using `THREE.Group`
* Animates **wing flapping** using sine waves
* Moves the bird along a smooth **flight path**
* Renders everything in real time using WebGL

---

## 📁 Project Structure

```
threejs-bird/
├── index.html   # HTML entry point
├── main.js      # Three.js scene, bird logic, animation
└── style.css    # Fullscreen canvas styling
```

---

## 🧠 Core Three.js Concepts Covered

### 1️⃣ Scene

The 3D world where everything lives.

### 2️⃣ Camera

Defines **how the viewer sees** the 3D scene.

### 3️⃣ Renderer

Converts the 3D scene into pixels using WebGL.

### 4️⃣ Mesh

A combination of:

* Geometry (shape)
* Material (appearance)

### 5️⃣ Grouping (`THREE.Group`)

Used to combine body and wings into **one logical bird**.

> Move the bird → wings move automatically.

### 6️⃣ Animation Loop

Uses `requestAnimationFrame` to update motion smoothly.

### 7️⃣ Math for Motion

Uses:

```js
Math.sin(time)
Math.cos(time)
```

To create **natural, smooth movement**.

This is the foundation of:

* Flight paths
* Camera movement
* Scroll-based animation

---

## ▶️ How to Run the Project

### Option 1: Using VS Code Live Server (Recommended)

1. Open the project folder in **Visual Studio Code**
2. Install the **Live Server** extension
3. Right-click `index.html`
4. Select **Open with Live Server**

### Option 2: Any Local Server

You must use a local server because Three.js is loaded as a module.

---

## 📦 How Three.js Is Loaded

This project uses **ES Modules via CDN**:

```js
import * as THREE from 'https://unpkg.com/three@0.158.0/build/three.module.js'
```

No build tools, bundlers, or frameworks are required.

---

## ⚠️ Common Beginner Mistakes

* Opening the HTML file directly (without a server)
* Forgetting `type="module"` in `index.html`
* Animating outside the animation loop
* Mixing position and rotation concepts

---

## 🔜 Suggested Next Improvements

Once you understand this project, try:

* Make the bird follow the mouse
* Add clouds or sky elements
* Create multiple birds using loops
* Load a real bird model (GLTF)
* Add shadows and lighting effects
* Connect bird movement to scroll
* Rewrite this using **React Three Fiber**

Each step adds **one real-world skill**.

---

## 🧭 Why This Project Matters

Most people stop at rotating cubes.

This project teaches you:

* Motion systems
* Visual storytelling
* Hierarchical thinking
* Math-driven animation

These skills scale to:

* Product configurators
* Data visualization
* Simulations
* Educational platforms

---

## 📜 License

This project is open for learning, experimentation, and teaching.

---

**Keep building. Motion is power.** 🚀
