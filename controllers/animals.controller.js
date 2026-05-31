// Имитация базы данных
let animals = [
    { id: 1, name: "Рыжий", species: "cat", description: "Любит спать на солнце" },
    { id: 2, name: "Бобик", species: "dog", description: "Очень активный и громкий" },
    { id: 3, name: "Кеша", species: "parrot", description: "Умеет говорить 'Привет'" }
];

let nextId = 4;

const MAX_FIELD_LENGTH = 200;

// Получить всех животных (с поддержкой фильтрации через req.query)
exports.getAllAnimals = (req, res) => {
    // Работа с query-параметрами (например: /api/animals?species=cat)
    const { species } = req.query;
    
    if (species) {
        const filtered = animals.filter(a => a.species === species);
        return res.json(filtered);
    }
    
    res.json(animals);
};

// Получить одно животное по ID (работа с req.params)
exports.getAnimalById = (req, res) => {
    const id = parseInt(req.params.id);
    const animal = animals.find(a => a.id === id);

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

    if (typeof name !== 'string' || typeof species !== 'string') {
        return res.status(400).json({ message: "Поля 'name' и 'species' должны быть строками" });
    }

    if (description !== undefined && typeof description !== 'string') {
        return res.status(400).json({ message: "Поле 'description' должно быть строкой" });
    }

    if (name.length > MAX_FIELD_LENGTH || species.length > MAX_FIELD_LENGTH) {
        return res.status(400).json({ message: `Длина полей не должна превышать ${MAX_FIELD_LENGTH} символов` });
    }

    if (description && description.length > MAX_FIELD_LENGTH) {
        return res.status(400).json({ message: `Длина описания не должна превышать ${MAX_FIELD_LENGTH} символов` });
    }

    const sanitize = (str) => str.replace(/[<>&"'/]/g, (ch) => ({
        '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&#x27;', '/': '&#x2F;'
    })[ch]);

    const newAnimal = {
        id: nextId++,
        name: sanitize(name.trim()),
        species: sanitize(species.trim()),
        description: description ? sanitize(description.trim()) : "Описание отсутствует"
    };

    animals.push(newAnimal);
    res.status(201).json(newAnimal);
};