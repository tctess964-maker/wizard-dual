export function checkCollision(entityA: { x: number; y: number; width: number; height: number; }, entityB: { x: number; y: number; width: number; height: number; }): boolean {
    return (
        entityA.x < entityB.x + entityB.width &&
        entityA.x + entityA.width > entityB.x &&
        entityA.y < entityB.y + entityB.height &&
        entityA.y + entityA.height > entityB.y
    );
}

export function handleCollision(entityA: any, entityB: any): void {
    if (checkCollision(entityA, entityB)) {
        // Handle collision logic here, e.g., apply damage, reflect spells, etc.
    }
}