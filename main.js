/**
 * js/main.js
 * 
 * Main entry point for the Babylon.js simulation.
 * Sets up the engine, scene, camera, lighting, environment, and interactive objects.
 */

(function() {
    'use strict';

    // Global references
    let engine, scene, camera;
    let computerMeshes = []; // Track current level's computers

    /**
     * Initialize the Babylon.js engine and scene
     */
    function init() {
        const canvas = document.getElementById('renderCanvas');

        // Create engine
        engine = new BABYLON.Engine(canvas, true, {
            preserveDrawingBuffer: true,
            stencil: true
        });

        // Create scene
        scene = new BABYLON.Scene(engine);
        scene.clearColor = new BABYLON.Color3(0.68, 0.85, 0.9); // Soft sky blue

        // Setup camera, lighting, environment
        setupCamera();
        setupLighting();
        setupEnvironment();

        // Initialize systems
        window.AppState.init(onLevelComplete);
        window.UI.init(scene, onQuestionAnswered);
        window.Interaction.init(scene, camera);

        // Spawn initial computers for Level 1
        spawnComputersForCurrentLevel();

        // Start render loop
        engine.runRenderLoop(() => {
            scene.render();
        });

        // Handle window resize
        window.addEventListener('resize', () => {
            engine.resize();
        });
    }

    /**
     * Setup the camera with WASD movement and mouse look
     */
    function setupCamera() {
        camera = new BABYLON.UniversalCamera(
            'camera',
            new BABYLON.Vector3(0, 2, -10),
            scene
        );

        camera.setTarget(new BABYLON.Vector3(0, 2, 0));
        camera.attachControl(document.getElementById('renderCanvas'), true);

        // Movement settings
        camera.speed = 0.3;
        camera.angularSensibility = 2000;

        // Enable WASD keys
        camera.keysUp.push(87);    // W
        camera.keysDown.push(83);  // S
        camera.keysLeft.push(65);  // A
        camera.keysRight.push(68); // D

        // Add collision detection
        camera.checkCollisions = true;
        camera.applyGravity = false;
        camera.ellipsoid = new BABYLON.Vector3(1, 1, 1);

        // Pointer lock for mouse look
        const canvas = scene.getEngine().getRenderingCanvas();
        canvas.addEventListener('click', () => {
            canvas.requestPointerLock();
        });
    }

    /**
     * Setup scene lighting
     */
    function setupLighting() {
        // Ambient light
        const hemisphericLight = new BABYLON.HemisphericLight(
            'hemisphericLight',
            new BABYLON.Vector3(0, 1, 0),
            scene
        );
        hemisphericLight.intensity = 0.6;
        hemisphericLight.diffuse = new BABYLON.Color3(1, 1, 1);
        hemisphericLight.groundColor = new BABYLON.Color3(0.5, 0.5, 0.5);

        // Directional light (sun)
        const directionalLight = new BABYLON.DirectionalLight(
            'directionalLight',
            new BABYLON.Vector3(-1, -2, -1),
            scene
        );
        directionalLight.position = new BABYLON.Vector3(20, 40, 20);
        directionalLight.intensity = 0.5;
    }

    /**
     * Setup the environment (ground, skybox, etc.)
     */
    function setupEnvironment() {
        // Ground
        const ground = BABYLON.MeshBuilder.CreateGround(
            'ground',
            { width: 100, height: 100 },
            scene
        );

        const groundMaterial = new BABYLON.StandardMaterial('groundMaterial', scene);
        groundMaterial.diffuseColor = new BABYLON.Color3(0.4, 0.6, 0.4); // Soft green
        groundMaterial.specularColor = new BABYLON.Color3(0.1, 0.1, 0.1);
        ground.material = groundMaterial;
        ground.checkCollisions = true;

        // Optional: Add a simple skybox
        const skybox = BABYLON.MeshBuilder.CreateBox('skybox', { size: 500 }, scene);
        const skyboxMaterial = new BABYLON.StandardMaterial('skyboxMaterial', scene);
        skyboxMaterial.backFaceCulling = false;
        skyboxMaterial.diffuseColor = new BABYLON.Color3(0.68, 0.85, 0.9);
        skyboxMaterial.specularColor = new BABYLON.Color3(0, 0, 0);
        skyboxMaterial.emissiveColor = new BABYLON.Color3(0.68, 0.85, 0.9);
        skybox.material = skyboxMaterial;
        skybox.infiniteDistance = true;
    }

    /**
     * Spawn computers for the current level
     */
    function spawnComputersForCurrentLevel() {
        // Clear existing computers
        computerMeshes.forEach(mesh => {
            window.Interaction.unregisterInteractiveObject(mesh);
            mesh.dispose();
        });
        computerMeshes = [];

        const currentLevel = window.AppState.getCurrentLevel();
        const questionsInLevel = window.AppState.getQuestionsInLevel(currentLevel);

        console.log(`Spawning ${questionsInLevel.length} computers for Level ${currentLevel}`);

        // Spawn one computer per question in the level
        questionsInLevel.forEach((question, index) => {
            const computer = createComputer(index, questionsInLevel.length, question);
            computerMeshes.push(computer);

            // Register as interactive
            window.Interaction.registerInteractiveObject(computer, () => {
                onComputerClick(computer, question);
            });
        });
    }

    /**
     * Create a computer mesh
     */
    function createComputer(index, total, question) {
        // Position computers in a line or arc
        const spacing = 5;
        const offset = (total - 1) * spacing / 2;
        const x = (index * spacing) - offset;
        const z = 5;

        // Create computer body (box)
        const body = BABYLON.MeshBuilder.CreateBox(
            `computer_${question.id}`,
            { width: 1.5, height: 1, depth: 0.2 },
            scene
        );
        body.position = new BABYLON.Vector3(x, 1.5, z);

        const bodyMaterial = new BABYLON.StandardMaterial(`computerMat_${question.id}`, scene);
        bodyMaterial.diffuseColor = new BABYLON.Color3(0.2, 0.2, 0.2); // Dark gray
        bodyMaterial.specularColor = new BABYLON.Color3(0.5, 0.5, 0.5);
        body.material = bodyMaterial;

        // Create screen (emissive plane)
        const screen = BABYLON.MeshBuilder.CreatePlane(
            `screen_${question.id}`,
            { width: 1.3, height: 0.8 },
            scene
        );
        screen.position = new BABYLON.Vector3(0, 0, 0.11);
        screen.parent = body;

        const screenMaterial = new BABYLON.StandardMaterial(`screenMat_${question.id}`, scene);
        screenMaterial.emissiveColor = new BABYLON.Color3(0.3, 0.6, 0.9); // Blue glow
        screenMaterial.diffuseColor = new BABYLON.Color3(0, 0, 0);
        screen.material = screenMaterial;

        // Create stand
        const stand = BABYLON.MeshBuilder.CreateCylinder(
            `stand_${question.id}`,
            { height: 1, diameter: 0.3 },
            scene
        );
        stand.position = new BABYLON.Vector3(0, -1, 0);
        stand.parent = body;

        const standMaterial = new BABYLON.StandardMaterial(`standMat_${question.id}`, scene);
        standMaterial.diffuseColor = new BABYLON.Color3(0.3, 0.3, 0.3);
        stand.material = standMaterial;

        // Add gentle animation
        let time = index * Math.PI / 2; // Offset animation per computer
        const animationObserver = scene.registerBeforeRender(() => {
            time += 0.01;
            if (screen.material) {
                screen.material.emissiveColor = new BABYLON.Color3(
                    0.3 + Math.sin(time) * 0.1,
                    0.6 + Math.sin(time) * 0.1,
                    0.9
                );
            }
        });

        // Store animation observer for cleanup
        body.metadata = { 
            questionId: question.id,
            animationObserver: animationObserver
        };

        return body;
    }

    /**
     * Handle computer click
     */
    function onComputerClick(computer, question) {
        console.log('Computer clicked:', question);

        // Disable camera controls
        window.Interaction.disableCameraControl();

        // Show UI with the question
        window.UI.showQuestion(question, computer);
    }

    /**
     * Called when a question is answered
     */
    function onQuestionAnswered(computer) {
        console.log('Question answered, removing computer');

        // Remove the computer from the scene
        if (computer && computer.metadata && computer.metadata.animationObserver) {
            scene.unregisterBeforeRender(computer.metadata.animationObserver);
        }

        // Unregister from interaction system
        window.Interaction.unregisterInteractiveObject(computer);

        // Remove from our tracking array
        const index = computerMeshes.indexOf(computer);
        if (index > -1) {
            computerMeshes.splice(index, 1);
        }

        // Dispose the mesh
        computer.dispose();
    }

    /**
     * Called when a level is completed
     */
    function onLevelComplete() {
        console.log('Level complete! Spawning new computers...');

        // Small delay before spawning new computers
        setTimeout(() => {
            spawnComputersForCurrentLevel();
        }, 2500);
    }

    // Start the simulation when the page loads
    window.addEventListener('DOMContentLoaded', init);

})();
