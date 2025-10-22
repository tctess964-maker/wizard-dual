class GameEngine {
    constructor() {
        this.players = [];
        this.npcs = [];
        this.manaSystem = new Mana();
        this.isGameRunning = true;
    }

    addPlayer(player) {
        this.players.push(player);
    }

    addNPC(npc) {
        this.npcs.push(npc);
    }

    update() {
        this.players.forEach(player => player.update());
        this.npcs.forEach(npc => npc.update());
        this.manaSystem.regenerateMana();
    }

    render() {
        // Rendering logic for the game
    }

    startGameLoop() {
        const loop = () => {
            if (this.isGameRunning) {
                this.update();
                this.render();
                requestAnimationFrame(loop);
            }
        };
        loop();
    }

    stopGame() {
        this.isGameRunning = false;
    }
}

export default GameEngine;