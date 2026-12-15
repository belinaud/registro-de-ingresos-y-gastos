// ---------- Elementos del DOM ----------
const formIngreso = document.getElementById('form-ingreso');
const formGasto = document.getElementById('form-gasto');
const tablaIngresos = document.querySelector('#tabla-ingresos tbody');
const tablaGastos = document.querySelector('#tabla-gastos tbody');
const resultado = document.getElementById('resultado');
const btnLimpiar = document.getElementById('btn-limpiar');

// ---------- Datos ----------
let ingresos = [];
let gastos = [];
let siguienteId = 1;

// ---------- Funciones ----------

// Recibe una lista de movimientos y devuelve la suma de sus montos
function sumarMontos(lista) {
    let total = 0;
    for (const movimiento of lista) {
        total += movimiento.monto;
    }
    return total;
}

// Recibe los totales y devuelve el saldo
function calcularSaldo(totalIngresos, totalGastos) {
    return totalIngresos - totalGastos;
}

// Devuelve true si la descripción y el monto son válidos
function esMovimientoValido(descripcion, monto) {
    return descripcion !== '' && Number.isFinite(monto) && monto > 0;
}

// Dibuja las filas de una tabla a partir de una lista de movimientos
function dibujarTabla(tbody, lista, esGasto) {
    tbody.innerHTML = '';

    for (const movimiento of lista) {
        const fila = document.createElement('tr');

        const celdaDescripcion = document.createElement('td');
        celdaDescripcion.textContent = movimiento.descripcion;
        fila.appendChild(celdaDescripcion);

        if (esGasto) {
            const celdaCategoria = document.createElement('td');
            celdaCategoria.textContent = movimiento.categoria;
            fila.appendChild(celdaCategoria);
        }

        const celdaMonto = document.createElement('td');
        celdaMonto.textContent = `$${movimiento.monto.toFixed(2)}`;
        fila.appendChild(celdaMonto);

        const celdaAccion = document.createElement('td');
        const botonEliminar = document.createElement('button');
        botonEliminar.textContent = 'Eliminar';
        botonEliminar.classList.add('btn-eliminar');
        botonEliminar.addEventListener('click', () => {
            eliminarMovimiento(movimiento.id, esGasto);
        });
        celdaAccion.appendChild(botonEliminar);
        fila.appendChild(celdaAccion);

        tbody.appendChild(fila);
    }
}

// Muestra (o oculta) el resumen con los totales y el saldo
function mostrarResumen() {
    if (ingresos.length === 0 && gastos.length === 0) {
        resultado.innerHTML = '';
        resultado.classList.add('hide');
        return;
    }

    const totalIngresos = sumarMontos(ingresos);
    const totalGastos = sumarMontos(gastos);
    const saldo = calcularSaldo(totalIngresos, totalGastos);

    // Operador ternario para elegir la clase y el mensaje según el saldo
    const claseSaldo = saldo >= 0 ? 'saldo-positivo' : 'saldo-negativo';
    const mensaje = saldo >= 0
        ? 'Tu saldo es positivo. ¡Buen trabajo!'
        : 'Gastaste más de lo que ingresó. ¡Cuidado!';

    resultado.innerHTML = `
        <h3>Total Ingresado: $${totalIngresos.toFixed(2)}</h3>
        <h3>Total Gastado: $${totalGastos.toFixed(2)}</h3>
        <h3 class="${claseSaldo}">Saldo: $${saldo.toFixed(2)}</h3>
        <p class="${claseSaldo}">${mensaje}</p>
    `;
    resultado.classList.remove('hide');
}

// Actualiza las tablas y el resumen
function actualizarPantalla() {
    dibujarTabla(tablaIngresos, ingresos, false);
    dibujarTabla(tablaGastos, gastos, true);
    mostrarResumen();
}

// Elimina un movimiento por su id
function eliminarMovimiento(id, esGasto) {
    if (esGasto) {
        gastos = gastos.filter((movimiento) => movimiento.id !== id);
    } else {
        ingresos = ingresos.filter((movimiento) => movimiento.id !== id);
    }
    actualizarPantalla();
}

// Deja todo como nuevo
function limpiarTodo() {
    ingresos = [];
    gastos = [];
    formIngreso.reset();
    formGasto.reset();
    actualizarPantalla();
}

// ---------- Eventos ----------
formIngreso.addEventListener('submit', (e) => {
    e.preventDefault();

    const descripcion = document.getElementById('descripcion-ingreso').value.trim();
    const monto = Number(document.getElementById('monto-ingreso').value);

    if (!esMovimientoValido(descripcion, monto)) {
        alert('Por favor, ingrese una descripción válida y un monto mayor a 0.');
        return;
    }

    ingresos.push({ id: siguienteId++, descripcion, monto });
    actualizarPantalla();
    formIngreso.reset();
});

formGasto.addEventListener('submit', (e) => {
    e.preventDefault();

    const descripcion = document.getElementById('descripcion-gasto').value.trim();
    const monto = Number(document.getElementById('monto-gasto').value);
    const categoria = document.querySelector('input[name="categoria"]:checked').value;

    if (!esMovimientoValido(descripcion, monto)) {
        alert('Por favor, ingrese una descripción válida y un monto mayor a 0.');
        return;
    }

    gastos.push({ id: siguienteId++, descripcion, monto, categoria });
    actualizarPantalla();
    formGasto.reset();
});

btnLimpiar.addEventListener('click', limpiarTodo);
