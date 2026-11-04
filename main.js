let incidencias = [
	{
		id: '1',
		titol: "Error d'inici de sessió",
		descripcio: 'Els usuaris no poden iniciar sessió al sistema',
		estat: 'obert',
		prioritat: 'alta',
		dataCreacio: '2026-10-21',
		assignat: 'Joan García',
	},
	{
		id: '2',
		titol: "Error d'inici de sessió",
		descripcio: 'Els usuaris no poden iniciar sessió al sistema',
		estat: 'obert',
		prioritat: 'alta',
		dataCreacio: '2026-10-21',
		assignat: 'Sergio Alonso',
	},
	{
		id: '3',
		titol: "Error d'inici de sessió",
		descripcio: 'Els usuaris no poden iniciar sessió al sistema',
		estat: 'obert',
		prioritat: 'alta',
		dataCreacio: '2026-10-21',
		assignat: 'Víctor Martínez',
	},
];
const divCEInci = document.querySelector('#divCrearEditarInci');

const btnNuevaInci = document.querySelector('#btnNuevaInci');
const btnEnviarInci = document.querySelector('#btnEnviarInci');
const btnEliminarInci = document.querySelector('#btn');

const tblInci = document.querySelector('#tblInci');
const formCEInci = document.querySelector('#formCrearEditarInci');

const titDivInci = document.querySelector('.titDivCreEditInci');

btnNuevaInci.addEventListener('click', () => {
	crearEditarInci(false);
});
tblInci.addEventListener('click', (e) => {
	const clic = e.target;
	const clicId = clic.dataset.id;
	if (clicId) {
		if (clic.textContent === 'Edita') {
			crearEditarInci(clicId);
			return;
		}
		if (clic.textContent === 'Elimina') {
			eliminarInci(clicId);
			return;
		}
	}
});
function generarTabla() {
	tblInci.innerHTML = `<thead></thead><tbody></tbody>`;
	const tHeadTbl = tblInci.querySelector('thead');
	let htmlTHead = `
    <tr>
        <td>ID</td>
        <td>Títol</td>
        <td>Descripció</td>
        <td>Estat</td>
        <td>Prioritat</td>
        <td>Assignat</td>
        <td>Data</td>
        <td>Accions</td>
    </tr>
    `;
	tHeadTbl.innerHTML = htmlTHead;
	const tBodyTbl = tblInci.querySelector('tbody');
	let htmlTBody = '';
	for (const incidencia of incidencias) {
		htmlTBody += `
        <tr>
            <td>${incidencia.id}</td>
            <td>${incidencia.titol}</td>
            <td>${incidencia.descripcio}</td>
            <td>${incidencia.estat}</td>
            <td>${incidencia.prioritat}</td>
            <td>${incidencia.assignat}</td>
            <td>${incidencia.dataCreacio}</td>
            <td>
                <button data-id=${incidencia.id} class="btnEditarInci">Edita</button>
                <button data-id=${incidencia.id} class="btnEliminarInci">Elimina</button>
            </td>
        </tr>
        `;
	}
	tBodyTbl.innerHTML = htmlTBody;
}
function crearEditarInci(id) {
	const ID = parseInt(id);
	divCEInci.classList.remove('hidden');
	if (id) {
		titDivInci.textContent = 'Editar incidència';
	} else {
		titDivInci.textContent = 'Nova incidència';
	}
	const inputId = formCEInci.querySelector('input#id');
	const inputTit = formCEInci.querySelector('input#titulo');
	const inputDesc = formCEInci.querySelector('input#descripcion');
	const inputEst = formCEInci.querySelector('input#estado');
	const inputPrio = formCEInci.querySelector('input#prioridad');
	const inputAsig = formCEInci.querySelector('input#asignado');
	const inputFecha = formCEInci.querySelector('input#fecha');
	inputId.value = `${!id ? `${incidencias.length + 1}` : ID}`;

	// TODO: ACTUALIZAR LO SIGUIENTE
	const incidencia = incidencias.filter((i) => {
		i.id == ID;
	});
	console.log(incidencia);
	inputTit.value = `${id ? `${incidencia.titol}` : ''}`;
	inputDesc.value = `${id ? `${incidencia.descripcio}` : ''}`;
	inputEst.value = `${id ? `${incidencia.estat}` : ''}`;
	inputPrio.value = `${id ? `${incidencia.prioritat}` : ''}`;
	inputAsig.value = `${id ? `${incidencia.assignat}` : ''}`;
	inputFecha.value = `${id ? `${incidencia.dataCreacio}` : ''}`;
	btnEnviarInci.textContent = `${id ? 'Enviar edició' : 'Nova incidència'}`;

	formCEInci.addEventListener(
		'submit',
		(e) => {
			e.preventDefault();
			if (
				!inputId.value.trim() ||
				!inputTit.value.trim() ||
				!inputDesc.value.trim() ||
				!inputEst.value.trim() ||
				!inputPrio.value.trim() ||
				!inputAsig.value.trim() ||
				!inputFecha.value.trim()
			) {
				formCEInci.querySelector('#pError').textContent =
					'Rellena todos los campos';
			} else {
				divCEInci.classList.add('hidden');
				if (id) {
					incidencias[ID].titol = inputTit.value;
					incidencias[ID].descripcio = inputDesc.value;
					incidencias[ID].estat = inputEst.value;
					incidencias[ID].prioritat = inputPrio.value;
					incidencias[ID].dataCreacio = inputFecha.value;
					incidencias[ID].assignat = inputAsig.value;
				} else {
					incidencias.push({
						id: inputId.value,
						titol: inputTit.value,
						descripcio: inputDesc.value,
						estat: inputEst.value,
						prioritat: inputPrio.value,
						dataCreacio: inputFecha.value,
						assignat: inputAsig.value,
					});
				}
			}
			generarTabla();
		},
		{ once: true },
	);
}
function eliminarInci(id) {
	incidencias.splice(0, 1);
	generarTabla();
}
generarTabla();
