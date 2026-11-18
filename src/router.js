import { incidenciasHome } from './views/incidencias-home';
import { incidenciasAdd } from './views/incidencias-add';
const app = document.querySelector('#app');

// app.innerHTML = incidenciasHome();
// app.innerHTML = incidenciasAddEdit();
const rutas = {
	'#/incidencias': incidenciasHome,
	'#/incidencias/nueva': incidenciasAdd,
};
const router = async () => {
	const view = rutas[location.hash];
	if (!view) {
		location.replace('#/incidencias');
		return;
	}
	app.innerHTML = await view();
};
window.addEventListener('hashchange', router);
app.addEventListener('click', async (e) => {
	console.log(e.target);
});

await router();
