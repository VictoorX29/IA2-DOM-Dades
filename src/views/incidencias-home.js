import { divFiltros } from '../components/div-filtros';
import { tblInci } from '../components/tbl-inci';
import { abutton } from '../components/a-button';
import { getIncidencias } from '../services/incidencias-service';
export const incidenciasHome = (id, estat, prioritat) => {
	const llista = getIncidencias(estat, prioritat);
	return `
    ${divFiltros(estat, prioritat)}
    <div class="mt-4 flex justify-end">
        ${abutton('#/incidencias/nueva', '➕ Nova Incidència')}
    </div>
    ${tblInci(llista)}
    `;
};
