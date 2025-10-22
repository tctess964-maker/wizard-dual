export const KEY_CODES = {
    UP: 38,
    DOWN: 40,
    LEFT: 37,
    RIGHT: 39,
};

export const SPELL_COSTS = {
    ATTACK: {
        3: 10,
        4: 15,
        5: 20,
        6: 30,
        7: 50,
    },
    DEFENSE: {
        3: 8,
        4: 12,
        5: 18,
        6: 25,
        7: 40,
    },
    BUFF: {
        3: 5,
        4: 10,
        5: 15,
        6: 25,
        7: 35,
    },
    DEBUFF: {
        3: 6,
        4: 11,
        5: 16,
        6: 22,
        7: 33,
    },
};

export const MANA_REGEN_RATE = 1; // Mana regenerated per second
export const MAX_MANA = 100; // Maximum mana a wizard can have
export const INITIAL_HEALTH = 100; // Initial health for both player and NPC
export const SPELL_INPUT_LENGTH = {
    MIN: 3,
    MAX: 7,
};