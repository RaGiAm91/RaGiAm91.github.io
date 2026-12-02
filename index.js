
const toggleButton = document.querySelector('#darkModeToggle');

const btinicio = document.querySelector('#btn-inicio');
const btdocumentos = document.querySelector('#btn-documentos');
const btproyectos = document.querySelector('#btn-proyectos');

const todosButton = document.querySelector('#todos');
const javaButton = document.querySelector('#java');
const laravelButton = document.querySelector('#laravel');
const openButton = document.querySelector('#opencode');

const body = document.body;
const contenedor = document.getElementById('contenedor-proyectos');

let proyectos = {};

// MODO OSCURO

toggleButton.addEventListener('click', () => {

    body.classList.toggle('dark-mode');

    if (body.classList.contains('dark-mode')) {

        toggleButton.textContent = 'Modo Diurno';

        toggleButton.classList.remove('btn-dark');
        btinicio.classList.remove('btn-dark');
        btdocumentos.classList.remove('btn-dark');
        btproyectos.classList.remove('btn-dark');
        todosButton.classList.remove('btn-dark');
        javaButton.classList.remove('btn-dark');
        laravelButton.classList.remove('btn-dark');
        openButton.classList.remove('btn-dark');

        toggleButton.classList.add('btn-light');
        btinicio.classList.add('btn-light');
        btdocumentos.classList.add('btn-light');
        btproyectos.classList.add('btn-light');
        todosButton.classList.add('btn-light');
        javaButton.classList.add('btn-light');
        laravelButton.classList.add('btn-light');
        openButton.classList.add('btn-light');

    } else {

        toggleButton.textContent = 'Modo Oscuro';

        toggleButton.classList.remove('btn-light');
        btinicio.classList.remove('btn-light');
        btdocumentos.classList.remove('btn-light');
        btproyectos.classList.remove('btn-light');
        todosButton.classList.remove('btn-light');
        javaButton.classList.remove('btn-light');
        laravelButton.classList.remove('btn-light');
        openButton.classList.remove('btn-light');

        toggleButton.classList.add('btn-dark');
        btinicio.classList.add('btn-dark');
        btdocumentos.classList.add('btn-dark');
        btproyectos.classList.add('btn-dark');
        todosButton.classList.add('btn-dark');
        javaButton.classList.add('btn-dark');
        laravelButton.classList.add('btn-dark');
        openButton.classList.add('btn-dark');

    }

    body.style.transition = 'background-color 0.6s, color 0.6s';

});

// CARGAR JSON

fetch('proyectos.json')
    .then(response => response.json())
    .then(data => {

        proyectos = data.proyectos;

        mostrarTodos();

    })
    .catch(error => console.log('ERROR:', error));

// BOTÓN TODOS

todosButton.addEventListener('click', () => {

    mostrarTodos();

});

// BOTÓN JAVA

javaButton.addEventListener('click', () => {

    contenedor.innerHTML = '';

    mostrarProyectos(proyectos.java);

});


// BOTÓN LARAVEL

laravelButton.addEventListener('click', () => {

    contenedor.innerHTML = '';

    mostrarProyectos(proyectos.laravel);

});


// BOTÓN OPENCODE

openButton.addEventListener('click', () => {

    contenedor.innerHTML = '';

    mostrarProyectos(proyectos.opencode);

});


// MOSTRAR TODOS

function mostrarTodos() {

    contenedor.innerHTML = '';

    mostrarProyectos(proyectos.java);
    mostrarProyectos(proyectos.laravel);
    mostrarProyectos(proyectos.opencode);

}


// MOSTRAR PROYECTOS

function mostrarProyectos(lista) {

    lista.forEach(proyecto => {

        crearCard(proyecto);

    });

}


// CREAR TARJETA

function crearCard(c) {

    // COLUMNA

    const card = document.createElement('div');

    card.classList.add(
        'col-md-6',
        'col-lg-4',
        'mb-4'
    );

    // TARJETA

    const cardInterna = document.createElement('div');

    cardInterna.classList.add(
        'card',
        'h-100'
    );

    // IMAGEN

    const img = document.createElement('img');

    img.src = c.imagen;
    img.alt = c.titulo;

    img.classList.add('card-img-top');

    // CUERPO

    const cuerpo = document.createElement('div');

    cuerpo.classList.add('card-body');

    // TÍTULO

    const titulo = document.createElement('h5');

    titulo.classList.add('card-title');
    titulo.textContent = c.titulo;

    // TECNOLOGÍAS

    const tecnologias = document.createElement('p');

    tecnologias.classList.add('card-text');
    tecnologias.textContent = c.tecnologias.join(', ');

    // DESCRIPCIÓN

    const desc = document.createElement('p');

    desc.classList.add('card-text');
    desc.textContent = c.descripcion;

    // AÑADIR TEXTO

    cuerpo.appendChild(titulo);
    cuerpo.appendChild(tecnologias);
    cuerpo.appendChild(desc);

    // GITHUB

    if (c.github !== null) {

        const github = document.createElement('a');

        github.classList.add(
            'btn',
            'btn-secondary'
        );

        github.href = c.github;
        github.target = '_blank';

        const icono = document.createElement('img');

        icono.src = 'github-icon.png';
        icono.alt = 'GitHub';

        github.appendChild(icono);

        cuerpo.appendChild(github);

    }

    // MONTAR TARJETA

    cardInterna.appendChild(img);
    cardInterna.appendChild(cuerpo);

    card.appendChild(cardInterna);

    contenedor.appendChild(card);

}
