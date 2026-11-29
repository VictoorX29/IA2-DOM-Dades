import { divContIncis } from '../components/div-cont-inci';
export const header = () => {
	return `
    <div class="bg-blue-600 text-white rounded-sm">
        <div class="text-center py-5">
            <h1 class="text-3xl font-semibold">
                🔧 Gestor d'Incidències Informàtiques
            </h1>
            <small>Sistema de gestió d'incidències per al departament d'IT</small>
        </div>
    </div>
    ${divContIncis()}
    `;
};
