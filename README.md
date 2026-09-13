# Steam to SteamDB Button

Userscript that adds SteamDB, GG.deals and PCGamingWiki buttons to Steam pages. / Userscript que añade botones a SteamDB, GG.deals y PCGamingWiki en las páginas de Steam.

**⚡ Quick install / Instalación rápida:** **[Install / Instalar](https://github.com/g31w0fw0rld/steam-to-steamdb-button/raw/main/steam-to-steamdb-button.user.js)** — also on / también en [GreasyFork](https://greasyfork.org/scripts/573564) · [OpenUserJS](https://openuserjs.org/scripts/g31w0fw0rldgmail.com/Steam_to_SteamDB_Button).

> You need a userscript manager first: [Violentmonkey](https://violentmonkey.github.io/) (open source) or [Tampermonkey](https://www.tampermonkey.net/). On Chrome and Edge, also turn on **Allow user scripts** on the extension's own page in `chrome://extensions` — without it nothing runs. Step-by-step under [English](#english).
>
> Necesitas antes un gestor de userscripts: [Violentmonkey](https://violentmonkey.github.io/) (código abierto) o [Tampermonkey](https://www.tampermonkey.net/). En Chrome y Edge, activa además **Allow user scripts** en la página de la propia extensión en `chrome://extensions`; sin eso no se ejecuta nada. Pasos detallados en [Español](#español).

![The three buttons in their own row below the action bar on a Steam game page](docs/screenshot-app.png)

*Game page (`/app/`): the buttons get their own row below Steam's action bar, instead of crowding Follow / Ignore / Wishlist. / Página de juego (`/app/`): los botones reciben su propia fila bajo la barra de acciones de Steam, en vez de apretujarse con Follow / Ignore / Wishlist.*

<img src="docs/screenshot-app-mobile.png" width="375" alt="The three buttons in their own row on a game page at phone width">

*The same row on a phone: Steam's mobile stylesheet stacks its own buttons into a column, and the script overrides it so the three stay on one line instead of taking three. / El mismo renglón en un móvil: la hoja de estilos móvil de Steam apila sus propios botones en columna, y el script la sobreescribe para que los tres sigan en una línea en vez de llevarse tres.*

![The three buttons below the purchase header of a Steam bundle page](docs/screenshot-bundle.png)

![The same three buttons in the second purchase area of that bundle, after the list of what it includes](docs/screenshot-bundle-buy.png)

![A Steam package page with both purchase areas, each with its own row of three buttons](docs/screenshot-sub.png)

*Bundles (`/bundle/`) and packages (`/sub/`): the buttons go into the purchase area, right under the price — and these pages have two of those, one above the list of what the lot includes and one after it, so each gets its own row. / Bundles (`/bundle/`) y paquetes (`/sub/`): los botones entran en la zona de compra, justo bajo el precio —y estas fichas traen dos, una encima del listado de lo que trae el lote y otra después, así que cada una recibe su propia fila—.*

<img src="docs/screenshot-bundle-mobile.png" width="375" alt="The top purchase area of a bundle on a phone, with the three buttons in one row"> <img src="docs/screenshot-bundle-buy-mobile.png" width="375" alt="The second purchase area of the same bundle on a phone, with its own row">

<img src="docs/screenshot-sub-mobile.png" width="375" alt="The top purchase area of a package on a phone"> <img src="docs/screenshot-sub-buy-mobile.png" width="375" alt="The second purchase area of the same package on a phone">

*The same two areas on a phone, on a bundle and on a package: both are there, as they are on a desktop, and both keep their row —with PCGamingWiki cut to PCGW so the three fit across the screen—. / Las mismas dos zonas en un móvil, en un bundle y en un paquete: las dos siguen ahí, como en escritorio, y las dos conservan su fila —con PCGamingWiki recortado a PCGW para que los tres quepan a lo ancho—.*

## English

### What it does

Adds three buttons to Steam **game** (`/app/`), **bundle** (`/bundle/`) and **package** (`/sub/`) pages:

- **[SteamDB](https://steamdb.info/)** — price history, technical data, package contents and change tracking. It links to **the matching page for that exact product**, not to a search: the type and the numeric id both come from the URL you are already on, so an `/app/` opens `steamdb.info/app/…` and a `/sub/` opens `steamdb.info/sub/…`.
- **[GG.deals](https://gg.deals/)** — where else that game is on sale, and for how much. It searches **by title among Steam-DRM deals only**, since that is the DRM of everything sold in this store, and it turns off the default store-rating floor so no offer is hidden from you.
- **[PCGamingWiki](https://www.pcgamingwiki.com/)** — compatibility, fixes, ultrawide and frame-rate notes. It searches for **the game itself**: without the edition suffix and, whenever the page belongs to another game — a DLC, a soundtrack, a demo, a package or a bundle — by that game, which is where PCGamingWiki documents it. Mods keep their own name.

Details worth knowing:

- **The last two are title searches, so they can miss**, and each says exactly that in its tooltip. The SteamDB button carries no tooltip: it is built from the ID in the URL and cannot miss, and the brand name already says where it goes.
- **The name comes from Steam's own API, in English.** The store translates product names — `/app/2358720/` is `Black Myth: Wukong` in English and `黑神话：悟空` in Chinese — while GG.deals and PCGamingWiki index in English, so the page title alone would search for something neither site has. The buttons are drawn straight away with the title read from the page (cleaned of the `Buy …` prefix, the `… on Steam` suffix and trademark symbols) and the two links are rewritten as soon as the English name arrives; if the API does not answer they simply stay as they were. Accents are dropped for GG.deals only, because it transliterates in its own index, and kept for PCGamingWiki, whose articles keep them.
- **Anything that belongs to another game sends PCGamingWiki to that game.** The wiki has no article per DLC, per soundtrack or per package, it documents them inside the game. On an `/app/` page the answer is the `fullgame` that Steam's API already returns, and the script does not look at the app's `type` at all: Steam fills `fullgame` in only when the page belongs to another one, so the same field covers DLC, soundtracks and demos. **Mods are the one exception: they keep their own name even when they do declare a `fullgame`** — the reason is the wiki's, not Steam's, because plenty of mods have their own article there and sending them to the base game would lose it. That exception is why *Arma II: DayZ Mod* stays on its own name. Reading the `type` instead would mean chasing a taxonomy that does not hold — the *UNDERTALE* soundtrack is a `dlc` and the *Cult of the Lamb* one is `music`, doing the same job. Most mods would have been untouched anyway, because Steam gives them no `fullgame`: *Age of Chivalry*, *Synergy*, *Eternal Silence* and the rest were never at risk, and each has its own PCGamingWiki article. A package or bundle holding a single game uses that game; with several inside — *The Orange Box* and its seven — there is no single game to point at, so the name of the package is kept. GG.deals does sell them separately, so it always gets the full name.
- **Placement follows each layout.** On game pages the script clones Steam's action container to open a separate row below it. Bundles and packages have **two** purchase areas — one at the top and another after the list of what the bundle includes — and the three buttons go into their own row inside **each** of them. That matters beyond convenience: the bottom one is where you end up after reading the list of what the lot includes, and a phone shows both areas just as the desktop does, so leaving either bare would send you scrolling to find the buttons.
- All three use Steam's own `btn_black btn_medium` classes, so they read as native Steam buttons rather than an add-on. They are real links, so middle-click and *copy link address* work.
- They open in a new tab, leaving the store page as you left it.

**Language:** the labels are brand names, the same in every language. The two tooltips come in **30 languages** — English, Spanish, Latin American Spanish, German, French, Italian, Dutch, Portuguese, Brazilian Portuguese, Polish, Russian, Ukrainian, Czech, Hungarian, Romanian, Bulgarian, Greek, Turkish, Swedish, Danish, Norwegian, Finnish, Japanese, Korean, Simplified Chinese, Traditional Chinese, Thai, Vietnamese, Indonesian and Malay — read from `<html lang>`, which is the language you picked in Steam's own selector, then from your browser if the page did not say, falling back to English.

**Install:**
1. Install a userscript manager: [Violentmonkey](https://violentmonkey.github.io/) (open source, Chrome/Edge/Firefox) or [Tampermonkey](https://www.tampermonkey.net/). On Chrome and Edge, also turn on **Allow user scripts** on the extension's own page in `chrome://extensions` — without it nothing runs.
2. Open the installer: [steam-to-steamdb-button.user.js](https://github.com/g31w0fw0rld/steam-to-steamdb-button/raw/main/steam-to-steamdb-button.user.js) (also on [GreasyFork](https://greasyfork.org/scripts/573564) and [OpenUserJS](https://openuserjs.org/scripts/g31w0fw0rldgmail.com/Steam_to_SteamDB_Button)).

**Sites:** `store.steampowered.com/app/*`, `/bundle/*`, `/sub/*`

## Español

### Qué hace

Añade tres botones en las páginas de **juego** (`/app/`), **bundle** (`/bundle/`) y **paquete** (`/sub/`) de Steam:

- **[SteamDB](https://steamdb.info/)** —historial de precios, datos técnicos, contenido de los paquetes y seguimiento de cambios—. Enlaza a **la página de ese producto concreto**, no a una búsqueda: el tipo y el id numérico salen de la URL en la que ya estás, así que un `/app/` abre `steamdb.info/app/…` y un `/sub/` abre `steamdb.info/sub/…`.
- **[GG.deals](https://gg.deals/)** —en qué otras tiendas está de oferta ese juego, y a cuánto—. Busca **por título y solo entre ofertas con DRM de Steam**, que es el DRM de todo lo que se vende en esta tienda, y desactiva el mínimo de valoración de tienda que trae por defecto para que no te esconda ninguna oferta.
- **[PCGamingWiki](https://www.pcgamingwiki.com/)** —compatibilidad, arreglos, ultrapanorámico y notas de frame rate—. Busca **el juego en sí**: sin el sufijo de edición y, siempre que la ficha pertenezca a otro juego —un DLC, una banda sonora, una demo, un paquete o un bundle—, por ese juego, que es donde PCGamingWiki lo documenta. Los mods se quedan con su nombre.

Detalles que conviene saber:

- **Los dos últimos buscan por nombre, así que pueden no acertar**, y cada uno lo dice tal cual en su tooltip. El de SteamDB no lleva tooltip: se construye con el ID de la URL y no puede fallar, y la marca ya dice a dónde va.
- **El nombre lo da la propia API de Steam, en inglés.** La tienda traduce los nombres de los productos —`/app/2358720/` es `Black Myth: Wukong` en inglés y `黑神话：悟空` en chino— mientras que GG.deals y PCGamingWiki están indexados en inglés, así que con el título de la página se buscaría algo que ninguno de los dos tiene. Los botones se pintan de inmediato con el título leído de la página (limpio del `Comprar …`, del `… en Steam` y de los símbolos de marca) y los dos enlaces se reescriben en cuanto llega el nombre en inglés; si la API no contesta, se quedan como estaban. Los acentos se quitan solo para GG.deals, porque translitera en su índice, y se conservan para PCGamingWiki, cuyos artículos sí los llevan.
- **Todo lo que pertenece a otro juego manda a PCGamingWiki a ese juego.** La wiki no tiene artículo por DLC, por banda sonora ni por paquete: los documenta dentro del juego. En una ficha `/app/` la respuesta es el `fullgame` que ya devuelve la API de Steam, y el script **no mira el `type`**: Steam solo rellena `fullgame` cuando la ficha pertenece a otra, así que ese mismo campo cubre los DLC, las bandas sonoras y los demos. **Los mods son la única excepción: se quedan con su nombre aunque sí declaren `fullgame`** —el motivo es de la wiki, no de Steam: hay muchos mods con artículo propio y mandarlos al juego base sería perderlo—. Por esa excepción *Arma II: DayZ Mod* conserva su nombre. Guiarse por el `type` sería perseguir una taxonomía que no se sostiene: la banda sonora de *UNDERTALE* es `dlc` y la de *Cult of the Lamb* es `music`, haciendo lo mismo. La mayoría de los mods no corría peligro de todos modos, porque Steam no les da `fullgame`: *Age of Chivalry*, *Synergy*, *Eternal Silence* y compañía nunca estuvieron en juego, y cada uno tiene su artículo en PCGamingWiki. Un paquete o bundle con un solo juego dentro usa ese juego; con varios —*The Orange Box* y sus siete— no hay un juego al que apuntar y se conserva el nombre del paquete. GG.deals sí los vende por separado, así que recibe siempre el nombre completo.
- **La colocación sigue cada maquetación.** En las páginas de juego el script clona el contenedor de acciones de Steam para abrir una fila aparte debajo. Los bundles y paquetes tienen **dos** zonas de compra —una arriba y otra al final, tras el listado de lo que incluye el lote— y los tres botones van en su propia fila dentro de **cada** una. No es solo comodidad: la de abajo es donde acabas tras leer el listado de lo que trae el lote, y un móvil muestra las dos zonas igual que el escritorio, así que dejar cualquiera de ellas pelada obligaría a buscar los botones desplazándose.
- Los tres usan las clases propias de Steam (`btn_black btn_medium`), así que parecen botones nativos y no un añadido. Son enlaces de verdad, así que funcionan el clic central y *copiar dirección del enlace*.
- Abren en una pestaña nueva y dejan la página de la tienda como estaba.

**Idioma:** las etiquetas son marcas, iguales en cualquier idioma. Los dos tooltips vienen en **30 idiomas** —inglés, español, español de Latinoamérica, alemán, francés, italiano, neerlandés, portugués, portugués de Brasil, polaco, ruso, ucraniano, checo, húngaro, rumano, búlgaro, griego, turco, sueco, danés, noruego, finés, japonés, coreano, chino simplificado, chino tradicional, tailandés, vietnamita, indonesio y malayo—, leídos del `<html lang>`, que es el idioma que elegiste en el propio selector de Steam, y luego del navegador si la página no lo dijera, con inglés como respaldo.

**Instalación:**
1. Instala un gestor de userscripts: [Violentmonkey](https://violentmonkey.github.io/) (código abierto, Chrome/Edge/Firefox) o [Tampermonkey](https://www.tampermonkey.net/). En Chrome y Edge, activa además **Allow user scripts** en la página de la propia extensión en `chrome://extensions`; sin eso no se ejecuta nada.
2. Abre el instalador: [steam-to-steamdb-button.user.js](https://github.com/g31w0fw0rld/steam-to-steamdb-button/raw/main/steam-to-steamdb-button.user.js) (también en [GreasyFork](https://greasyfork.org/scripts/573564) y [OpenUserJS](https://openuserjs.org/scripts/g31w0fw0rldgmail.com/Steam_to_SteamDB_Button)).

**Sitios:** `store.steampowered.com/app/*`, `/bundle/*`, `/sub/*`

## Privacy / Privacidad

**EN:** the script sends nothing to third parties or to the author. From the page it reads only the type and ID (app/bundle/sub) in the URL and the product title, both used to build the links. It declares `@grant none`, so it has no access to the userscript manager's privileged APIs. It asks **Steam's own store API** — the same site you are already on, so no cross-origin request is involved — for the English name of the product you are looking at; that call carries only the id from the URL, goes out with `credentials: 'omit'` so no cookie or session travels with it, and its answer is kept in `localStorage` for 30 days so the same product is not asked twice. One request does leave your browser towards a third party: the GG.deals button shows that site's favicon, loaded from `gg.deals`, so GG.deals sees a plain image request when the button is drawn — nothing about which game you are looking at. The SteamDB and PCGamingWiki logos are inline SVG and request nothing. You only visit any of the three sites if you click.

**ES:** el script no envía nada a terceros ni al autor. De la página lee solo el tipo y el ID (app/bundle/sub) de la URL y el título del producto, y con eso arma los enlaces. Declara `@grant none`, así que no tiene acceso a las APIs privilegiadas del gestor de userscripts. Le pregunta a **la propia API de la tienda de Steam** —el mismo sitio en el que ya estás, así que no hay petición entre dominios— el nombre en inglés del producto que estás viendo; esa llamada lleva solo el id de la URL, sale con `credentials: 'omit'` así que no viaja ninguna cookie ni sesión, y su respuesta se guarda en `localStorage` 30 días para no preguntar dos veces por el mismo producto. Sí sale una petición de tu navegador hacia un tercero: el botón de GG.deals muestra el favicon de ese sitio, cargado desde `gg.deals`, así que GG.deals ve una petición de imagen corriente al dibujarse el botón —nada sobre qué juego estás viendo—. Los logos de SteamDB y PCGamingWiki son SVG en línea y no piden nada. Solo visitas cualquiera de los tres sitios si haces clic.

## Support / Apoyar

This is part of something I'm building to grow. If it helps you and you'd like to support it, you can tip me on **[Ko-fi](https://ko-fi.com/g31w0fw0rld)** —only if you want—; and if a cause needs it more than I do, help that one instead.

Esto es parte de algo que estoy construyendo para crecer. Si te sirve y quieres apoyar, puedes invitarme un café en **[Ko-fi](https://ko-fi.com/g31w0fw0rld)** —solo si quieres—; y si hay una causa que lo necesite más que yo, ayúdala a ella.

---
Author / Autor: **g31w0fw0rld** · License / Licencia: **MIT**
