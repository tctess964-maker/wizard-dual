export function applyBuff(target, buff) {
    target.stats[buff.stat] += buff.amount;
    target.activeBuffs.push(buff);
}

export function removeBuff(target, buff) {
    target.stats[buff.stat] -= buff.amount;
    target.activeBuffs = target.activeBuffs.filter(activeBuff => activeBuff !== buff);
}

export function applyDebuff(target, debuff) {
    target.stats[debuff.stat] -= debuff.amount;
    target.activeDebuffs.push(debuff);
}

export function removeDebuff(target, debuff) {
    target.stats[debuff.stat] += debuff.amount;
    target.activeDebuffs = target.activeDebuffs.filter(activeDebuff => activeDebuff !== debuff);
}

export function dealDamage(target, amount) {
    target.health -= amount;
    if (target.health < 0) {
        target.health = 0;
    }
}

export function heal(target, amount) {
    target.health += amount;
    if (target.health > target.maxHealth) {
        target.health = target.maxHealth;
    }
}