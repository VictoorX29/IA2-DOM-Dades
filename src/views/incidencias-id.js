import { abutton } from '../components/a-button';
import { incidencias } from '../data/incidencias-bd';
export const incidenciasId = (id) => {
	const inc = incidencias.find((i) => i.id == id);
	return `
    ${abutton('#/incidencias', 'Volver')}
    <h2 class="text-2xl font-medium">${inc.titol}</h2>
    <small class="text-md">Incidencia ${inc.id}</small>
    <p>${inc.descripcio}</p>
    <p>${inc.assignat} | ${inc.dataCreacio}</p>
    <div>
        <span class="tdSpan estat-${inc.estat}">${inc.estat}</span>
        <span class="tdSpan prio-${inc.prioritat}">${inc.prioritat}</span>
    </div>
    `;
};
