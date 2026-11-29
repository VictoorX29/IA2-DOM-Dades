# IA2 - DOM i Dades · Gestor d'incidències

Aplicació SPA feta amb Vite, JavaScript i Tailwind CSS per gestionar incidències informàtiques amb rutes hash.

Repositori: https://github.com/VictoorX29/IA2-DOM-Dades

## Instal·lació

```bash
npm install
```

## Scripts

| Script            | Descripció                        |
| ----------------- | --------------------------------- |
| `npm run dev`     | Servidor de desenvolupament       |
| `npm run build`   | Compilació de producció a `dist/` |
| `npm run preview` | Revisió de la versió compilada    |

## Estructura

```
src/
├── main.js                       # Punt d'entrada: estils, capçalera, peu i router
├── router.js                     # Rutes hash, hashchange i delegació d'esdeveniments a #app
├── components/                   # Peces reutilitzables (botó, taula, filtres, comptadors)
├── views/                        # Vistes: llistat, detall, formulari, capçalera i peu
│   └── incidencias-form.js       # Formulari únic per a alta i edició
├── services/
│   └── incidencias-service.js    # Consulta, filtre, alta, edició, eliminació i desament a localStorage
└── data/
    └── incidencias-bd.js         # Dades de mostra (només si no hi ha res desat)
```

## Rutes

| Ruta                      | Vista                                            |
| ------------------------- | ------------------------------------------------ |
| `#/incidencias`           | Llistat                                          |
| `#/incidencias/nueva`     | Formulari d'alta                                 |
| `#/incidencias/ID`        | Detall                                           |
| `#/incidencias/ID/editar` | Formulari d'edició (mateix component que l'alta) |

Una ruta o un ID inexistent redirigeix al llistat.

## Persistència

Les dades es guarden a `localStorage` amb la clau `incidencies` (vegeu la secció E05). Per tornar a les dades de mostra, cal esborrar aquesta clau des de les DevTools (Application → Local Storage).

## Traçabilitat

| Exercici | Sessions   | Branca                      | Commits obligatoris (SHA) | PR (URL)                                                 | Etiqueta i SHA de merge    | Comprovacions/resultat                    |
| -------- | ---------- | --------------------------- | ------------------------- | -------------------------------------------------------- | -------------------------- | ----------------------------------------- |
| E01      | S2, S5, S6 | —                           | —                         | —                                                        | —                          | Fet abans d'aplicar el flux de l'enunciat |
| E02      | S3, S6     | `ia2/e02-vistes`            | —                         | [#1](https://github.com/VictoorX29/IA2-DOM-Dades/pull/1) | sense etiqueta · `5cb65d0` | Llistat, detall i rutes inexistents       |
| E03      | S3, S4, S6 | `ia2/e03-formulari`         | `b31bc46`, `c3b6bcd`      | [#3](https://github.com/VictoorX29/IA2-DOM-Dades/pull/3) | `v0.3.0` · `3b61e4a`       | Vegeu la secció E03                       |
| E04      | S2, S3, S5 | `ia2/e04-filtre-eliminacio` | `9a620dc`, `c3fcec4`      | [#4](https://github.com/VictoorX29/IA2-DOM-Dades/pull/4) | `v0.4.0` · `e8bdec1`       | Vegeu la secció E04                       |
| E05      | S5, S6     | `ia2/e05-persistencia`      | `26a6f62`                 | [#5](https://github.com/VictoorX29/IA2-DOM-Dades/pull/5) | `v1.0.0` · `98e48ab`       | Vegeu la secció E05                       |

## E03 — Formulari d'alta i edició (v0.3.0)

- Un sol component (`incidenciasForm`) per a l'alta i l'edició: el camp ocult `form-id` buit indica alta.
- `submit` gestionat amb delegació a `#app` i `preventDefault()`.
- Validació: títol, descripció i persona assignada obligatoris (`trim()`, no s'accepten només espais). L'estat i la prioritat han de ser a les llistes del servei.
- Cada camp té el seu missatge d'error (`aria-describedby`) i es marca amb `aria-invalid` (vora vermella). El focus va al primer camp amb error i un avís general a `#form-error` (`role="alert"`). Els valors escrits es conserven.
- Els textos de les dades (títol, descripció, assignat) s'escapen amb `escapar()` (`src/utils/escapar.js`) al llistat, al detall i al formulari.
- Alta: el servei genera l'ID (màxim + 1) i la data de creació (data local, `AAAA-MM-DD`).
- Edició: es conserven l'ID i la data de creació.
- Després de desar es mostra el detall de la incidència.
- `Cancel·lar` torna al detall (edició) o al llistat (alta) sense modificar dades.

### Comprovacions

| Prova                                                                         | Resultat                |
| ----------------------------------------------------------------------------- | ----------------------- |
| `npm run build`                                                               | ✅ Compila sense errors |
| Servei: l'alta genera un ID nou (string) i la data d'avui, i es pot consultar | ✅                      |
| Servei: l'edició conserva l'ID i la data de creació                           | ✅                      |
| Servei: editar un ID inexistent retorna `null`                                | ✅                      |
| Alta vàlida → detall de la nova incidència                                    | ✅                      |
| Alta invàlida: missatge d'error i valors conservats                           | ✅                      |
| Camps només amb espais → error                                                | ✅                      |
| Edició → detall actualitzat, mateix ID i data                                 | ✅                      |
| Cancel·lar alta i edició → sense canvis                                       | ✅                      |
| Canvi de fitxa (editar 1 → editar 2 → nova) amb camps i errors correctes      | ✅                      |
| Ús amb teclat (Tab, Enter)                                                    | ✅                      |
| Errors per camp: missatge, vora vermella i focus al primer error              | ✅                      |
| Títol `<b>hola</b> "x"` → es mostra com a text al llistat, detall i formulari | ✅                      |
| `npm run preview`                                                             | ✅                      |

## E04 — Eliminació i filtre per estat (v0.4.0)

- Botó `Elimina` amb `data-action="eliminar"` i `data-id`: s'elimina per l'ID estable de la incidència (`deleteIncidencia(id)` al servei), no per la posició de la fila.
- Abans d'eliminar es demana confirmació amb `confirm()`. Si es cancel·la, no es modifica res.
- Filtre per estat (Tots, Obert, En Procés, Tancat) i, com a extra, per prioritat (Totes, Baixa, Mitjana, Alta). Els resultats es calculen al servei amb `getIncidencias(estat, prioritat)`.
- El filtre actiu es guarda al router (`filtreEstat`, `filtrePrioritat`), així es manté després d'editar, eliminar o tornar al llistat. Els selects mostren l'opció activa (`selected`).
- `Netejar filtres` (`data-action="netejar"`) torna als valors inicials.
- Es distingeix la llista buida (`No hi ha incidències`) del filtre sense resultats (`Cap incidència coincideix amb els filtres`).
- Delegació d'esdeveniments a `#app` (`click` i `change`), registrada una sola vegada: cada acció s'executa un cop encara que es navegui repetidament.

### Comprovacions

| Prova                                                                      | Resultat                |
| -------------------------------------------------------------------------- | ----------------------- |
| `npm run build`                                                            | ✅ Compila sense errors |
| Eliminar i acceptar → desapareix del llistat                               | ✅                      |
| Eliminar i cancel·lar → la incidència es conserva                          | ✅                      |
| `Edita` obre el formulari (no el detall)                                   | ✅                      |
| Filtrar per Tots, Obert, En Procés i Tancat                                | ✅                      |
| Filtrar per prioritat i combinar estat + prioritat                         | ✅                      |
| Editar l'estat d'una coincidència del filtre → deixa de sortir en tornar   | ✅                      |
| Eliminar amb filtre actiu → el llistat s'actualitza i el filtre es manté   | ✅                      |
| Eliminar totes les d'un filtre → `Cap incidència coincideix amb els filtres` | ✅                    |
| Eliminar totes les incidències → `No hi ha incidències`                    | ✅                      |
| `Netejar filtres` → tornen a sortir totes                                  | ✅                      |
| Navegar diverses vegades i eliminar → una sola confirmació                 | ✅                      |
| `npm run preview`                                                          | ✅                      |

## E05 — Persistència i versió final (v1.0.0)

- El servei (`incidencias-service.js`) llegeix les dades de `localStorage` (clau `incidencies`) en carregar l'aplicació.
- Si la clau no existeix, es fan servir les dades de mostra. Si existeix, es fa servir el que hi ha desat, encara que sigui una llista buida (`[]`).
- Després de crear, editar o eliminar, el servei desa la llista amb `guardar()`. El router i les vistes no accedeixen directament a `localStorage`.
- Els comptadors de la capçalera també agafen les dades del servei.

### Comprovacions

| Prova                                                             | Resultat                |
| ----------------------------------------------------------------- | ----------------------- |
| `npm run build`                                                   | ✅ Compila sense errors |
| Primera càrrega sense la clau → surten les dades de mostra        | ✅                      |
| Crear una incidència i recarregar → es conserva amb el mateix ID  | ✅                      |
| Editar una incidència i recarregar → es conserven els canvis      | ✅                      |
| Eliminar una incidència i recarregar → no torna a sortir          | ✅                      |
| Eliminar-les totes i recarregar → la llista buida es conserva     | ✅                      |
| Recarregar al detall (`#/incidencias/ID`) → es mostra la fitxa    | ✅                      |
| `npm run preview`                                                 | ✅                      |

## Limitacions conegudes

- No es controlen els errors de `localStorage`: si les dades desades estan malmeses (JSON incorrecte), l'aplicació no carrega.
- Els comptadors de la capçalera es pinten un sol cop en carregar i no s'actualitzen fins a recarregar.
- Les rutes i alguns noms de fitxer són en castellà (`incidencias`, `nueva`) en lloc dels de l'enunciat (`incidencies`, `nova`).
