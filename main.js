const incidencias = [
	{
		id: 'inc-1',
		títol: "Error d'inici de sessió",
		descripció: 'Els usuaris no poden iniciar sessió al sistema',
		estat: 'obert',
		prioritat: 'alta',
		dataCreacio: '2026-10-21',
		assignat: 'Joan García',
	},
];
const tblInci = document.querySelector('#tblInci');
const capitalizar = (str) => str.charAt(0).toUpperCase() + str.slice(1);
function generarTabla() {
	tblInci.innerHTML = `<thead></thead><tbody></tbody>`;
	const tHeadTbl = tblInci.querySelector('thead');
	let htmlTHead = '<tr>';
	for (const clave of Object.keys(incidencias[0])) {
		htmlTHead += `<td>${capitalizar(clave)}</td>`;
	}
	tHeadTbl.innerHTML = htmlTHead + '</tr>';
	const tBodyTbl = tblInci.querySelector('tbody');
	let htmlTBody = '';
	for (const incidencia of incidencias) {
		htmlTBody += `<tr>`;
		for (const valor of Object.values(incidencia)) {
			htmlTBody += `<td>${valor}</td>`;
		}
		htmlTBody += `</tr>`;
	}
	tBodyTbl.innerHTML = htmlTBody;
}
generarTabla();
