export class AttackSpell {
    constructor(public name: string, public manaCost: number, public damage: number) {}

    cast(target: any) {
        if (this.canCast(target)) {
            target.takeDamage(this.damage);
            console.log(`${this.name} cast on ${target.name} for ${this.damage} damage!`);
        } else {
            console.log(`Not enough mana to cast ${this.name}.`);
        }
    }

    canCast(target: any): boolean {
        // Check if the caster has enough mana
        return target.mana >= this.manaCost;
    }
}