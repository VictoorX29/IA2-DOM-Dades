export const divFiltros = () => {
	return `
	<div class="border border-gray-300 rounded-md p-4 grid grid-cols-3 gap-2">
        <div class="flex flex-col gap-1">
            <p class="text-sm">Estat</p>
            <select class="slcFilt border-gray-200">
                <option value="tots">Tots</option>
                <option value="obert">Obert</option>
                <option value="proces">En Procés</option>
                <option value="tancat">Tancat</option>
            </select>
        </div>
        <div class="flex flex-col gap-1">
            <p class="text-sm">Prioritat</p>
            <select class="slcFilt border-gray-200">
                <option value="totes">Totes</option>
                <option value="baixa">Baixa</option>
                <option value="mitjana">Mitjana</option>
                <option value="alta">Alta</option>
            </select>
        </div>
        <div class="flex items-end w-full">
            <button
                class="slcFilt border-gray-600 bg-gray-600 text-white cursor-pointer hover:bg-gray-500 active:bg-gray-700 active:scale-95 transition">
                Netejar filtres
            </button>
        </div>
    </div>
	`;
};
