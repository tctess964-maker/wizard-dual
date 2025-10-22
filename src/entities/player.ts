export class Player {
    health: number;
    mana: number;
    maxMana: number;
    spellSequence: string[];

    constructor() {
        this.health = 100;
        this.mana = 100;
        this.maxMana = 100;
        this.spellSequence = [];
    }

    regenerateMana(amount: number) {
        this.mana = Math.min(this.maxMana, this.mana + amount);
    }

    castSpell(spell: string) {
        // Logic to cast a spell based on the input sequence
        if (this.canCastSpell(spell)) {
            this.mana -= this.getSpellCost(spell);
            this.spellSequence = [];
            // Implement spell casting logic here
        }
    }

    canCastSpell(spell: string): boolean {
        return this.mana >= this.getSpellCost(spell);
    }

    getSpellCost(spell: string): number {
        // Define spell costs based on the spell type
        const spellCosts: { [key: string]: number } = {
            'attack': 20,
            'defense': 15,
            'buff': 25,
            'debuff': 30,
        };
        return spellCosts[spell] || 0;
    }

    inputSpellSequence(input: string) {
        if (this.spellSequence.length < 7) {
            this.spellSequence.push(input);
        }
    }

    clearSpellSequence() {
        this.spellSequence = [];
    }
}