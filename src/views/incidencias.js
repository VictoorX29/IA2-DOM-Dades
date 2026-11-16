import { divFiltros as filtros } from '../components/div-filtros';
import { tblInci as tabla } from '../components/tbl-inci';
export const incidencias = () => {
	return `
    ${filtros()}
    
    ${tabla()}
    `;
};
