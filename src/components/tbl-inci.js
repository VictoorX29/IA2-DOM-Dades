import { incidencias } from '../data/incidencias-bd';
export const tblInci = () => {
	if (!incidencias.length) {
		return `
		<p>No hi ha incidències</p>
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
		${incidencias
			.map(
				(inc) =>
					`
			<tr class="hover:bg-gray-100 cursor-cell" data-inc="${inc.id}">
				<td>${inc.id}</td>
				<td>${inc.titol}</td>
				<td>${inc.descripcio}</td>
				<td><span class="tdSpan estat-${inc.estat}">${inc.estat}</span></td>
				<td><span class="tdSpan prio-${inc.prioritat}">${inc.prioritat}</span></td>
				<td>${inc.assignat}</td>
				<td>${inc.dataCreacio}</td>
				<td class="text-white">
					<a href="#/incidencias/${inc.id}/editar" class="bg-emerald-500 btnAction" data-id="${inc.id}" data-action="editar">Edita</a>
					<a href class="bg-red-500 btnAction" data-id="${inc.id}" data-action="eliminar">Elimina</a>
				</td>
			</tr>
			`,
			)
			.join('')}
		</tbody>
		`;
	};
	return `
	<div class="mt-3 overflow-hidden border border-gray-200 rounded-md flex-1 min-h-0 overflow-y-auto">
		<table class="w-full [&_th]:py-1.5 [&_th]:px-1 [&_td]:py-2 [&_td]:px-1 text-xs">
			${tblHead()}
			${tblBody()}
		</table>
	</div>
	`;
};
