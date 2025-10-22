export class Mana {
    private currentMana: number;
    private maxMana: number;
    private manaRegenRate: number;
    private manaRegenInterval: number;
    private regenTimer: NodeJS.Timeout | null;

    constructor(maxMana: number, manaRegenRate: number) {
        this.maxMana = maxMana;
        this.currentMana = maxMana;
        this.manaRegenRate = manaRegenRate;
        this.manaRegenInterval = 1000; // Regenerate mana every second
        this.regenTimer = null;
        this.startManaRegen();
    }

    private startManaRegen() {
        this.regenTimer = setInterval(() => {
            this.regenerateMana();
        }, this.manaRegenInterval);
    }

    private regenerateMana() {
        if (this.currentMana < this.maxMana) {
            this.currentMana = Math.min(this.currentMana + this.manaRegenRate, this.maxMana);
        }
    }

    public consumeMana(amount: number): boolean {
        if (amount <= this.currentMana) {
            this.currentMana -= amount;
            return true;
        }
        return false;
    }

    public getCurrentMana(): number {
        return this.currentMana;
    }

    public getMaxMana(): number {
        return this.maxMana;
    }

    public stopManaRegen() {
        if (this.regenTimer) {
            clearInterval(this.regenTimer);
            this.regenTimer = null;
        }
    }
}