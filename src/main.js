import './style.css';
import { header } from './views/header';
import { footer } from './views/footer';
import './router';
document.querySelector('#header').innerHTML = header();
document.querySelector('#footer').innerHTML = footer();
