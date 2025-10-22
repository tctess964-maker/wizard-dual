export const gameLoop = (update: () => void, render: () => void) => {
    const frameRate = 60;
    const interval = 1000 / frameRate;
    let lastTime = performance.now();

    const loop = () => {
        const currentTime = performance.now();
        const deltaTime = currentTime - lastTime;

        if (deltaTime >= interval) {
            lastTime = currentTime - (deltaTime % interval);
            update();
            render();
        }

        requestAnimationFrame(loop);
    };

    loop();
};