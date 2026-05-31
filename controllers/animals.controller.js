// Имитация базы данных
let animals = [
    { id: 1, name: "Рыжий", species: "cat", description: "Любит спать на солнце" },
    { id: 2, name: "Бобик", species: "dog", description: "Очень активный и громкий" },
    { id: 3, name: "Кеша", species: "parrot", description: "Умеет говорить 'Привет'" }
];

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
    const id = parseInt(req.params.id, 10);

    if (isNaN(id)) {
        return res.status(400).json({ message: "ID должен быть числом" });
    }

    const animal = animals.find(a => a.id === id);

    if (!animal) {
        return res.status(404).json({ message: "Животное не найдено" });
    }

    res.json(animal);
};

// Создать новую карточку (работа с req.body)
exports.createAnimal = (req, res) => {
    const { name, species, description } = req.body;

    if (!name || typeof name !== 'string' || !name.trim()) {
        return res.status(400).json({ message: "Поле 'name' обязательно и должно быть непустой строкой" });
    }

    if (!species || typeof species !== 'string' || !species.trim()) {
        return res.status(400).json({ message: "Поле 'species' обязательно и должно быть непустой строкой" });
    }

    if (description !== undefined && typeof description !== 'string') {
        return res.status(400).json({ message: "Поле 'description' должно быть строкой" });
    }

    const maxId = animals.length > 0 ? Math.max(...animals.map(a => a.id)) : 0;

    const newAnimal = {
        id: maxId + 1,
        name,
        species,
        description: description || "Описание отсутствует"
    };

    animals.push(newAnimal);
    res.status(201).json(newAnimal);
};

// Удалить животное по ID
exports.deleteAnimal = (req, res) => {
    const id = parseInt(req.params.id, 10);

    if (isNaN(id)) {
        return res.status(400).json({ message: "ID должен быть числом" });
    }

    const index = animals.findIndex(a => a.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Животное не найдено" });
    }

    animals.splice(index, 1);
    res.status(204).send();
};