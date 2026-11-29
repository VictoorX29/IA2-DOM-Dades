import { abutton } from '../components/a-button';
import { getIncidenciasId } from '../services/incidencias-service';
import { escapar } from '../utils/escapar';
export const incidenciasId = (id) => {
	const inc = getIncidenciasId(id);
	return `
    <div class="flex gap-2">
        ${abutton('#/incidencias', 'Tornar')}
        ${abutton(`#/incidencias/${inc.id}/editar`, 'Editar')}
    </div>
    <h2 class="text-2xl font-medium">${escapar(inc.titol)}</h2>
    <small class="text-md">Incidència ${inc.id}</small>
    <p>${escapar(inc.descripcio)}</p>
    <p>${escapar(inc.assignat)} | ${inc.dataCreacio}</p>
    <div>
        <span class="tdSpan estat-${inc.estat}">${inc.estat}</span>
        <span class="tdSpan prio-${inc.prioritat}">${inc.prioritat}</span>
    </div>
    `;
};
