import { incidencias } from '../data/incidencias-bd';
export const getIncidenciasId = (id) => {
	return incidencias.find((i) => i.id === id);
};
