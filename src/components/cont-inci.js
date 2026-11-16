export const cardInci = (numero, texto) => {
	return `
    <div class="flex flex-col gap-1 border border-gray-300 rounded-md items-center py-3">
		<p class="font-bold text-4xl">${numero}</p>
		<p class="text-xs text-gray-700">${texto}</p>
	</div>`;
};
