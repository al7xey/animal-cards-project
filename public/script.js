const container = document.getElementById('cards-container');
const form = document.getElementById('addForm');

// Функция загрузки данных
async function loadAnimals() {
    const res = await fetch('/api/animals');
    const animals = await res.json();
    
    container.innerHTML = '';
    animals.forEach(animal => {
        const card = document.createElement('div');
        card.className = `card species-${animal.species.toLowerCase()}`;

        const h3 = document.createElement('h3');
        h3.textContent = animal.name + ' ';
        const small = document.createElement('small');
        small.textContent = animal.species;
        h3.appendChild(small);

        const p = document.createElement('p');
        p.textContent = animal.description;

        card.appendChild(h3);
        card.appendChild(p);
        container.appendChild(card);
    });
}

// Обработка отправки формы
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const species = document.getElementById('species').value;
    const description = document.getElementById('description').value;

    await fetch('/api/animals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, species, description })
    });

    form.reset();
    loadAnimals();
});

// Загрузка при старте
loadAnimals();