function mostrarPrestamo() {
    document.getElementById("formPrestamo").style.display = "block";
}

function cerrarPrestamo() {
    document.getElementById("formPrestamo").style.display = "none";
}

const equipos = [
    { id: "CLE-001", nombre: "Adaptador", modelo: "Steren HDMI a VGA" },
    { id: "CLE-002", nombre: "Adaptador", modelo: "Steren HDMI a VGA" },
    { id: "CLE-003", nombre: "Adaptador", modelo: "Steren HDMI a VGA" },
    { id: "CLE-004", nombre: "Adaptador", modelo: "Steren HDMI a VGA" },

    { id: "CLE-005", nombre: "Audifono", modelo: "Logitech" },
    { id: "CLE-006", nombre: "Audifono", modelo: "Logitech" },
    { id: "CLE-007", nombre: "Audifono", modelo: "Logitech" },
    { id: "CLE-008", nombre: "Audifono", modelo: "Logitech" },
    { id: "CLE-009", nombre: "Audifono", modelo: "Logitech" },
    { id: "CLE-010", nombre: "Audifono", modelo: "Logitech" },
    { id: "CLE-011", nombre: "Audifono", modelo: "Logitech" },
    { id: "CLE-012", nombre: "Audifono", modelo: "Logitech" },
    { id: "CLE-013", nombre: "Audifono", modelo: "Logitech" },
    { id: "CLE-014", nombre: "Audifono", modelo: "Logitech" },
    { id: "CLE-015", nombre: "Audifono", modelo: "Logitech" },
    { id: "CLE-016", nombre: "Audifono", modelo: "Logitech" },
    { id: "CLE-017", nombre: "Audifono", modelo: "Logitech" },
    { id: "CLE-018", nombre: "Audifono", modelo: "Logitech" },
    { id: "CLE-019", nombre: "Audifono", modelo: "Logitech" },
    { id: "CLE-020", nombre: "Audifono", modelo: "Logitech" },
    { id: "CLE-021", nombre: "Audifono", modelo: "Logitech" },
    { id: "CLE-022", nombre: "Audifono", modelo: "Logitech" },
    { id: "CLE-023", nombre: "Audifono", modelo: "Logitech" },
    { id: "CLE-024", nombre: "Audifono", modelo: "Logitech" },
    { id: "CLE-025", nombre: "Audifono", modelo: "Logitech" },

    { id: "CLE-026", nombre: "Audifono", modelo: "Steren" },
    { id: "CLE-027", nombre: "Audifono", modelo: "Steren" },
    { id: "CLE-028", nombre: "Audifono", modelo: "Steren" },
    { id: "CLE-029", nombre: "Audifono", modelo: "Steren" },
    { id: "CLE-030", nombre: "Audifono", modelo: "Steren" },
    { id: "CLE-031", nombre: "Audifono", modelo: "Steren" },
    { id: "CLE-032", nombre: "Audifono", modelo: "Steren" },
    { id: "CLE-033", nombre: "Audifono", modelo: "Steren" },
    { id: "CLE-034", nombre: "Audifono", modelo: "Steren" },
    { id: "CLE-035", nombre: "Audifono", modelo: "Steren" },
    { id: "CLE-036", nombre: "Audifono", modelo: "Steren" },
    { id: "CLE-037", nombre: "Audifono", modelo: "Steren" },
    { id: "CLE-038", nombre: "Audifono", modelo: "Steren" },
    { id: "CLE-039", nombre: "Audifono", modelo: "Steren" },
    { id: "CLE-040", nombre: "Audifono", modelo: "Steren" },
    { id: "CLE-041", nombre: "Audifono", modelo: "Steren" },
    { id: "CLE-042", nombre: "Audifono", modelo: "Steren" },
    { id: "CLE-043", nombre: "Audifono", modelo: "Steren" },
    { id: "CLE-044", nombre: "Audifono", modelo: "Steren" },
    { id: "CLE-045", nombre: "Audifono", modelo: "Steren" },
    { id: "CLE-046", nombre: "Audifono", modelo: "Steren" },
    { id: "CLE-047", nombre: "Audifono", modelo: "Steren" },
    { id: "CLE-048", nombre: "Audifono", modelo: "Steren" },
    { id: "CLE-049", nombre: "Audifono", modelo: "Steren" },
    { id: "CLE-050", nombre: "Audifono", modelo: "Steren" },
    { id: "CLE-051", nombre: "Audifono", modelo: "Steren" },
    { id: "CLE-052", nombre: "Audifono", modelo: "Steren" },
    { id: "CLE-053", nombre: "Audifono", modelo: "Steren" },
    { id: "CLE-054", nombre: "Audifono", modelo: "Steren" },
    { id: "CLE-055", nombre: "Audifono", modelo: "Steren" },

    { id: "CLE-056", nombre: "Bocina", modelo: "gio" },
    { id: "CLE-057", nombre: "Bocina", modelo: "gio" },
    { id: "CLE-058", nombre: "Bocina", modelo: "gio" },
    { id: "CLE-059", nombre: "Bocina", modelo: "gio" },
    { id: "CLE-060", nombre: "Bocina", modelo: "gio" },
    { id: "CLE-061", nombre: "Bocina", modelo: "gio" },
    { id: "CLE-062", nombre: "Bocina", modelo: "gio" },
    { id: "CLE-063", nombre: "Bocina", modelo: "gio" },
    { id: "CLE-064", nombre: "Bocina", modelo: "Steren" },
    { id: "CLE-065", nombre: "Bocina", modelo: "Steren" },
    { id: "CLE-066", nombre: "Bocina", modelo: "Steren" },
    { id: "CLE-067", nombre: "Bocina", modelo: "Steren" },
    { id: "CLE-068", nombre: "Bocina", modelo: "Steren" },
    { id: "CLE-069", nombre: "Bocina", modelo: "Steren" },
    { id: "CLE-070", nombre: "Bocina", modelo: "Steren" },

    { id: "CLE-071", nombre: "Cable", modelo: "HDMI largo" },
    { id: "CLE-072", nombre: "Cable", modelo: "gio HDMI mediano" },
    { id: "CLE-073", nombre: "Cable", modelo: "gio HDMI mediano" },
    { id: "CLE-074", nombre: "Cable", modelo: "gio HDMI mediano" },
    { id: "CLE-075", nombre: "Cable", modelo: "HDMI corto" },
    { id: "CLE-076", nombre: "Cable", modelo: "HDMI corto" },
    { id: "CLE-077", nombre: "Cable", modelo: "HDMI corto" },
    { id: "CLE-078", nombre: "Cable", modelo: "HDMI corto" },
    { id: "CLE-079", nombre: "Cable", modelo: "HDMI corto" },
    { id: "CLE-080", nombre: "Cable", modelo: "VGA largo" },
    { id: "CLE-081", nombre: "Cable", modelo: "VGA mediano" },
    { id: "CLE-082", nombre: "Cable", modelo: "gio VGA mediano" },
    { id: "CLE-083", nombre: "Cable", modelo: "VGA corto" },
    { id: "CLE-084", nombre: "Cable", modelo: "USB corta" },

    { id: "CLE-085", nombre: "Control de proyector", modelo: "Epson" },
    { id: "CLE-086", nombre: "Control de proyector", modelo: "Epson" },
    { id: "CLE-087", nombre: "Control de proyector", modelo: "Epson" },
    { id: "CLE-088", nombre: "Control de proyector", modelo: "Epson" },

    { id: "CLE-089", nombre: "Estencion", modelo: "Uso rudo larga" },
    { id: "CLE-090", nombre: "Estencion", modelo: "Plana blanca mediana" },
    { id: "CLE-091", nombre: "Estencion", modelo: "Plana blanca mediana" },
    { id: "CLE-092", nombre: "Estencion", modelo: "Plana blanca mediana" },
    { id: "CLE-093", nombre: "Estencion", modelo: "ISB corta" },
    { id: "CLE-094", nombre: "Estencion", modelo: "ISB corta" },

    { id: "CLE-095", nombre: "Mause", modelo: "Vorago" },
    { id: "CLE-096", nombre: "Mause", modelo: "Vorago" },
    { id: "CLE-097", nombre: "Mause", modelo: "Vorago" },
    { id: "CLE-098", nombre: "Mause", modelo: "Vorago" },
    { id: "CLE-099", nombre: "Mause", modelo: "Vorago" },
    { id: "CLE-100", nombre: "Mause", modelo: "Vorago" },
    { id: "CLE-101", nombre: "Mause", modelo: "Vorago" },
    { id: "CLE-102", nombre: "Mause", modelo: "Vorago" },
    { id: "CLE-103", nombre: "Mause", modelo: "Vorago" },
    { id: "CLE-104", nombre: "Mause", modelo: "Vorago" },
    { id: "CLE-105", nombre: "Mause", modelo: "Vorago" },
    { id: "CLE-106", nombre: "Mause", modelo: "Vorago" },
    { id: "CLE-107", nombre: "Mause", modelo: "Vorago" },
    { id: "CLE-108", nombre: "Mause", modelo: "Vorago" },
    { id: "CLE-109", nombre: "Mause", modelo: "Vorago" },
    { id: "CLE-110", nombre: "Mause", modelo: "Vorago" },
    { id: "CLE-111", nombre: "Mause", modelo: "Vorago" },
    { id: "CLE-112", nombre: "Mause", modelo: "Vorago" },
    { id: "CLE-113", nombre: "Mause", modelo: "Vorago" },
    { id: "CLE-114", nombre: "Mause", modelo: "Vorago" },
    { id: "CLE-115", nombre: "Mause", modelo: "Vorago" },

    { id: "CLE-116", nombre: "Proyector", modelo: "Steren" }
];

function cargarEquipos() {
    const selectEquipo = document.getElementById("equipo");

    selectEquipo.innerHTML = '<option value="">Seleccionar equipo</option>';
const prestamos = JSON.parse(localStorage.getItem("prestamosCLE")) || [];
    equipos.forEach(function(equipo) {
        const estaPrestado = prestamos.some(function(prestamo) {
    return prestamo.equipos.some(function(equipoPrestado) {
        return equipoPrestado.id === equipo.id &&
               equipoPrestado.estado !== "DEVUELTO";
    });
});

if (estaPrestado) {
    return;
}
        const opcion = document.createElement("option");
        opcion.value = equipo.id;
        opcion.textContent = equipo.id + " — " + equipo.nombre + " — " + equipo.modelo;
        selectEquipo.appendChild(opcion);
    });
}

document.addEventListener("DOMContentLoaded", function() {
    cargarEquipos();
});

const profesores = [
    { id: "PROF-01", nombre: "Adame Chuayffet Claudia Elena del Socorro" },
    { id: "PROF-02", nombre: "Borrego Rodríguez Irma Aída" },
    { id: "PROF-03", nombre: "Campero Hernández Norma Isela" },
    { id: "PROF-04", nombre: "Cardona Clark Norma Araceli" },
    { id: "PROF-05", nombre: "García Báez Alejandra" },
    { id: "PROF-06", nombre: "Hernández Calzada Elena Elvira" },
    { id: "PROF-07", nombre: "Holguín Amador Jesús Arturo" },
    { id: "PROF-08", nombre: "Lara Reyes Juan Gabriel" },
    { id: "PROF-09", nombre: "Martín del Campo Cordero Ligia" },
    { id: "PROF-10", nombre: "Negrete Rodríguez Rosalba" },
    { id: "PROF-11", nombre: "Piñón Ávalos Guadalupe Firelei" },
    { id: "PROF-12", nombre: "Rascón Romo Rafael" },
    { id: "PROF-13", nombre: "Reyes Monárrez Luis Enrique" },
    { id: "PROF-14", nombre: "Robinson Bours Castillo Julio César" },
    { id: "PROF-15", nombre: "Rodríguez Gómez Lourdes Patricia" },
    { id: "PROF-16", nombre: "Rodríguez Martínez María del Consuelo" },
    { id: "PROF-17", nombre: "Veit Castillo Emanuel Abraham" },
    { id: "PROF-18", nombre: "Tamay Zapata Minerva Carolina" }
];

function cargarProfesores() {
    const selectProfesor = document.getElementById("profesor");

    selectProfesor.innerHTML =
        '<option value="">Seleccionar profesor</option>';

    profesores.forEach(function(profesor) {
        const opcion = document.createElement("option");

        opcion.value = profesor.id;
        opcion.textContent =
            profesor.id + " — " + profesor.nombre;

        selectProfesor.appendChild(opcion);
    });
}

document.addEventListener("DOMContentLoaded", function() {
    cargarProfesores();
});

const salones = [
    { id: "SAL-01", nombre: "C1" },
    { id: "SAL-02", nombre: "C2" },
    { id: "SAL-03", nombre: "C3" },
    { id: "SAL-04", nombre: "C4" },
    { id: "SAL-05", nombre: "C5" },
    { id: "SAL-06", nombre: "C6" },
    { id: "SAL-07", nombre: "SS-1" },
    { id: "SAL-08", nombre: "951" },
    { id: "SAL-09", nombre: "952" },
    { id: "SAL-10", nombre: "953" },
    { id: "SAL-11", nombre: "954" },
    { id: "SAL-12", nombre: "957" }
];

function cargarSalones() {
    const selectSalon = document.getElementById("salon");

    selectSalon.innerHTML =
        '<option value="">Seleccionar salón</option>';

    salones.forEach(function(salon) {
        const opcion = document.createElement("option");

        opcion.value = salon.id;
        opcion.textContent =
            salon.id + " — " + salon.nombre;

        selectSalon.appendChild(opcion);
    });
}

document.addEventListener("DOMContentLoaded", function() {
    cargarSalones();
});

function guardarPrestamo() {

    const profesorId = document.getElementById("profesor").value;
    const salonId = document.getElementById("salon").value;

    if (
        listaEquiposPrestamo.length === 0 ||
        profesorId === "" ||
        salonId === ""
    ) {
        alert(
            "Por favor agrega al menos un equipo y selecciona profesor y salón."
        );
        return;
    }

    // Buscar información completa del profesor
    const profesorSeleccionado = profesores.find(function(profesor) {
        return profesor.id === profesorId;
    });

    // Buscar información completa del salón
    const salonSeleccionado = salones.find(function(salon) {
        return salon.id === salonId;
    });

    if (!profesorSeleccionado || !salonSeleccionado) {
        alert("No fue posible identificar el profesor o el salón.");
        return;
    }

    const fechaHora = new Date();

    // Crear una copia de los equipos para este préstamo
    const equiposPrestados = listaEquiposPrestamo.map(function(equipo) {
        return {
            id: equipo.id,
            nombre: equipo.nombre,
            estado: "PRESTADO"
        };
    });

    const prestamo = {
        id: "PRE-" + Date.now(),

        equipos: equiposPrestados,

        profesorId: profesorSeleccionado.id,
        profesorNombre: profesorSeleccionado.nombre,

        salonId: salonSeleccionado.id,
        salonNombre: salonSeleccionado.nombre,

        fecha: fechaHora.toLocaleDateString("es-MX"),
        hora: fechaHora.toLocaleTimeString("es-MX"),

        estado: "PRESTADO"
    };

    let prestamos =
        JSON.parse(localStorage.getItem("prestamosCLE")) || [];

    prestamos.push(prestamo);

    localStorage.setItem(
        "prestamosCLE",
        JSON.stringify(prestamos)
    );

    alert("Préstamo registrado correctamente.");

    // Limpiar formulario
    listaEquiposPrestamo = [];

    document.getElementById("equiposSeleccionados").innerHTML = "";
    document.getElementById("profesor").value = "";
    document.getElementById("salon").value = "";

    // Actualizar equipos disponibles
    cargarEquipos();

    // Cerrar automáticamente
    cerrarPrestamo();
}

let listaEquiposPrestamo = [];

function agregarEquipo(equipoQR = null) {
    const selectEquipo = document.getElementById("equipo");
 if (equipoQR) {
    Array.from(selectEquipo.options).forEach(function(opcion) {
        opcion.selected = opcion.value === equipoQR;
    });
}   
    const equiposElegidos = Array.from(selectEquipo.selectedOptions)
        .filter(opcion => opcion.value !== "");

    if (equiposElegidos.length === 0) {
        alert("Selecciona al menos un equipo.");
        return;
    }

    equiposElegidos.forEach(function(opcion) {
        if (!listaEquiposPrestamo.some(equipo => equipo.id === opcion.value)) {
            listaEquiposPrestamo.push({
                id: opcion.value,
                nombre: opcion.textContent
            });
        }
    });

    mostrarEquiposSeleccionados();

    Array.from(selectEquipo.options).forEach(function(opcion) {
        opcion.selected = false;
    });
}

function mostrarEquiposSeleccionados() {
    const contenedor = document.getElementById("equiposSeleccionados");

    contenedor.innerHTML = "";

    listaEquiposPrestamo.forEach(function(equipo) {
        const elemento = document.createElement("div");

        elemento.innerHTML =
            "✓ " + equipo.nombre +
            ' <button type="button" onclick="quitarEquipo(\'' +
            equipo.id +
            '\')">Quitar</button>';

        contenedor.appendChild(elemento);
    });
}

function quitarEquipo(id) {
    listaEquiposPrestamo = listaEquiposPrestamo.filter(
        equipo => equipo.id !== id
    );

    mostrarEquiposSeleccionados();
}


function mostrarHistorial() {

    const historial = document.getElementById("historial");
    const listaHistorial = document.getElementById("listaHistorial");

    const prestamos =
        JSON.parse(localStorage.getItem("prestamosCLE")) || [];

    listaHistorial.innerHTML = "";

    if (prestamos.length === 0) {
        listaHistorial.innerHTML =
            "<p style='text-align:center;'>No hay movimientos registrados.</p>";

        historial.style.display = "block";
        return;
    }

    prestamos.slice().reverse().slice(0, 10).forEach(function(prestamo) {

        const registro = document.createElement("div");

        registro.style.background = "#ffffff";
        registro.style.border = "1px solid #dddddd";
        registro.style.borderRadius = "10px";
        registro.style.padding = "15px";
        registro.style.marginBottom = "15px";
        registro.style.boxShadow = "0 2px 6px rgba(0,0,0,0.08)";

        const profesorMostrar =
            prestamo.profesorNombre ||
            prestamo.profesor ||
            "Sin información";

        const salonMostrar =
            prestamo.salonNombre ||
            prestamo.salon ||
            "Sin información";

        let equiposHTML = "";

        prestamo.equipos.forEach(function(equipo) {

            const estadoEquipo =
                equipo.estado || "PRESTADO";

            const colorEstado =
                estadoEquipo === "DEVUELTO"
                    ? "green"
                    : "#c62828";

            equiposHTML += `
                <div style="
                    margin-top:10px;
                    padding:10px;
                    background:#f7f7f7;
                    border-radius:8px;
                ">

                    <strong>Equipo:</strong>
                    ${equipo.nombre}
                    <br>

                    <strong>Estado:</strong>
                    <span style="
                        color:${colorEstado};
                        font-weight:bold;
                    ">
                        ${estadoEquipo}
                    </span>
            `;

            if (estadoEquipo === "DEVUELTO") {

                equiposHTML += `
                    <br>
                    <strong>Fecha de devolución:</strong>
                    ${equipo.fechaDevolucion || "Sin información"}

                    <br>

                    <strong>Hora de devolución:</strong>
                    ${equipo.horaDevolucion || "Sin información"}
                `;
            }

            equiposHTML += `</div>`;
        });

        registro.innerHTML = `

            <div style="
                color:#12385b;
                font-size:18px;
                font-weight:bold;
                margin-bottom:10px;
            ">
                Movimiento ${prestamo.id}
            </div>

            <strong>Fecha de préstamo:</strong>
            ${prestamo.fecha}
            <br>

            <strong>Hora de préstamo:</strong>
            ${prestamo.hora}
            <br><br>

            <strong>Profesor:</strong>
            ${profesorMostrar}
            <br>

            <strong>Salón:</strong>
            ${salonMostrar}
            <br><br>

            ${equiposHTML}

            <div style="
                margin-top:12px;
                padding-top:10px;
                border-top:1px solid #dddddd;
            ">
                <strong>Estado general:</strong>
                ${prestamo.estado}
            </div>
        `;

        listaHistorial.appendChild(registro);
    });

    historial.style.display = "block";
}
function cerrarHistorial() {
    document.getElementById("historial").style.display = "none";
}
function mostrarDevolucion(equipoEscaneado = null) {

    const formDevolucion = document.getElementById("formDevolucion");
   const contenedorDevolucion = document.getElementById("equiposDevolucion");

    const prestamos = JSON.parse(localStorage.getItem("prestamosCLE")) || [];

    contenedorDevolucion.innerHTML = "";

    const equiposAgregados = new Set();

    prestamos.forEach(function(prestamo) {

        prestamo.equipos.forEach(function(equipo) {

            if (equipo.estado === "DEVUELTO") {
                return;
            }
if (equipoEscaneado && equipo.id !== equipoEscaneado) {
    return;
}
            if (equiposAgregados.has(equipo.id)) {
                return;
            }

            
 const fila = document.createElement("label");

fila.style.display = "block";
fila.style.padding = "8px";
fila.style.cursor = "pointer";

const check = document.createElement("input");
check.type = "checkbox";
check.value = prestamo.id + "|" + equipo.id;
check.className = "checkDevolucion";
check.checked = equipoEscaneado === equipo.id;

fila.appendChild(check);
fila.appendChild(
    document.createTextNode(
        " 🔴 PRESTADO" +
        " | Equipo: " + equipo.id + " - " + equipo.nombre +
        " | Profesor: " +
        (prestamo.profesorNombre || prestamo.profesor) +
        " | Salón: " +
        (prestamo.salonNombre || prestamo.salon) +
        " | Fecha: " + prestamo.fecha +
        " | Hora: " + prestamo.hora
    )
);

contenedorDevolucion.appendChild(fila);

equiposAgregados.add(equipo.id);           
        });
    });

    formDevolucion.style.display = "block";
}

function guardarDevolucion() {
const selecciones = Array.from(
    document.querySelectorAll(".checkDevolucion:checked")
).map(function(check) {
    return check.value;
});

if (selecciones.length === 0) {
    alert("Por favor selecciona al menos un equipo para devolver.");
    return;
}
let prestamos = JSON.parse(localStorage.getItem("prestamosCLE")) || [];

const fechaHora = new Date(); 
selecciones.forEach(function(seleccion) {

    const datos = seleccion.split("|");
    const idPrestamo = datos[0];
    const idEquipo = datos[1];
const prestamo = prestamos.find(function(p) {
    return p.id === idPrestamo;
});

if (!prestamo) {
    return;
}
const equipoDevuelto = prestamo.equipos.find(function(equipo) {
    return equipo.id === idEquipo;
});

if (!equipoDevuelto) {
    return;
}
equipoDevuelto.estado = "DEVUELTO";

equipoDevuelto.fechaDevolucion =
    fechaHora.toLocaleDateString("es-MX");

equipoDevuelto.horaDevolucion =
    fechaHora.toLocaleTimeString("es-MX");
});
prestamos.forEach(function(prestamo) {

    const todosDevueltos = prestamo.equipos.every(function(equipo) {
        return equipo.estado === "DEVUELTO";
    });

    if (todosDevueltos) {
        prestamo.estado = "DEVUELTO";
    }

});
localStorage.setItem("prestamosCLE", JSON.stringify(prestamos));

alert("Devolución registrada correctamente.");

cerrarDevolucion();
cargarEquipos();
}
function cerrarDevolucion() {
    document.getElementById("formDevolucion").style.display = "none";
}
function mostrarConsulta() {

    document.getElementById("consultaEquipos").style.display = "block";

    document.getElementById("buscarEquipo").value = "";

    consultarEquipos();
}


function consultarEquipos() {

    const textoBusqueda =
        document.getElementById("buscarEquipo")
        .value
        .trim()
        .toUpperCase();

    const resultado =
        document.getElementById("resultadoConsulta");

    const prestamos =
        JSON.parse(localStorage.getItem("prestamosCLE")) || [];

    resultado.innerHTML = "";

    const equiposFiltrados = equipos.filter(function(equipo) {

        const textoEquipo =
            equipo.id + " " +
            equipo.nombre + " " +
            equipo.modelo;

        return textoEquipo.toUpperCase().includes(textoBusqueda);
    });


    if (equiposFiltrados.length === 0) {

        resultado.innerHTML =
            "<p>No se encontró ningún equipo.</p>";

        return;
    }


    equiposFiltrados.forEach(function(equipo) {

        const prestamoActivo = prestamos.find(function(prestamo) {

            return prestamo.equipos.some(function(equipoPrestado) {

                return equipoPrestado.id === equipo.id &&
                       equipoPrestado.estado !== "DEVUELTO";
            });

        });


        const tarjeta = document.createElement("div");

        tarjeta.style.background = "white";
        tarjeta.style.padding = "15px";
        tarjeta.style.marginTop = "12px";
        tarjeta.style.borderRadius = "10px";
        tarjeta.style.boxShadow =
            "0 2px 6px rgba(0,0,0,0.10)";


        if (prestamoActivo) {

            const profesorMostrar =
                prestamoActivo.profesorNombre ||
                prestamoActivo.profesor ||
                "Sin información";

            const salonMostrar =
                prestamoActivo.salonNombre ||
                prestamoActivo.salon ||
                "Sin información";


            tarjeta.innerHTML = `

                <p>
                    <strong>${equipo.id}</strong>
                </p>

                <p>
                    ${equipo.nombre} — ${equipo.modelo}
                </p>

                <p>
                    <strong>Estado:</strong>
                    🔴 PRESTADO
                </p>

                <p>
                    <strong>Profesor:</strong>
                    ${profesorMostrar}
                </p>

                <p>
                    <strong>Salón:</strong>
                    ${salonMostrar}
                </p>

                <p>
                    <strong>Fecha:</strong>
                    ${prestamoActivo.fecha}
                </p>

                <p>
                    <strong>Hora:</strong>
                    ${prestamoActivo.hora}
                </p>
            `;

        } else {

            tarjeta.innerHTML = `

                <p>
                    <strong>${equipo.id}</strong>
                </p>

                <p>
                    ${equipo.nombre} — ${equipo.modelo}
                </p>

                <p>
                    <strong>Estado:</strong>
                    🟢 DISPONIBLE
                </p>
            `;
        }


        resultado.appendChild(tarjeta);
    });
}


function cerrarConsulta() {

    document.getElementById("consultaEquipos").style.display = "none";

    document.getElementById("buscarEquipo").value = "";

    document.getElementById("resultadoConsulta").innerHTML = "";
}
let streamQR = null;
let intervaloQR = null;

let html5QrCode = null;

async function mostrarQR() {

    const lector = document.getElementById("lectorQR");
    const mensaje = document.getElementById("mensajeQR");

    lector.style.display = "block";
    mensaje.textContent = "Iniciando cámara...";

    try {

        html5QrCode = new Html5Qrcode("reader");

        await html5QrCode.start(
            { facingMode: "environment" },
            {
                fps: 10,
                qrbox: {
                    width: 250,
                    height: 250
                }
            },

            function(codigoLeido) {

                mensaje.textContent =
                    "Código detectado: " + codigoLeido;

                cerrarQR();
                procesarCodigoQR(codigoLeido);
            },

            function(errorLectura) {
                // Continúa buscando un código QR
            }
        );

        mensaje.textContent =
            "Coloca el código QR frente a la cámara.";

    } catch (error) {

        console.error(error);

        mensaje.textContent =
            "No fue posible iniciar la cámara.";

        alert(
            "No se pudo abrir la cámara. Revisa los permisos del navegador."
        );
    }
}
function procesarCodigoQR(codigo) {

    const codigoLimpio =
        codigo.trim().toUpperCase();

    if (codigoLimpio === "") {
        alert("El código está vacío.");
        return;
    }

    const equipoEncontrado = equipos.find(function(equipo) {
        return equipo.id.toUpperCase() === codigoLimpio;
    });

    if (!equipoEncontrado) {

        alert(
            "El código " +
            codigoLimpio +
            " no corresponde a un equipo registrado."
        );

        return;
    }

    const prestamos = JSON.parse(
    localStorage.getItem("prestamosCLE")
) || [];

let prestamoActivo = null;
let equipoPrestado = null;

prestamos.forEach(function(prestamo) {

    const encontrado = prestamo.equipos.find(function(equipo) {
        return equipo.id === equipoEncontrado.id &&
               equipo.estado !== "DEVUELTO";
    });

    if (encontrado) {
        prestamoActivo = prestamo;
        equipoPrestado = encontrado;
    }
});

if (prestamoActivo && equipoPrestado) {

    // El equipo ya está prestado:
    // abrir el proceso de devolución.
    mostrarDevolucion(equipoEncontrado.id);

} else {

    // El equipo está disponible:
    // abrir el proceso de préstamo.
    mostrarPrestamo();

    const selectorEquipo =
        document.getElementById("equipo");

    if (selectorEquipo) {

        Array.from(selectorEquipo.options).forEach(function(opcion) {

            opcion.selected =
                opcion.value === equipoEncontrado.id;
        });

      agregarEquipo(equipoEncontrado.id);
    }
}
}


async function cerrarQR() {

    if (html5QrCode) {

        try {

            if (html5QrCode.isScanning) {
                await html5QrCode.stop();
            }

            html5QrCode.clear();

        } catch (error) {
            console.log("Lector QR detenido.");
        }

        html5QrCode = null;
    }

    const lector = document.getElementById("lectorQR");

    if (lector) {
        lector.style.display = "none";
    }

    const reader = document.getElementById("reader");

    if (reader) {
        reader.innerHTML = "";
    }
}