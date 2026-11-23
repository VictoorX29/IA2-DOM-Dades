import { abutton } from '../components/a-button';
import { incidencias } from '../data/incidencias-bd';
export const incidenciasId = (id) => {
	const inc = incidencias.find((i) => i.id == id);
	return `
    <div class="flex gap-2">
        ${abutton('#/incidencias', 'Tornar')}
        ${abutton(`#/incidencias/${inc.id}/editar`, 'Editar')}
    </div>
    <h2 class="text-2xl font-medium">${inc.titol}</h2>
    <small class="text-md">Incidència ${inc.id}</small>
    <p>${inc.descripcio}</p>
    <p>${inc.assignat} | ${inc.dataCreacio}</p>
    <div>
        <span class="tdSpan estat-${inc.estat}">${inc.estat}</span>
        <span class="tdSpan prio-${inc.prioritat}">${inc.prioritat}</span>
    </div>
    `;
};
