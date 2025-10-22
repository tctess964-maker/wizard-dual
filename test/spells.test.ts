import { AttackSpell } from '../src/spells/attack';
import { DefenseSpell } from '../src/spells/defense';
import { BuffSpell } from '../src/spells/buff';
import { DebuffSpell } from '../src/spells/debuff';

describe('Spell Tests', () => {
    let attackSpell: AttackSpell;
    let defenseSpell: DefenseSpell;
    let buffSpell: BuffSpell;
    let debuffSpell: DebuffSpell;

    beforeEach(() => {
        attackSpell = new AttackSpell();
        defenseSpell = new DefenseSpell();
        buffSpell = new BuffSpell();
        debuffSpell = new DebuffSpell();
    });

    test('AttackSpell should deal damage', () => {
        const initialHealth = 100;
        const damage = attackSpell.cast();
        expect(damage).toBeGreaterThan(0);
    });

    test('DefenseSpell should reduce damage taken', () => {
        const initialDefense = defenseSpell.getDefense();
        expect(initialDefense).toBeGreaterThan(0);
    });

    test('BuffSpell should increase player stats', () => {
        const initialStats = { attack: 10, defense: 5 };
        const buffedStats = buffSpell.apply(initialStats);
        expect(buffedStats.attack).toBeGreaterThan(initialStats.attack);
        expect(buffedStats.defense).toBeGreaterThan(initialStats.defense);
    });

    test('DebuffSpell should decrease enemy stats', () => {
        const enemyStats = { attack: 10, defense: 5 };
        const debuffedStats = debuffSpell.apply(enemyStats);
        expect(debuffedStats.attack).toBeLessThan(enemyStats.attack);
        expect(debuffedStats.defense).toBeLessThan(enemyStats.defense);
    });
});