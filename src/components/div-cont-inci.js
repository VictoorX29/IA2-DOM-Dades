import { getIncidencias } from '../services/incidencias-service';
import { cardInci } from './cont-inci';
export const divContIncis = () => {
	const incidencias = getIncidencias('tots', 'totes');
	return `
    <div class="pt-4 grid grid-cols-4 gap-4">
        ${cardInci(incidencias.length, 'Total Incidències')}
        ${cardInci(
					incidencias.filter((i) => i.estat === 'Obert').length,
					'Obertes',
				)}
        ${cardInci(
					incidencias.filter((i) => i.estat === 'En Procés').length,
					'En Procés',
				)}
        ${cardInci(
					incidencias.filter((i) => i.estat === 'Tancat').length,
					'Tancades',
				)}
    </div>
    `;
};
