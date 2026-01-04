/**
 * js/interaction.js
 * 
 * Handles mouse/pointer interactions with 3D objects.
 * Detects clicks on interactive objects and triggers callbacks.
 * NO UI rendering or question logic here.
 */

(function() {
    'use strict';

    const Interaction = {
        scene: null,
        camera: null,
        interactiveObjects: new Map(), // Map of mesh -> callback

        /**
         * Initialize the interaction system
         */
        init(scene, camera) {
            this.scene = scene;
            this.camera = camera;
            this.setupPointerObserver();
        },

        /**
         * Setup pointer/click detection
         */
        setupPointerObserver() {
            this.scene.onPointerObservable.add((pointerInfo) => {
                if (pointerInfo.type === BABYLON.PointerEventTypes.POINTERDOWN) {
                    this.handlePointerDown(pointerInfo);
                }
            });

            // Add hover effect
            this.scene.onPointerObservable.add((pointerInfo) => {
                if (pointerInfo.type === BABYLON.PointerEventTypes.POINTERMOVE) {
                    this.handlePointerMove(pointerInfo);
                }
            });
        },

        /**
         * Handle pointer down (click)
         */
        handlePointerDown(pointerInfo) {
            const pickResult = this.scene.pick(
                this.scene.pointerX,
                this.scene.pointerY
            );

            if (pickResult.hit && pickResult.pickedMesh) {
                const mesh = pickResult.pickedMesh;

                // Check if this mesh or its parent is interactive
                const interactiveMesh = this.findInteractiveMesh(mesh);

                if (interactiveMesh && this.interactiveObjects.has(interactiveMesh)) {
                    const callback = this.interactiveObjects.get(interactiveMesh);
                    callback(interactiveMesh);
                }
            }
        },

        /**
         * Handle pointer move (hover)
         */
        handlePointerMove(pointerInfo) {
            const pickResult = this.scene.pick(
                this.scene.pointerX,
                this.scene.pointerY
            );

            // Reset all interactive objects to normal state
            this.interactiveObjects.forEach((callback, mesh) => {
                if (mesh.material && mesh.material.emissiveColor) {
                    // Reset to normal glow
                    mesh.material.emissiveColor = new BABYLON.Color3(0, 0, 0);
                }
            });

            // Highlight hovered object
            if (pickResult.hit && pickResult.pickedMesh) {
                const mesh = pickResult.pickedMesh;
                const interactiveMesh = this.findInteractiveMesh(mesh);

                if (interactiveMesh && this.interactiveObjects.has(interactiveMesh)) {
                    if (interactiveMesh.material) {
                        interactiveMesh.material.emissiveColor = new BABYLON.Color3(0.1, 0.1, 0.1);
                    }
                }
            }
        },

        /**
         * Find the interactive mesh (could be parent)
         */
        findInteractiveMesh(mesh) {
            // Check if the mesh itself is interactive
            if (this.interactiveObjects.has(mesh)) {
                return mesh;
            }

            // Check if parent is interactive
            if (mesh.parent && this.interactiveObjects.has(mesh.parent)) {
                return mesh.parent;
            }

            return null;
        },

        /**
         * Register an object as interactive
         */
        registerInteractiveObject(mesh, callback) {
            this.interactiveObjects.set(mesh, callback);
            console.log('Registered interactive object:', mesh.name);
        },

        /**
         * Unregister an interactive object
         */
        unregisterInteractiveObject(mesh) {
            if (this.interactiveObjects.has(mesh)) {
                this.interactiveObjects.delete(mesh);
                console.log('Unregistered interactive object:', mesh.name);
            }
        },

        /**
         * Disable camera controls (when UI is open)
         */
        disableCameraControl() {
            if (this.camera) {
                this.camera.detachControl();
                document.exitPointerLock();
            }
        },

        /**
         * Enable camera controls (when UI is closed)
         */
        enableCameraControl() {
            if (this.camera) {
                const canvas = this.scene.getEngine().getRenderingCanvas();
                this.camera.attachControl(canvas, true);
            }
        }
    };

    // Expose globally
    window.Interaction = Interaction;

})();
