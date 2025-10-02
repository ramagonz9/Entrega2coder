//constructor
class Tarea {
    constructor(descripcion) {
        this.id = Date.now();
        this.descripcion = descripcion;
        this.completada = false; 
    }
}

//storage
let tareas = JSON.parse(localStorage.getItem('tareas')) || [];

//dom
const formulario = document.getElementById('formulario-tarea');
const inputTarea = document.getElementById('input-tarea');
const listaTareas = document.getElementById('lista-tareas');

document.addEventListener('DOMContentLoaded', renderizarTareas);

// eventos
formulario.addEventListener('submit', agregarTarea);

function agregarTarea(e) {
    e.preventDefault(); 

    const nuevaDescripcion = inputTarea.value.trim();

    if (nuevaDescripcion === '') {
        console.warn('Debe ingresar una descripción válida.');
        return;
    }

    const nuevaTarea = new Tarea(nuevaDescripcion); 
    tareas.push(nuevaTarea);

    guardarEnLocalStorage(); 
    renderizarTareas(); 
    
    inputTarea.value = ''; 
}

//dom y salida
function renderizarTareas() {
    listaTareas.innerHTML = ''; 

    tareas.forEach(tarea => {
        const li = document.createElement('li');
        li.textContent = tarea.descripcion;

        const btnEliminar = document.createElement('button');
        btnEliminar.textContent = 'X';

        btnEliminar.addEventListener('click', () => eliminarTarea(tarea.id)); 

        li.appendChild(btnEliminar);
        listaTareas.appendChild(li); 
    });
}

function guardarEnLocalStorage() {
    localStorage.setItem('tareas', JSON.stringify(tareas)); 
}

/**
 * @param {number} id - el id unico de la tarea a eliminar.
 */
function eliminarTarea(id) {
    tareas = tareas.filter(tarea => tarea.id !== id); 
    
    guardarEnLocalStorage();
    renderizarTareas();
}