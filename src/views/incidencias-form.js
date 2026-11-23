import { abutton } from '../components/a-button';
import { incidencias } from '../data/incidencias-bd';

const estats = ['Obert', 'En Procés', 'Tancat'];
const prioritats = ['Baixa', 'Mitjana', 'Alta'];

export const incidenciasForm = (id) => {
	const inci = incidencias.find((i) => i.id === id) ?? null;

	return `
	${abutton('#/incidencias', 'Tornar')}
	<div class="w-full max-w-xl mx-auto mt-4 flex flex-col gap-4 border border-gray-200 rounded-lg p-6 shadow-sm">
	<h2 class="text-2xl font-medium">${inci ? `Editar incidència ${inci.id}` : 'Nova incidència'}</h2>
	<form id="form-inci" class="flex flex-col gap-3 [&_label]:flex [&_label]:flex-col [&_label]:gap-1 [&_input]:border [&_input]:border-gray-300 [&_input]:rounded-md [&_input]:p-1.5 [&_textarea]:border [&_textarea]:border-gray-300 [&_textarea]:rounded-md [&_textarea]:p-1.5 [&_select]:border [&_select]:border-gray-300 [&_select]:rounded-md [&_select]:p-1.5">
		<input type="hidden" name="id" value="${inci ? inci.id : ''}">

		<label>
			Títol
			<input type="text" name="titol" required value="${inci ? inci.titol : ''}">
		</label>

		<label>
			Descripció
			<textarea name="descripcio" rows="4" required>${inci ? inci.descripcio : ''}</textarea>
		</label>

		<label>
			Estat
			<select name="estat" required>
				${estats
					.map(
						(e) =>
							`<option value="${e}" ${inci && inci.estat === e ? 'selected' : ''}>${e}</option>`,
					)
					.join('')}
			</select>
		</label>

		<label>
			Prioritat
			<select name="prioritat" required>
				${prioritats
					.map(
						(p) =>
							`<option value="${p}" ${inci && inci.prioritat === p ? 'selected' : ''}>${p}</option>`,
					)
					.join('')}
			</select>
		</label>

		<label>
			Assignat
			<input type="text" name="assignat" required value="${inci ? inci.assignat : ''}">
		</label>

		<label>
			Data de creació
			<input type="date" name="dataCreacio" required value="${inci ? inci.dataCreacio : ''}">
		</label>

		<button type="submit" class="bg-emerald-500 hover:bg-emerald-400 active:bg-emerald-600 active:scale-95 transition text-white rounded-md px-3 py-1.5 mt-2 cursor-pointer">
			${inci ? 'Desar canvis' : 'Afegir incidència'}
		</button>
	</form>
	</div>`;
};
