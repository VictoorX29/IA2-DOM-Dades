import { divFiltros } from '../components/div-filtros';
import { tblInci } from '../components/tbl-inci';
export const incidenciasHome = () => {
	return `
    ${divFiltros()}
    <div class="mt-4 flex justify-end">
        <a href="#/incidencias/nueva" class="text-sm bg-blue-600 hover:bg-blue-500 active:scale-95 active:bg-blue-700 transition text-white px-3 py-2 rounded-sm cursor-pointer">➕ Nova Incidència</a>
    </div>
    ${tblInci()}
    `;
};
