import { totalIncidencias } from '../services/incidencias-service';
import { escapar } from '../utils/escapar';
export const tblInci = (llista) => {
	if (!totalIncidencias()) {
		return `
		<p class="mt-3">No hi ha incidències</p>
		`;
	}
	if (!llista.length) {
		return `
		<p class="mt-3">Cap incidència coincideix amb els filtres</p>
		`;
	}
	const tblHead = () => {
		return `
		<thead class="bg-gray-200 border-b border-gray-300 sticky top-0">
			<tr class="text-left">
				<th>Nº Inc</th>
				<th>Títol</th>
				<th>Descripció</th>
				<th>Estat</th>
				<th>Prioritat</th>
				<th>Assignat</th>
				<th>Data</th>
				<th>Accions</th>
			</tr>
		</thead>
		`;
	};
	const tblBody = () => {
		return `
		<tbody class="divide-y divide-gray-200 bg-gray-50">
		${llista
			.map(
				(i) =>
					`
			<tr class="hover:bg-gray-100 cursor-cell" data-inc="${i.id}">
				<td>${i.id}</td>
				<td class="whitespace-normal">${escapar(i.titol)}</td>
				<td class="whitespace-normal">${escapar(i.descripcio)}</td>
				<td><span class="tdSpan estat-${i.estat}">${i.estat}</span></td>
				<td><span class="tdSpan prio-${i.prioritat}">${i.prioritat}</span></td>
				<td class="whitespace-normal">${escapar(i.assignat)}</td>
				<td>${i.dataCreacio}</td>
				<td class="text-white">
					<a href="#/incidencias/${i.id}/editar" class="bg-emerald-500 btnAction" data-id="${i.id}" data-action="editar">Edita</a>
					<button type="button" class="bg-red-500 btnAction cursor-pointer" data-id="${i.id}" data-action="eliminar">Elimina</button>
				</td>
			</tr>
			`,
			)
			.join('')}
		</tbody>
		`;
	};
	return `
	<div class="mt-3 overflow-hidden border border-gray-200 rounded-md flex-1 min-h-0 overflow-y-auto overflow-x-auto">
		<table class="w-full [&_th]:py-1.5 [&_th]:px-1 [&_td]:py-2 [&_td]:px-1 text-xs whitespace-nowrap">
			${tblHead()}
			${tblBody()}
		</table>
	</div>
	`;
};
