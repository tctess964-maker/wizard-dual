class NPC {
    constructor(name, health, mana) {
        this.name = name;
        this.health = health;
        this.mana = mana;
        this.spellSequence = [];
    }

    regenerateMana(amount) {
        this.mana += amount;
        if (this.mana > 100) {
            this.mana = 100; // Cap mana at 100
        }
    }

    castSpell(spell) {
        if (this.mana >= spell.cost) {
            this.mana -= spell.cost;
            return spell.effect();
        }
        return null; // Not enough mana
    }

    chooseSpell() {
        const spellOptions = this.getAvailableSpells();
        const randomIndex = Math.floor(Math.random() * spellOptions.length);
        return spellOptions[randomIndex];
    }

    getAvailableSpells() {
        // Logic to determine available spells based on current mana and strategy
        return []; // Placeholder for actual spell selection logic
    }

    update() {
        this.regenerateMana(1); // Regenerate 1 mana per update
        const spell = this.chooseSpell();
        if (spell) {
            this.castSpell(spell);
        }
    }
}

export default NPC;