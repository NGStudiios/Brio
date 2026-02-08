document.addEventListener('DOMContentLoaded', () => {
    const startBtn = document.getElementById('start-journey');
    const modal = document.getElementById('puppy-setup');
    const puppyForm = document.getElementById('puppy-form');

    // Check if puppy data exists
    const checkPuppyData = () => {
        const puppyData = localStorage.getItem('puppyData');
        if (puppyData) {
            const data = JSON.parse(puppyData);
            displayDashboard(data);
        } else {
            modal.classList.remove('hidden');
        }
    };

    const displayDashboard = (data) => {
        modal.classList.add('hidden');

        // Calculate days
        const birthDate = new Date(data.birthDate);
        const today = new Date();
        const diffTime = Math.abs(today - birthDate);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        // Update UI
        const heroH1 = document.querySelector('.hero h1');
        heroH1.innerHTML = `Bienvenido al mundo, <br><span>${data.name}.</span>`;

        const heroP = document.querySelector('.hero p');
        heroP.innerHTML = `Hoy es tu día <strong>${diffDays}</strong>. Tu aventura como ${data.breed} acaba de comenzar.`;

        // Change button text
        startBtn.textContent = data.name;
    };

    puppyForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('puppy-name').value;
        const breed = document.getElementById('puppy-breed').value;
        const birthDate = document.getElementById('birth-date').value;

        const puppyData = { name, breed, birthDate };
        localStorage.setItem('puppyData', JSON.stringify(puppyData));

        displayDashboard(puppyData);
    });

    // Initial check
    checkPuppyData();

    // Notes Logic
    const addNoteBtn = document.getElementById('add-note');
    const notesContainer = document.getElementById('notes-container');

    const renderNotes = () => {
        const notes = JSON.parse(localStorage.getItem('puppyNotes') || '[]');
        notesContainer.innerHTML = notes.map((note, index) => `
            <div class="note-card">
                <date>${note.date}</date>
                <p>${note.content}</p>
            </div>
        `).join('') || '<p>Aún no hay notas. ¡Comienza a escribir recuerdos!</p>';
    };

    addNoteBtn.addEventListener('click', () => {
        const content = prompt('¿Qué quieres recordar hoy?');
        if (content) {
            const notes = JSON.parse(localStorage.getItem('puppyNotes') || '[]');
            notes.push({ content, date: new Date().toLocaleDateString() });
            localStorage.setItem('puppyNotes', JSON.stringify(notes));
            renderNotes();
        }
    });

    renderNotes();

    // Theory Logic
    const theoryContent = {
        social: {
            title: "La Socialización Temprana",
            text: "Los primeros 3 meses son cruciales. Expón a tu cachorro a diferentes sonidos, personas y entornos de forma positiva."
        },
        health: {
            title: "Cuidado de la Salud",
            text: "Mantén al día el calendario de vacunación y desparasitación. Las visitas regulares al veterinario aseguran una vida larga."
        },
        food: {
            title: "Nutrición Equilibrada",
            text: "Elige un alimento de alta calidad específico para cachorros. Controla las porciones para evitar el sobrepeso."
        }
    };

    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelector('.tab-btn.active').classList.remove('active');
            btn.classList.add('active');
            const data = theoryContent[btn.dataset.tab];
            document.getElementById('theory-display').innerHTML = `
                <div class="content-card">
                    <h3>${data.title}</h3>
                    <p>${data.text}</p>
                </div>
            `;
        });
    });

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});
