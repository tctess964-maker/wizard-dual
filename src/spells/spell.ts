export class Spell {
    constructor(name, manaCost, type) {
        this.name = name;
        this.manaCost = manaCost;
        this.type = type;
    }

    cast(caster, target) {
        if (caster.mana >= this.manaCost) {
            caster.mana -= this.manaCost;
            this.effect(caster, target);
        } else {
            console.log(`${caster.name} does not have enough mana to cast ${this.name}.`);
        }
    }

    effect(caster, target) {
        // This method should be overridden by subclasses
        throw new Error("Effect method not implemented.");
    }
}