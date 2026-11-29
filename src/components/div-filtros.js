export const divFiltros = (estat, prioritat) => {
	return `
	<div class="border border-gray-300 rounded-md p-4 grid grid-cols-3 gap-2">
        <div class="flex flex-col gap-1">
            <label for="filtre-estat" class="text-sm">Estat</label>
            <select id="filtre-estat" class="slcFilt border-gray-200">
                <option value="tots">Tots</option>
                <option value="Obert" ${estat === 'Obert' ? 'selected' : ''}>Obert</option>
                <option value="En Procés" ${estat === 'En Procés' ? 'selected' : ''}>En Procés</option>
                <option value="Tancat" ${estat === 'Tancat' ? 'selected' : ''}>Tancat</option>
            </select>
        </div>
        <div class="flex flex-col gap-1">
            <label for="filtre-prioritat" class="text-sm">Prioritat</label>
            <select id="filtre-prioritat" class="slcFilt border-gray-200">
                <option value="totes">Totes</option>
                <option value="Baixa" ${prioritat === 'Baixa' ? 'selected' : ''}>Baixa</option>
                <option value="Mitjana" ${prioritat === 'Mitjana' ? 'selected' : ''}>Mitjana</option>
                <option value="Alta" ${prioritat === 'Alta' ? 'selected' : ''}>Alta</option>
            </select>
        </div>
        <div class="flex items-end w-full">
            <button type="button" data-action="netejar"
                class="slcFilt border-gray-600 bg-gray-600 text-white cursor-pointer hover:bg-gray-500 active:bg-gray-700 active:scale-95 transition">
                Netejar filtres
            </button>
        </div>
    </div>
	`;
};
