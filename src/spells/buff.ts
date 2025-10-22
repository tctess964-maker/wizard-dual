export class BuffSpell {
    constructor(public name: string, public manaCost: number, public duration: number, public effect: (target: any) => void) {}

    cast(target: any) {
        if (target.mana >= this.manaCost) {
            target.mana -= this.manaCost;
            this.effect(target);
            setTimeout(() => {
                this.removeEffect(target);
            }, this.duration);
        } else {
            console.log(`${target.name} does not have enough mana to cast ${this.name}.`);
        }
    }

    removeEffect(target: any) {
        console.log(`${this.name} effect on ${target.name} has worn off.`);
        // Logic to remove the buff effect
    }
}