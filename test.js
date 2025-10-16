// Импортируем классы из основного файла
const { Character, Team } = require('./.js');

// Простая система тестирования
class TestRunner {
    constructor() {
        this.tests = [];
        this.passed = 0;
        this.failed = 0;
    }

    test(name, testFunction) {
        this.tests.push({ name, testFunction });
    }

    run() {
        console.log('Запуск тестов...\n');

        this.tests.forEach(({ name, testFunction }) => {
            try {
                testFunction();
                console.log(`✅ ${name}`);
                this.passed++;
            } catch (error) {
                console.log(`❌ ${name}: ${error.message}`);
                this.failed++;
            }
        });

        console.log(`\nРезультаты: ${this.passed} прошли, ${this.failed} провалились`);
        console.log(`Покрытие: ${((this.passed / (this.passed + this.failed)) * 100).toFixed(1)}%`);
    }
}

const runner = new TestRunner();

// Тесты для класса Character
runner.test('Character: создание персонажа с корректными параметрами', () => {
    const character = new Character('Иван', 'Воин', 100, 1, 25, 25);

    if (character.name !== 'Иван') throw new Error('Некорректное имя');
    if (character.type !== 'Воин') throw new Error('Некорректный тип');
    if (character.health !== 100) throw new Error('Некорректное здоровье');
    if (character.level !== 1) throw new Error('Некорректный уровень');
    if (character.attack !== 25) throw new Error('Некорректная атака');
    if (character.defence !== 25) throw new Error('Некорректная защита');
});

runner.test('Character: создание персонажа с разными параметрами', () => {
    const character = new Character('Мария', 'Маг', 80, 5, 30, 15);

    if (character.name !== 'Мария') throw new Error('Некорректное имя');
    if (character.type !== 'Маг') throw new Error('Некорректный тип');
    if (character.health !== 80) throw new Error('Некорректное здоровье');
    if (character.level !== 5) throw new Error('Некорректный уровень');
    if (character.attack !== 30) throw new Error('Некорректная атака');
    if (character.defence !== 15) throw new Error('Некорректная защита');
});

// Тесты для класса Team
runner.test('Team: создание пустой команды', () => {
    const team = new Team();

    if (!(team.members instanceof Set)) throw new Error('members должен быть Set');
    if (team.members.size !== 0) throw new Error('Команда должна быть пустой');
});

runner.test('Team: добавление одного персонажа', () => {
    const team = new Team();
    const character = new Character('Иван', 'Воин', 100, 1, 25, 25);

    team.add(character);

    if (team.members.size !== 1) throw new Error('Должен быть один персонаж в команде');
    if (!team.members.has(character)) throw new Error('Персонаж должен быть в команде');
});

runner.test('Team: попытка добавить дублирующегося персонажа должна генерировать ошибку', () => {
    const team = new Team();
    const character = new Character('Иван', 'Воин', 100, 1, 25, 25);

    team.add(character);

    let errorThrown = false;
    try {
        team.add(character);
    } catch (error) {
        if (error.message === 'Персонаж уже существует в команде') {
            errorThrown = true;
        }
    }

    if (!errorThrown) throw new Error('Должна была быть выброшена ошибка о дублировании');
    if (team.members.size !== 1) throw new Error('Размер команды не должен измениться');
});

runner.test('Team: добавление нескольких персонажей через addAll', () => {
    const team = new Team();
    const char1 = new Character('Иван', 'Воин', 100, 1, 25, 25);
    const char2 = new Character('Мария', 'Маг', 80, 5, 30, 15);
    const char3 = new Character('Петр', 'Лучник', 90, 3, 20, 20);

    team.addAll(char1, char2, char3);

    if (team.members.size !== 3) throw new Error('Должно быть 3 персонажа в команде');
    if (!team.members.has(char1)) throw new Error('char1 должен быть в команде');
    if (!team.members.has(char2)) throw new Error('char2 должен быть в команде');
    if (!team.members.has(char3)) throw new Error('char3 должен быть в команде');
});

runner.test('Team: addAll с дублирующимися персонажами не должен генерировать ошибку', () => {
    const team = new Team();
    const char1 = new Character('Иван', 'Воин', 100, 1, 25, 25);
    const char2 = new Character('Мария', 'Маг', 80, 5, 30, 15);

    // Добавляем char1 дважды
    team.addAll(char1, char2, char1);

    if (team.members.size !== 2) throw new Error('Должно быть 2 уникальных персонажа');
    if (!team.members.has(char1)) throw new Error('char1 должен быть в команде');
    if (!team.members.has(char2)) throw new Error('char2 должен быть в команде');
});

runner.test('Team: addAll с пустым списком персонажей', () => {
    const team = new Team();

    team.addAll();

    if (team.members.size !== 0) throw new Error('Команда должна остаться пустой');
});

runner.test('Team: addAll с одним персонажем', () => {
    const team = new Team();
    const character = new Character('Иван', 'Воин', 100, 1, 25, 25);

    team.addAll(character);

    if (team.members.size !== 1) throw new Error('Должен быть один персонаж в команде');
    if (!team.members.has(character)) throw new Error('Персонаж должен быть в команде');
});

runner.test('Team: конвертация в массив пустой команды', () => {
    const team = new Team();
    const array = team.toArray();

    if (!Array.isArray(array)) throw new Error('Результат должен быть массивом');
    if (array.length !== 0) throw new Error('Массив должен быть пустым');
});

runner.test('Team: конвертация в массив команды с персонажами', () => {
    const team = new Team();
    const char1 = new Character('Иван', 'Воин', 100, 1, 25, 25);
    const char2 = new Character('Мария', 'Маг', 80, 5, 30, 15);

    team.add(char1);
    team.add(char2);

    const array = team.toArray();

    if (!Array.isArray(array)) throw new Error('Результат должен быть массивом');
    if (array.length !== 2) throw new Error('Массив должен содержать 2 элемента');
    if (!array.includes(char1)) throw new Error('char1 должен быть в массиве');
    if (!array.includes(char2)) throw new Error('char2 должен быть в массиве');
});

runner.test('Team: конвертация в массив сохраняет уникальность', () => {
    const team = new Team();
    const char1 = new Character('Иван', 'Воин', 100, 1, 25, 25);
    const char2 = new Character('Мария', 'Маг', 80, 5, 30, 15);

    team.addAll(char1, char2, char1); // char1 добавляется дважды

    const array = team.toArray();

    if (array.length !== 2) throw new Error('Массив должен содержать 2 уникальных элемента');

    const char1Count = array.filter(char => char === char1).length;
    if (char1Count !== 1) throw new Error('char1 должен встречаться в массиве только один раз');
});

runner.test('Team: интеграционный тест - полный цикл работы', () => {
    const team = new Team();
    const char1 = new Character('Иван', 'Воин', 100, 1, 25, 25);
    const char2 = new Character('Мария', 'Маг', 80, 5, 30, 15);
    const char3 = new Character('Петр', 'Лучник', 90, 3, 20, 20);

    // Добавляем первого персонажа
    team.add(char1);

    // Добавляем остальных через addAll
    team.addAll(char2, char3);

    // Конвертируем в массив
    const array = team.toArray();

    // Проверяем результат
    if (array.length !== 3) throw new Error('Должно быть 3 персонажа');
    if (!array.includes(char1)) throw new Error('char1 должен быть в массиве');
    if (!array.includes(char2)) throw new Error('char2 должен быть в массиве');
    if (!array.includes(char3)) throw new Error('char3 должен быть в массиве');

    // Проверяем, что попытка добавить существующего персонажа вызывает ошибку
    let errorThrown = false;
    try {
        team.add(char1);
    } catch (error) {
        if (error.message === 'Персонаж уже существует в команде') {
            errorThrown = true;
        }
    }

    if (!errorThrown) throw new Error('Должна была быть выброшена ошибка о дублировании');
});

// Запускаем тесты
runner.run();
