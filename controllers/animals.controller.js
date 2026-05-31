// Имитация базы данных
let animals = [
    { id: 1, name: "Рыжий", species: "cat", description: "Любит спать на солнце" },
    { id: 2, name: "Бобик", species: "dog", description: "Очень активный и громкий" },
    { id: 3, name: "Кеша", species: "parrot", description: "Умеет говорить 'Привет'" }
];

// --- Индексы ---
//
// `id` — используется для поиска по конкретному ID (getAnimalById, DELETE /:id).
// Без индекса: Array.find() — O(n).
// С индексом (Map): прямой доступ — O(1).
const idIndex = new Map(animals.map(a => [a.id, a]));

// `species` — используется для фильтрации (?species=cat) в getAllAnimals.
// Без индекса: Array.filter() — O(n) на каждый запрос.
// С индексом (Map<species, animal[]>): доступ к готовой группе — O(1).
const speciesIndex = new Map();
animals.forEach(a => {
    if (!speciesIndex.has(a.species)) speciesIndex.set(a.species, []);
    speciesIndex.get(a.species).push(a);
});

// `name` — индекс НЕ нужен: поле не участвует ни в фильтрации, ни в сортировке,
// ни в соединении данных; используется только для отображения.
//
// `description` — индекс НЕ нужен: по аналогии с name — используется только
// для вывода на карточке и не является критерием поиска.

// Получить всех животных (с поддержкой фильтрации через req.query)
exports.getAllAnimals = (req, res) => {
    // Работа с query-параметрами (например: /api/animals?species=cat)
    const { species } = req.query;
    
    if (species) {
        // O(1) благодаря speciesIndex вместо O(n) при Array.filter()
        return res.json(speciesIndex.get(species) || []);
    }
    
    res.json(animals);
};

// Получить одно животное по ID (работа с req.params)
exports.getAnimalById = (req, res) => {
    const id = parseInt(req.params.id);
    // O(1) благодаря idIndex вместо O(n) при Array.find()
    const animal = idIndex.get(id);

    if (!animal) {
        return res.status(404).json({ message: "Животное не найдено" });
    }

    res.json(animal);
};

// Создать новую карточку (работа с req.body)
exports.createAnimal = (req, res) => {
    const { name, species, description } = req.body;

    if (!name || !species) {
        return res.status(400).json({ message: "Поля 'name' и 'species' обязательны" });
    }

    const newAnimal = {
        id: animals.length + 1,
        name,
        species,
        description: description || "Описание отсутствует"
    };

    animals.push(newAnimal);

    // Синхронизация индексов при добавлении нового элемента
    idIndex.set(newAnimal.id, newAnimal);
    if (!speciesIndex.has(newAnimal.species)) speciesIndex.set(newAnimal.species, []);
    speciesIndex.get(newAnimal.species).push(newAnimal);

    res.status(201).json(newAnimal);
};