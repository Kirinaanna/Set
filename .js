class Character {
    constructor(name, type, health, level, attack, defence) {
        this.name = name;
        this.type = type;
        this.health = health;
        this.level = level;
        this.attack = attack;
        this.defence = defence;
    }
}

class Team {
    constructor() {
        this.members = new Set();
    }

    add(character) {
        if (this.members.has(character)) {
            throw new Error('Персонаж уже существует в команде');
        }
        this.members.add(character);
    }

    addAll(...characters) {
        characters.forEach(character => {
            this.members.add(character);
        });
    }

    toArray() {
        return Array.from(this.members);
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Character, Team };
}