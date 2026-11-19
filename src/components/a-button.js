export const abutton = (link, text) => {
	return `
    <a href="${link}" class="text-sm bg-blue-600 hover:bg-blue-500 active:scale-95 active:bg-blue-700 transition text-white px-3 py-2 rounded-sm cursor-pointer w-fit">${text}</a>
    `;
};
