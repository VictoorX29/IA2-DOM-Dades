import './style.css';
import { header } from './views/header';
import { footer } from './views/footer';
import { incidencias } from './views/incidencias';
document.querySelector('#header').innerHTML = header();
document.querySelector('#footer').innerHTML = footer();
const app = document.querySelector('#app');
app.innerHTML = incidencias();
