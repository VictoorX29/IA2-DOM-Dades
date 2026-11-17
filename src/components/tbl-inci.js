import { incidencias } from '../data/incidencias-bd';
export const tblInci = () => {
	if (!incidencias.length) {
		return `
		<p>No hay incidencias</p>
		`;
	}
	const tblHead = () => {
		return `
		<thead class="text-sm bg-gray-100">
			<tr>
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
		<tbody class="text-xs">
		${incidencias
			.map(
				(inc) =>
					`
			<tr>
				<td>${inc.id}</td>
				<td>${inc.titol}</td>
				<td>${inc.descripcio}</td>
				<td>${inc.estat}</td>
				<td>${inc.prioritat}</td>
				<td>${inc.assignat}</td>
				<td>${inc.dataCreacio}</td>
				<td>
					<a href="">Edita</a>
					<a href="">Elimina</a>
				</td>
			</tr>
			`,
			)
			.join('')}
		</tbody>
		`;
	};
	return `
	<div class="w-full pt-3">
		<table class="">
			${tblHead()}
			${tblBody()}
		</table>
	</div>
	`;
};
