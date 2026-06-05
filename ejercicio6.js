const users = [
    { nombre: "Ana García", rol: "Desarrolladora Frontend", biografia: "Apasionada por crear interfaces intuitivas y accesibles." },
    { nombre: "Carlos Ruiz", rol: "Ingeniero de Datos", biografia: "Especialista en pipelines de datos y arquitectura cloud." },
    { nombre: "María López", rol: "Diseñadora UX/UI", biografia: "Enfocada en la experiencia del usuario y el diseño centrado en las personas." },
    { nombre: "Juan Pérez", rol: "Desarrollador Backend", biografia: "Experto en Node.js, bases de datos y APIs REST." },
    { nombre: "Laura Sánchez", rol: "Scrum Master", biografia: "Facilitadora de equipos ágiles y mejora continua." }
];

const container = document.getElementById('cardsContainer');
users.forEach(user => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
        <h3>${user.nombre}</h3>
        <div class="role">${user.rol}</div>
        <p>${user.biografia}</p>
    `;
    container.appendChild(card);
});
