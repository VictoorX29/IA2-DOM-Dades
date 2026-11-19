import { divFiltros } from '../components/div-filtros';
import { tblInci } from '../components/tbl-inci';
import { abutton } from '../components/a-button';
export const incidenciasHome = () => {
	return `
    ${divFiltros()}
    <div class="mt-4 flex justify-end">
        ${abutton('#/incidencias/nueva', '➕ Nova Incidència')}
    </div>
    ${tblInci()}
    `;
};
