const formAlumno = document.getElementById('formAlumno');
const listaAlumnos = document.getElementById('listaAlumnos');

// 1. Función para cargar y mostrar alumnos (GET)
function cargarAlumnos() {
    fetch('/api/alumnos')
        .then(res => res.json())
        .then(alumnos => {
            listaAlumnos.innerHTML = ""; // Limpiar lista antes de llenar
            alumnos.forEach(alumno => {
                const li = document.createElement('li');
                li.textContent = alumno.nombre;
                listaAlumnos.appendChild(li);
            });
        });
}

// 2. Evento para guardar un alumno (POST)
formAlumno.addEventListener('submit', (e) => {
    e.preventDefault(); // Evita que la página se recargue

    const nombre = document.getElementById('nombre').value;

    fetch('/api/alumnos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre: nombre })
    })
    .then(res => res.json())
    .then(data => {
        alert(data.mensaje);
        document.getElementById('nombre').value = ""; // Limpiar input
        cargarAlumnos(); // Actualizar la lista automáticamente
    });
});

// Cargar la lista al abrir la página
cargarAlumnos();