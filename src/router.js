import { incidenciasHome } from './views/incidencias-home';
import { incidenciasForm } from './views/incidencias-form';
import { incidenciasId } from './views/incidencias-id';
import {
	deleteIncidencia,
	editIncidencia,
	estats,
	prioritats,
	getIncidenciasId,
	newIncidencia,
} from './services/incidencias-service';
const app = document.querySelector('#app');
let filtreEstat = 'tots';
let filtrePrioritat = 'totes';

const rutas = {
	'#/incidencias': incidenciasHome,
	'#/incidencias/nueva': incidenciasForm,
};
const router = async () => {
	let view = rutas[location.hash];
	let id = '';
	if (!view && location.hash.startsWith('#/incidencias/')) {
		id = location.hash.slice('#/incidencias/'.length);
		if (getIncidenciasId(id)) view = incidenciasId;
	}
	if (
		!view &&
		location.hash.startsWith('#/incidencias/') &&
		location.hash.endsWith('/editar')
	) {
		id = location.hash.slice(
			'#/incidencias/'.length,
			location.hash.indexOf('/editar'),
		);
		if (getIncidenciasId(id)) view = incidenciasForm;
	}
	if (!view) {
		location.replace('#/incidencias');
		return;
	}
	app.innerHTML = await view(id, filtreEstat, filtrePrioritat);
};
window.addEventListener('hashchange', router);
app.addEventListener('click', async (e) => {
	const clic = e.target;
	const accio = clic.closest('[data-action]');
	if (accio) {
		if (accio.dataset.action === 'eliminar') {
			if (confirm('Segur que vols eliminar aquesta incidència?')) {
				deleteIncidencia(accio.dataset.id);
				await router();
			}
		}
		if (accio.dataset.action === 'netejar') {
			filtreEstat = 'tots';
			filtrePrioritat = 'totes';
			await router();
		}
		return;
	}
	const fila = clic.closest('[data-inc]');
	if (fila) {
		location.hash = '#/incidencias/' + fila.dataset.inc;
	}
});
app.addEventListener('change', async (e) => {
	const target = e.target;
	if (target.id === 'filtre-estat') {
		filtreEstat = target.value;
	} else if (target.id === 'filtre-prioritat') {
		filtrePrioritat = target.value;
	} else return;
	await router();
});
app.addEventListener('submit', (e) => {
	e.preventDefault();
	const target = e.target;
	if (target.closest('#form-inci')) {
		const iptId = document.querySelector('#form-id').value.trim();
		const iptTitol = document.querySelector('#form-titol').value.trim();
		const iptDescripcio = document
			.querySelector('#form-descripcio')
			.value.trim();
		const iptEstat = document.querySelector('#form-estat').value.trim();
		const iptPrioritat = document.querySelector('#form-prioritat').value.trim();
		const iptAssignat = document.querySelector('#form-assignat').value.trim();
		const msgError = document.querySelector('#form-error');
		msgError.textContent = '';
		let i = '';
		const camps = [
			{
				id: 'form-titol',
				valid: iptTitol !== '',
				msg: 'El títol és obligatori',
			},
			{
				id: 'form-descripcio',
				valid: iptDescripcio !== '',
				msg: 'La descripció és obligatòria',
			},
			{
				id: 'form-estat',
				valid: estats.includes(iptEstat),
				msg: 'Estat no vàlid',
			},
			{
				id: 'form-prioritat',
				valid: prioritats.includes(iptPrioritat),
				msg: 'Prioritat no vàlida',
			},
			{
				id: 'form-assignat',
				valid: iptAssignat !== '',
				msg: 'Cal indicar la persona assignada',
			},
		];
		for (const c of camps) {
			document
				.querySelector(`#${c.id}`)
				.setAttribute('aria-invalid', String(!c.valid));
			document.querySelector(`#${c.id}-error`).textContent = c.valid
				? ''
				: c.msg;
		}
		const primerError = camps.find((c) => !c.valid);
		if (primerError) {
			msgError.textContent = 'Revisa els camps marcats';
			document.querySelector(`#${primerError.id}`).focus();
			return;
		}
		const inci = {
			titol: iptTitol,
			descripcio: iptDescripcio,
			estat: iptEstat,
			prioritat: iptPrioritat,
			assignat: iptAssignat,
		};
		if (!iptId) {
			i = newIncidencia(inci);
		} else {
			i = editIncidencia(iptId, inci);
			if (!i) {
				msgError.textContent = 'Aquesta incidència ja no existeix';
				return;
			}
		}
		location.hash = `#/incidencias/${i.id}`;
	}
});
await router();
