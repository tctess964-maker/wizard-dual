export class DebuffSpell {
    constructor(name, manaCost, duration, effect) {
        this.name = name;
        this.manaCost = manaCost;
        this.duration = duration;
        this.effect = effect;
    }

    cast(target) {
        if (target) {
            target.applyDebuff(this);
        }
    }
}

// Example debuff effects
export const debuffs = {
    weaken: {
        name: "Weaken",
        manaCost: 5,
        duration: 3,
        effect: (target) => {
            target.attackPower -= 2;
            setTimeout(() => {
                target.attackPower += 2;
            }, this.duration * 1000);
        }
    },
    slow: {
        name: "Slow",
        manaCost: 4,
        duration: 5,
        effect: (target) => {
            target.speed -= 1;
            setTimeout(() => {
                target.speed += 1;
            }, this.duration * 1000);
        }
    }
};