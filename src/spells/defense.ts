export class DefenseSpell {
    constructor(public name: string, public manaCost: number, public duration: number) {}

    cast(target: any) {
        if (this.canCast(target)) {
            target.addDefense(this.duration);
            console.log(`${this.name} cast on ${target.name} for ${this.duration} seconds.`);
        } else {
            console.log(`Not enough mana to cast ${this.name}.`);
        }
    }

    canCast(target: any): boolean {
        return target.mana >= this.manaCost;
    }
}