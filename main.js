const incidencias = [
	{
		id: '1',
		titol: "Error d'inici de sessió",
		descripcio: 'Els usuaris no poden iniciar sessió al sistema',
		estat: 'obert',
		prioritat: 'alta',
		dataCreacio: '2026-10-21',
		assignat: 'Joan García',
	},
];
const divCEInci = document.querySelector('#divCrearEditarInci');

const btnNuevaInci = document.querySelector('#btnNuevaInci');

const tblInci = document.querySelector('#tblInci');
const formCEInci = document.querySelector('#formCrearEditarInci');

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
			console.log('Adios');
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
                <button data-id=${incidencia.id - 1} class="btnEditarInci">Edita</button>
                <button data-id=${incidencia.id - 1}>Elimina</button>
            </td>
        </tr>
        `;
	}
	tBodyTbl.innerHTML = htmlTBody;
}
function crearEditarInci(id) {
	const ID = parseInt(id);
	divCEInci.classList.remove('hidden');
	const inputId = formCEInci.querySelector('input#id');
	const inputTit = formCEInci.querySelector('input#titulo');
	const inputDesc = formCEInci.querySelector('input#descripcion');
	const inputEst = formCEInci.querySelector('input#estado');
	const inputPrio = formCEInci.querySelector('input#prioridad');
	const inputAsig = formCEInci.querySelector('input#asignado');
	const inputFecha = formCEInci.querySelector('input#fecha');
	inputId.value = `${!id ? `${incidencias.length + 1}` : ID + 1}`;
	inputTit.value = `${id ? `${incidencias[ID].titol}` : ''}`;
	inputDesc.value = `${id ? `${incidencias[ID].descripcio}` : ''}`;
	inputEst.value = `${id ? `${incidencias[ID].estat}` : ''}`;
	inputPrio.value = `${id ? `${incidencias[ID].prioritat}` : ''}`;
	inputAsig.value = `${id ? `${incidencias[ID].assignat}` : ''}`;
	inputFecha.value = `${id ? `${incidencias[ID].dataCreacio}` : ''}`;
	formCEInci.addEventListener('submit', (e) => {
		e.preventDefault();
	});
}
generarTabla();
