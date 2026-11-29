import {
	estats,
	getIncidenciasId,
	prioritats,
} from '../services/incidencias-service';
import { escapar } from '../utils/escapar';

export const incidenciasForm = (id) => {
	const inci = getIncidenciasId(id);

	return `
	<div class="w-full max-w-xl mx-auto mt-4 flex flex-col gap-4 border border-gray-200 rounded-lg p-6 shadow-sm">
	<h2 class="text-2xl font-medium">${inci ? `Editar incidència ${inci.id}` : 'Nova incidència'}</h2>
	<form id="form-inci" novalidate class="[&_[aria-invalid=true]]:border-red-500 flex flex-col gap-3 [&_label]:flex [&_label]:flex-col [&_label]:gap-1 [&_input]:border [&_input]:border-gray-300 [&_input]:rounded-md [&_input]:p-1.5 [&_textarea]:border [&_textarea]:border-gray-300 [&_textarea]:rounded-md [&_textarea]:p-1.5 [&_select]:border [&_select]:border-gray-300 [&_select]:rounded-md [&_select]:p-1.5">
		<input type="hidden" id="form-id" name="id" value="${inci ? inci.id : ''}">

		<label>
			Títol
			<input type="text" id="form-titol" name="titol" aria-describedby="form-titol-error" required value="${inci ? escapar(inci.titol) : ''}">
		</label>
		<p id="form-titol-error" class="text-red-600 text-sm"></p>

		<label>
			Descripció
			<textarea id="form-descripcio" name="descripcio" aria-describedby="form-descripcio-error" rows="4" required>${inci ? escapar(inci.descripcio) : ''}</textarea>
		</label>
		<p id="form-descripcio-error" class="text-red-600 text-sm"></p>

		<label>
			Estat
			<select id="form-estat" name="estat" aria-describedby="form-estat-error" required>
				${estats
					.map(
						(e) =>
							`<option value="${e}" ${inci && inci.estat === e ? 'selected' : ''}>${e}</option>`,
					)
					.join('')}
			</select>
		</label>
		<p id="form-estat-error" class="text-red-600 text-sm"></p>

		<label>
			Prioritat
			<select id="form-prioritat" name="prioritat" aria-describedby="form-prioritat-error" required>
				${prioritats
					.map(
						(p) =>
							`<option value="${p}" ${inci && inci.prioritat === p ? 'selected' : ''}>${p}</option>`,
					)
					.join('')}
			</select>
		</label>
		<p id="form-prioritat-error" class="text-red-600 text-sm"></p>

		<label>
			Assignat
			<input type="text" id="form-assignat" name="assignat" aria-describedby="form-assignat-error" required value="${inci ? escapar(inci.assignat) : ''}">
		</label>
		<p id="form-assignat-error" class="text-red-600 text-sm"></p>

		<p id="form-error" class="text-red-600 text-sm" role="alert"></p>

		<div class="mt-2 w-auto gap-2 grid grid-cols-2 text-center">
			<button type="submit" class="bg-emerald-500 hover:bg-emerald-400 active:bg-emerald-600 active:scale-95 transition rounded-md px-3 py-1.5 cursor-pointer">
				${inci ? 'Desar canvis' : 'Afegir incidència'}
			</button>
			<a class="bg-red-500 hover:bg-red-400 active:bg-red-600 active:scale-95 transition rounded-md px-3 py-1.5 cursor-pointer" href="${inci ? `#/incidencias/${inci.id}` : '#/incidencias'}">Cancel·lar</a>
		</div>
		
	</form>
	</div>`;
};
