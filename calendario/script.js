let tasks = [
    { titulo: "Tarea A", date: "2025-01-30", prioridad: "a", completada: false, fechaCreacion: "29/01/2025" },
    { titulo: "Tarea B", date: "2025-01-30", prioridad: "b", completada: false, fechaCreacion: "29/01/2025" },
    { titulo: "Tarea C", date: "2025-01-30", prioridad: "c", completada: false, fechaCreacion: "29/01/2025" }
];
const COLORES_RGB = [
    "rgb(255, 99, 71)",
    "rgb(60, 179, 113)",
    "rgb(100, 149, 237)",
    "rgb(255, 215, 0)",
    "rgb(148, 0, 211)"
];

function mostrarDatos(tasksList) {

    let tbody = document.getElementById("tBody");
    tbody.innerHTML = "";

    tasksList.forEach((task) => {
        tbody.insertAdjacentHTML("beforeend",
            `<tr>
                <td>${task.titulo}</td>
                <td>${task.date}</td>
                <td>${task.prioridad}</td>
                <td>${task.completada ? "Sí" : "No"}</td>
                <td>${task.fechaCreacion}</td>
                <td>${botonesAction()}</td>
            </tr>`
        );
    });
}

function validateTitulo(){

    let titulo = document.getElementById("titulo");
    titulo.addEventListener("input", (e) => {
        if(titulo.value.length >= 10 && titulo.value.length <= 50){
            titulo.classList.add('is-valid');
            titulo.classList.remove('is-invalid');
        } else {
            titulo.classList.add('is-invalid');
            titulo.classList.remove('is-valid');
            e.preventDefault();
        }
    });
}
function validateVencimineto(){

    let date = document.getElementById("date");
    date.addEventListener("input", (e) => {
        if(isValidoFechaVencimiento()){
            date.classList.add('is-valid');
            date.classList.remove('is-invalid');
        } else {
            date.classList.add('is-invalid');
            date.classList.remove('is-valid');
            e.preventDefault();
        }
    });
}
function validatePrioridad() {

    let prioridad = document.getElementById("prioridad");

    prioridad.addEventListener("input", () => {

        if (prioridad.value !== "seleccione" && prioridad.value !== "") {
            prioridad.classList.add('is-valid');
            prioridad.classList.remove('is-invalid');
        } else {
            prioridad.classList.add('is-invalid');
            prioridad.classList.remove('is-valid');
        }

    });
}

function botonesAction() {
    return `
        <button class="btn btn-sm btn-primary editar">Editar</button>
        <button class="btn btn-sm btn-danger eliminar">Eliminar</button>
        <button class="btn btn-sm btn-success completar">Completar</button>
    `;
}

function isValidoTitulo(){
    let titulo = document.getElementById("titulo").value.length;
    return titulo >= 10 && titulo <= 50;
}

function isValidoFechaVencimiento(){
    let fecha = document.getElementById("date").value;

    if (!fecha) return false;

    let fechaNacimiento = new Date(fecha);
    let fechaActual = new Date();

    fechaActual.setHours(0,0,0,0);
    fechaNacimiento.setHours(0,0,0,0);

    return fechaNacimiento > fechaActual;
}

function isValidoPrioridad(){
    let prioridad = document.getElementById("prioridad").value;
    return prioridad !== "seleccione";
}

function crearTask() {
    let btnCreate = document.getElementById("crear");
    let mensajeError = document.getElementById("datosIncorrectos");

    btnCreate.addEventListener("click", () => {
        mensajeError.innerText = "";
        if (!isValidoTitulo() || !isValidoFechaVencimiento() || !isValidoPrioridad()) {

            mensajeError.textContent = "Datos inválidos";
            mensajeError.style.color = "red";
            return;
        }

        let newTask = {
            titulo: document.getElementById("titulo").value,
            date: document.getElementById("date").value,
            prioridad: document.getElementById("prioridad").value,
            completada: false,
            fechaCreacion: new Date().toLocaleDateString()
        };

        tasks = [...tasks, newTask];

        mostrarDatos(tasks);
        filasEstilo();
    });
}

function resetarValues(){
    let inputs = document.querySelectorAll("input");
    let btnReset = document.getElementById("resetear");

    btnReset.addEventListener("click", () => {
        inputs.forEach(input => input.value ="");

    });

}

function mostrarDatosConsola(tasksList){

    let btnConsola = document.getElementById("consola");

    btnConsola.addEventListener("click", () => {
        tasksList.forEach(task => {
            console.log("──────────────");
            console.log("Título:", task.titulo);
            console.log("Fecha vencimiento:", task.date);
            console.log("Prioridad:", task.prioridad);
            console.log("Completada:", task.completada ? "Sí" : "No");
            console.log("Fecha creación:", task.fechaCreacion);
        });
        console.log("──────────────");
    });

}

function editarTask(){
    let btnsEditar = document.querySelectorAll(".editar"); // ← hay muchos botones
    let titulo = document.getElementById("titulo");
    let date = document.getElementById("date");
    let prioridad = document.getElementById("prioridad");

    btnsEditar.forEach(btnEditar => {
        btnEditar.addEventListener("click", function(e) {

            let tr = e.target.closest("tr");
            let tds = tr.querySelectorAll("td");

            titulo.value = tds[0].textContent.trim();
            date.value = tds[1].textContent.trim();
            prioridad.value = tds[2].textContent.trim();
        });
    });
}
/*function editarTask() {
    let tbody = document.getElementById("tBody");
    let titulo = document.getElementById("titulo");
    let date = document.getElementById("date");
    let prioridad = document.getElementById("prioridad");

    tbody.addEventListener("click", function(e) {
        if (e.target.classList.contains("editar")) {
            let tr = e.target.closest("tr");
            let tds = tr.querySelectorAll("td");

            // Colocamos los valores de la fila en los inputs
            titulo.value = tds[0].textContent.trim();
            date.value = tds[1].textContent.trim();
            prioridad.value = tds[2].textContent.trim();

            // Guardar índice o referencia si quieres actualizar luego
            tbody.dataset.editingIndex = Array.from(tbody.rows).indexOf(tr);
        }
    });
}
*/
function eliminarTask() {
    let tbody = document.getElementById("tBody");

    tbody.addEventListener("click", function(e){
        if(e.target.classList.contains("eliminar")){
            let tr = e.target.closest("tr");

            console.log(tr)
            let index = Array.from(tbody.rows).indexOf(tr);

            if (index > -1) {
                tasks.splice(index, 1);
            }
            tr.remove();
            console.log("Fila eliminada. Array actualizado:", tasks);
        }
    });
}

function completarTask(){
    let tbody = document.getElementById("tBody");

    tbody.addEventListener("click", function(e){
        if(e.target.classList.contains("completar")){
            let tr = e.target.closest("tr");

            tr.style.backgroundColor = "green";

            // Desactivar todos los botones de esa fila
            let botones = tr.querySelectorAll("button");
            botones.forEach(btn => btn.disabled = true);

            // Opcional: actualizar la propiedad completada en el objeto tasks
            let index = Array.from(tbody.rows).indexOf(tr);
            if(tasks[index]) tasks[index].completada = true;

            console.log("Tarea completada:", tasks[index]);
        }
    });
}

function filasEstilo(){

    const filas = document.querySelectorAll("table tbody tr");

    filas.forEach((fila, index) => {
        const color = COLORES_RGB[index];
        fila.querySelectorAll("td").forEach(td => {
            td.style.backgroundColor = color;
        });
    });

}

document.addEventListener("DOMContentLoaded", () => {

    mostrarDatos(tasks);
    crearTask();
    //validacioens
    validateTitulo();
    validateVencimineto();
    validatePrioridad();
    //Reset
    resetarValues();
    //Mostrar en consola
    mostrarDatosConsola(tasks);
    //Editar
    editarTask();
    //Elimiinar
    eliminarTask();

    //Completar
    completarTask();
    //Color de fondo tabla
    filasEstilo();
});
