import { incidenciasHome } from './views/incidencias-home';
import { incidenciasAdd } from './views/incidencias-add';
import { incidenciasId } from './views/incidencias-id';
import { getIncidenciasId } from './services/incidencias-service';
const app = document.querySelector('#app');

const rutas = {
	'#/incidencias': incidenciasHome,
	'#/incidencias/nueva': incidenciasAdd,
};
const router = async () => {
	let view = rutas[location.hash];
	let id = '';
	if (!view && location.hash.startsWith('#/incidencias/')) {
		id = location.hash.slice('#/incidencias/'.length);
		if (getIncidenciasId(id)) view = incidenciasId;
	}
	if (!view) {
		location.replace('#/incidencias');
		return;
	}
	app.innerHTML = await view(id);
};
window.addEventListener('hashchange', router);
app.addEventListener('click', async (e) => {
	const clic = e.target;
	const fila = clic.closest('[data-inc]');
	if (fila) {
		location.hash = '#/incidencias/' + fila.dataset.inc;
	}
});

await router();
