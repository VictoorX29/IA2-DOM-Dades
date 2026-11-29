import { incidencias as dadesMostra } from '../data/incidencias-bd';
export const estats = ['Obert', 'En Procés', 'Tancat'];
export const prioritats = ['Baixa', 'Mitjana', 'Alta'];

const CLAU = 'incidencies';

// Si la clau no existeix, fem servir les dades de mostra.
// Si existeix (encara que sigui []), fem servir el que hi ha desat.
const llegir = () => {
	const text = localStorage.getItem(CLAU);
	if (text === null) {
		return dadesMostra;
	}
	return JSON.parse(text);
};
const guardar = () => {
	localStorage.setItem(CLAU, JSON.stringify(incidencias));
};

let incidencias = llegir();

export const getIncidenciasId = (id) => {
	return incidencias.find((i) => i.id == id);
};
export const newIncidencia = (inci) => {
	const ahora = new Date();
	const n = {
		id: String(Math.max(0, ...incidencias.map((i) => parseInt(i.id))) + 1),
		dataCreacio: ahora.toLocaleDateString('sv-SE'),
	};
	Object.assign(inci, n);
	incidencias.push(inci);
	guardar();
	return inci;
};
export const editIncidencia = (id, inci) => {
	const i = incidencias.find((i) => i.id == id);
	if (!i) return null;
	Object.assign(i, inci);
	guardar();
	return i;
};
export const deleteIncidencia = (id) => {
	const pos = incidencias.findIndex((i) => i.id == id);
	if (pos === -1) return false;
	incidencias.splice(pos, 1);
	guardar();
	return true;
};
export const getIncidencias = (estat, prioritat) => {
	let llista = incidencias;
	if (estat !== 'tots') {
		llista = llista.filter((i) => i.estat === estat);
	}
	if (prioritat !== 'totes') {
		llista = llista.filter((i) => i.prioritat === prioritat);
	}
	return llista;
};
export const totalIncidencias = () => {
	return incidencias.length;
};
