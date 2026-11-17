import './style.css';
import { header } from './views/header';
import { footer } from './views/footer';
import { incidenciasHome } from './views/incidencias-home';
document.querySelector('#header').innerHTML = header();
document.querySelector('#footer').innerHTML = footer();
const app = document.querySelector('#app');
app.innerHTML = incidenciasHome();
