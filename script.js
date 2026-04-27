// ELEMENTOS
const inputNombre = document.getElementById("nombre");
const inputCarrera = document.getElementById("carrera");
const selectUniversidad = document.getElementById("universidad");
const selectTipo = document.getElementById("tipo");
const botonGuardar = document.getElementById("guardar");
const contenedorRegistro = document.getElementById("registro");

// PREVIEW
const textoNombre = document.getElementById("nombrePreview");
const textoCarrera = document.getElementById("carreraPreview");
const textoUniversidad = document.getElementById("uniPreview");
const textoTipo = document.getElementById("tipoPreview");
const imagenLogo = document.getElementById("logoPreview");
const tarjeta = document.getElementById("tarjetaPreview");


// ACTUALIZAR VISTA PREVIA
function actualizarVista() {

    textoNombre.textContent = inputNombre.value || "Nombre";
    textoCarrera.textContent = inputCarrera.value || "Carrera";
    textoUniversidad.textContent = selectUniversidad.value.toUpperCase() || "UNIVERSIDAD";
    textoTipo.textContent = selectTipo.value.toUpperCase();

    // color
    tarjeta.className = "tarjeta " + selectTipo.value;

    // logo
    if (selectUniversidad.value === "unsa") {
        imagenLogo.src = "img/unsa.jpg";
    } else if (selectUniversidad.value === "ucsm") {
        imagenLogo.src = "img/ucsm.png";
    } else if (selectUniversidad.value === "ucsp") {
        imagenLogo.src = "img/ucsp.png";
    }
}


// EVENTOS PREVIEW
[inputNombre, inputCarrera].forEach(input => {
    input.addEventListener("input", actualizarVista);
});

[selectUniversidad, selectTipo].forEach(select => {
    select.addEventListener("change", actualizarVista);
});


// CREAR REGISTRO
function guardarParticipante() {

    if (inputNombre.value === "" || inputCarrera.value === "" || selectUniversidad.value === "") {
        alert("Completa todos los campos");
        return;
    }

    // guardar datos
    const datos = {
        nombre: inputNombre.value,
        carrera: inputCarrera.value,
        universidad: selectUniversidad.value,
        tipo: selectTipo.value
    };

    // crear bloque
    const item = document.createElement("div");
    item.className = "itemRegistro " + datos.tipo;
    item.textContent = datos.nombre;

    // Click para ver credencial
    item.addEventListener("click", function () {

        textoNombre.textContent = datos.nombre;
        textoCarrera.textContent = datos.carrera;
        textoUniversidad.textContent = datos.universidad.toUpperCase();
        textoTipo.textContent = datos.tipo.toUpperCase();

        tarjeta.className = "tarjeta " + datos.tipo;

        if (datos.universidad === "unsa") {
            imagenLogo.src = "img/unsa.jpg";
        } else if (datos.universidad === "ucsm") {
            imagenLogo.src = "img/ucsm.png";
        } else if (datos.universidad === "ucsp") {
            imagenLogo.src = "img/ucsp.png";
        }
    });

    // Doble click para eliminar
    item.addEventListener("dblclick", function () {
        if (confirm("¿Eliminar este registro?")) {
            item.remove();
        }
    });

    // agregar a lista
    contenedorRegistro.appendChild(item);

    // limpiar
    inputNombre.value = "";
    inputCarrera.value = "";
    selectUniversidad.value = "";

    actualizarVista();
}


// Botón para guardar 
botonGuardar.addEventListener("click", guardarParticipante);


// Enter para guardar
[inputNombre, inputCarrera].forEach(input => {
    input.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
            guardarParticipante();
        }
    });
});