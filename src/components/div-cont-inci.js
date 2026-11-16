import { cardInci } from './cont-inci';
export const divContIncis = () => {
	return `
    <div class="pt-4 grid grid-cols-4 gap-4">
        ${cardInci(5, 'Total Incidències')}
        ${cardInci(2, 'Obertes')}
        ${cardInci(2, 'En Procés')}
        ${cardInci(1, 'Tancades')}
    </div>
    `;
};
