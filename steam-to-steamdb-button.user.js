// ==UserScript==
// @name         Steam to SteamDB Button
// @namespace    https://store.steampowered.com/
// @version      1.4.8
// @description  Lookup buttons for Steam pages. Deciding whether to buy means leaving the store —price history on SteamDB, a cheaper key on GG.deals, whether it actually runs on PCGamingWiki— and retyping a name the store has already translated for you. The three buttons are there instead, aimed at that exact product, and each says in its tooltip when it can only search. It reads the page and links out; nothing else. The rest is in the repository. 30 languages.
// @icon         data:image/png;base64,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
// @author       g31w0fw0rld
// @license      MIT
// @match        https://store.steampowered.com/app/*
// @match        https://store.steampowered.com/bundle/*
// @match        https://store.steampowered.com/sub/*
// @downloadURL  https://github.com/g31w0fw0rld/steam-to-steamdb-button/raw/main/steam-to-steamdb-button.user.js
// @updateURL    https://github.com/g31w0fw0rld/steam-to-steamdb-button/raw/main/steam-to-steamdb-button.user.js
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    // =============================================
    // CONSTANTES
    // =============================================
    const STEAMDB_BASE_URL = 'https://steamdb.info/';
    const PATH_REGEX = /\/(app|bundle|sub)\/(\d+)/;
    // El id se conserva por continuidad, pero SOLO lo lleva la primera fila: en
    // /sub/ y /bundle/ hay dos zonas de compra y por tanto dos filas, y repetir un id
    // sería HTML inválido. Lo que viste el estilo es la clase, que sí llevan todas.
    const STEAMDB_BUTTON_ID = 'steamdbButtonContainer';
    const ROW_CLASS = 'sdbx-row';
    const STYLES_ID = 'steamdbButtonStyles';
    const ICON_CLASS = 'sdbx-ico';
    const LABEL_LONG_CLASS = 'sdbx-long';
    const LABEL_SHORT_CLASS = 'sdbx-short';
    // El mismo corte que usa la tienda para su maqueta de móvil (game_mob.css), y
    // se copia a propósito: por debajo de aquí es donde ella pone la fila de
    // acciones en columna, así que es exactamente el tramo que hay que rehacer.
    const MOBILE_MAX_WIDTH = 500;
    // Clase con la que la tienda viste sus propios tooltips. Es literalmente lo que
    // cada ficha le pasa a SetupTooltips() en su DOMContentLoaded, así que pasarla
    // aquí es lo que hace que el nuestro salga idéntico y no un div sin estilo.
    // Su CSS (store.css) le da max-width 275px, white-space normal y word-wrap, o
    // sea que los textos largos de aquí abajo caben sin retocarlos.
    const STEAM_TOOLTIP_CLASS = 'store_tooltip';

    // GG.deals filtra por DRM con un bitmask numérico en la query, no por nombre:
    // 1 Steam, 8 GOG, 16 sin DRM, 32 otros, 128 Microsoft Store. Aquí solo interesa
    // Steam, que es el DRM de todo lo que se vende en esta tienda.
    // Va a /deals/ (la lista de ofertas), que es la que acepta el filtro de DRM;
    // /games/ lo ignora. Y minRating=0 desactiva el mínimo de valoración de tienda
    // que trae por defecto, que si no esconde parte de las ofertas.
    const GGDEALS_SEARCH_URL = 'https://gg.deals/deals/';
    const GGDEALS_STEAM_DRM = '1';
    const GGDEALS_MIN_RATING = '0';
    const PCGW_SEARCH_URL = 'https://www.pcgamingwiki.com/w/index.php';

    // Nombre en inglés. El de la ficha NO sirve: Steam traduce el nombre del propio
    // producto en varios idiomas —/app/2358720/ da "Black Myth: Wukong" con
    // ?l=english, "黑神话：悟空" con ?l=schinese y "黒神話：悟空" con ?l=japanese, y el
    // sub 847489 hace lo mismo—, mientras que GG.deals y PCGamingWiki están
    // indexados en inglés. El slug canónico tampoco salva: se construye del nombre
    // localizado, así que en chino la ficha se anuncia como /app/2358720/_/.
    //
    // Cada tipo de página tiene su endpoint, los tres MISMO-ORIGEN —por eso
    // `@grant none` sobrevive: no hay petición cross-origin que autorizar— y los
    // tres aceptan `l=english`. Las respuestas no tienen la misma forma, de ahí que
    // cada entrada traiga también cómo sacarle el nombre.
    // `pick` devuelve { name, baseName }. `baseName` es el nombre del juego al que
    // pertenece la ficha cuando esta no es el juego suelto. PCGamingWiki documenta
    // el juego y no el empaquetado —no tiene artículo por DLC, por paquete ni por
    // bundle—, así que ese botón busca el juego; GG.deals sí los vende por separado
    // y se queda con el nombre propio.
    //
    // Cada tipo lo saca de un sitio, y los tres del mismo JSON que ya se pedía:
    //   /app/    `filters=basic` trae `fullgame`, que Steam rellena SOLO cuando la
    //            ficha pertenece a otra: el appid 2060310 (REDmod) responde
    //            fullgame { appid: 1091500, name: "Cyberpunk 2077" }. Del `type` se
    //            mira UNA sola cosa, la excepción de los mods; ver abajo.
    //            Fiarse de `fullgame` y no de una lista de tipos es lo que hace que
    //            entren casos que se perdían cuando solo se aceptaba "dlc":
    //              2015890 type "music" -> Cult of the Lamb   (banda sonora)
    //              4329470 type "demo"  -> el juego que demuestra
    //            porque la taxonomía de Steam no se sostiene como criterio: la banda
    //            sonora de UNDERTALE (391570) es type "dlc" y la de Cult of the Lamb
    //            es "music", haciendo lo mismo. Con `fullgame` entran también los
    //            tipos que Valve invente, sin lista que mantener.
    //
    //            **La excepción son los MODS (`type` "mod"), que se quedan con su
    //            propio nombre aunque declaren `fullgame`.** El motivo es de
    //            PCGamingWiki, no de Steam: hay mods con artículo propio en la wiki
    //            —Age of Chivalry, Synergy, Eternal Silence, Smashball, D.I.P.R.I.P.,
    //            Insurgency: MIC—, y mandarlos al juego base sería perder justo la
    //            página que les corresponde. Esos seis no declaran `fullgame`, así
    //            que para ellos no hacía falta la excepción; sí para "Arma II: DayZ
    //            Mod" (224580), que sí lo declara. Se llegó a publicar sin ella en
    //            1.4.3 y se revirtió en 1.4.4. No volver a «arreglarlo».
    //   /sub/    `apps` es la lista de juegos del paquete, CON su nombre. Solo sirve
    //            si hay exactamente uno: el sub 847489 trae Black Myth: Wukong y se
    //            resuelve, mientras que el 469 (The Orange Box) trae siete y no hay
    //            un juego al que mandar a PCGamingWiki.
    //   /bundle/ `appids`, misma regla del único elemento, pero SIN nombre: ese hay
    //            que ir a buscarlo aparte (ver fetchEnglishNames).
    // `type` de las fichas que son un mod, la única excepción a fiarse de `fullgame`.
    const STEAM_TYPE_MOD = 'mod';
    const NAME_SOURCES = {
        app: {
            url: (id) => `/api/appdetails?appids=${id}&l=english&filters=basic`,
            pick: (json, id) => {
                const data = json?.[id]?.success ? json[id].data : null;
                if (!data?.name) return null;
                return {
                    name: data.name,
                    baseName: data.type === STEAM_TYPE_MOD ? '' : (data.fullgame?.name || '')
                };
            }
        },
        sub: {
            url: (id) => `/api/packagedetails?packageids=${id}&l=english`,
            pick: (json, id) => {
                const data = json?.[id]?.success ? json[id].data : null;
                if (!data?.name) return null;
                const apps = Array.isArray(data.apps) ? data.apps : [];
                return {
                    name: data.name,
                    baseName: apps.length === 1 ? (apps[0].name || '') : ''
                };
            }
        },
        bundle: {
            url: (id) => `/actions/ajaxresolvebundles?bundleids=${id}&cc=US&l=english`,
            pick: (json) => {
                const bundle = Array.isArray(json) ? json[0] : null;
                if (!bundle?.name) return null;
                const appids = Array.isArray(bundle.appids) ? bundle.appids : [];
                return {
                    name: bundle.name,
                    baseName: '',
                    baseAppId: appids.length === 1 ? String(appids[0]) : ''
                };
            }
        }
    };
    // La caché evita repetir la llamada al volver a la misma ficha. El nombre en
    // inglés de un producto ya publicado no cambia casi nunca, así que 30 días es
    // conservador; el tope de entradas es para que no crezca sin fin.
    const NAME_CACHE_KEY = 'steam2steamdb-en-names';
    const NAME_CACHE_TTL = 30 * 24 * 60 * 60 * 1000;   // 30 días
    // Versión de lo que se guarda en la caché. **Súbela SIEMPRE que cambie lo que se
    // guarda o cómo se calcula.** Una entrada escrita por una versión anterior tiene
    // la misma forma, así que se lee como buena y devuelve el resultado VIEJO durante
    // 30 días: el arreglo se publica, el usuario actualiza y no ve ningún cambio en
    // las fichas que ya había visitado. Pasó con los mods de GOG en 1.5.2. Las
    // entradas sin este campo son de antes y cuentan como no encontradas; se vuelven
    // a pedir y se sobrescriben.
    // 3: ya no se guarda un bundle cuyo juego no contestó a la segunda petición;
    // los de antes pueden llevar ese baseName vacío congelado.
    const NAME_CACHE_SCHEMA = 3;
    const NAME_CACHE_MAX = 200;                        // entradas
    const NAME_TIMEOUT_MS = 8000;

    // Icono SVG oficial de SteamDB
    const STEAMDB_SVG = '<svg width="16" height="16" viewBox="0 0 128 128" class="octicon octicon-steamdb" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M63.9 0C30.5 0 3.1 11.9.1 27.1l35.6 6.7c2.9-.9 6.2-1.3 9.6-1.3l16.7-10c-.2-2.5 1.3-5.1 4.7-7.2 4.8-3.1 12.3-4.8 19.9-4.8 5.2-.1 10.5.7 15 2.2 11.2 3.8 13.7 11.1 5.7 16.3-5.1 3.3-13.3 5-21.4 4.8l-22 7.9c-.2 1.6-1.3 3.1-3.4 4.5-5.9 3.8-17.4 4.7-25.6 1.9-3.6-1.2-6-3-7-4.8L2.5 38.4c2.3 3.6 6 6.9 10.8 9.8C5 53 0 59 0 65.5c0 6.4 4.8 12.3 12.9 17.1C4.8 87.3 0 93.2 0 99.6 0 115.3 28.6 128 64 128c35.3 0 64-12.7 64-28.4 0-6.4-4.8-12.3-12.9-17 8.1-4.8 12.9-10.7 12.9-17.1 0-6.5-5-12.6-13.4-17.4 8.3-5.1 13.3-11.4 13.3-18.2 0-16.5-28.7-29.9-64-29.9zm22.8 14.2c-5.2.1-10.2 1.2-13.4 3.3-5.5 3.6-3.8 8.5 3.8 11.1 7.6 2.6 18.1 1.8 23.6-1.8s3.8-8.5-3.8-11c-3.1-1-6.7-1.5-10.2-1.5zm.3 1.7c7.4 0 13.3 2.8 13.3 6.2 0 3.4-5.9 6.2-13.3 6.2s-13.3-2.8-13.3-6.2c0-3.4 5.9-6.2 13.3-6.2zM45.3 34.4c-1.6.1-3.1.2-4.6.4l9.1 1.7a10.8 5 0 1 1-8.1 9.3l-8.9-1.7c1 .9 2.4 1.7 4.3 2.4 6.4 2.2 15.4 1.5 20-1.5s3.2-7.2-3.2-9.3c-2.6-.9-5.7-1.3-8.6-1.3zM109 51v9.3c0 11-20.2 19.9-45 19.9-24.9 0-45-8.9-45-19.9v-9.2c11.5 5.3 27.4 8.6 44.9 8.6 17.6 0 33.6-3.3 45.2-8.7zm0 34.6v8.8c0 11-20.2 19.9-45 19.9-24.9 0-45-8.9-45-19.9v-8.8c11.6 5.1 27.4 8.2 45 8.2s33.5-3.1 45-8.2z"></path></svg>';

    // Icono de GG.deals: favicon remoto (su CDN permite el hotlink). Si algún día
    // el CSP de Steam lo bloqueara, el onerror lo quita y queda solo la etiqueta.
    const GGDEALS_ICON_URL = 'https://gg.deals/favicon.ico';
    // Icono de PCGamingWiki: SVG inline. Su favicon.ico responde 403 al hotlink
    // (Cloudflare) desde otros dominios, así que como <img> remoto no se ve; el SVG
    // inline es markup y siempre pinta, sin depender del CSP ni del hotlink.
    const PCGW_ICON_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 827 1158" width="13" height="18" aria-hidden="true" style="vertical-align:middle;flex:0 0 auto"><path d="M0 166.2 448.9-1.1 827.4 56.1l0 1023.9 0.1 28.9L452.1 1158.9 0 1008.4z" fill="#365798"/><path d="M25.3 985.5 24.1 190.5 413 46.8 412 1107.6zM478.1 1108.6 478.3 52.3 788.1 94.3l0 975.8z" fill="#a5b6d9"/><path d="M215.5 737 41.5 727 40.3 420.5 215.9 404.1zm16.7-334.5 156.1-19.4-1.2 359.8-155.2-4.8zM39.3 399.9l0-194.4 176-57.4 1.2 232.1zm350.8-317.2 0.9 274.5-158.7 20.4 0-238zm-253 909.7 0-235.1 141.7 9.3 0 268.4zm247 80.8-17.3-6.4c3.8-22.5-18.9-31.9-19.1-5.7l-18.7-5.5c-0.9-22.1-13.9-31.7-21.2-6.8l-9.7-3-0.6-277.7 12.3 0.9c-4.3 27.5 23.5 28.2 20.3 1.7L350.4 772c-4.4 28.6 23.2 28.9 20.4 1.3l12.7 0.8zM42.8 751.1l82.2 5.9-0.5 108-81.9-11.2zm83.1 129.3-0.9 110.4-82.7-20.2 0-102.4zM494.3 70l278.6 36.6 0 950-278.3 35.1z" fill="#365798"/><path d="m279 507.5c-0.1-5.1 0-10 3.2-14.2 6 0.2 4.9 9.7 5 14.3 10.3 5.1 4.9-10.8 10.2-15.3 7.6-0.8-0.6 16 6.9 15.8 4.9-0.1 3.9-2.4 3.8-6.7-0.1-3.9 0.4-7.8 3.8-10.3 8.2 3.1 0.8 18.2 11.2 15.8 0-6.4-1-14.2 5.8-17.6 2.6 5.2-0.1 14.8 5.4 16.1 7.4 1.7 8.4 3.6 10.2 10.5 0.8 3.1-0.4 4.6 2.8 6.4 3.5 2 7.6 1.4 7.7 6.1 0.1 6.4-2.7 5.5-7.6 5.5-1.8 0-2.4 3.4-2.5 4.7-0.4 4.7 0.4 5.7 5 7 5.9 1.7 4.9 3.3 4.9 8.7 0 2.7 0.5 1.2-3.1 1.9-5.7 1.1-7 0.3-6.7 6.8 0.4 7.8 13.4 1.4 9.7 12.6-1.6 4.8-9.5 1.1-9.5 5.3 0 5.3-1.1 7.7 5.4 8.2 6.4 0.5 6 9.1 0.4 11-3.4 1.2-4.6-0.1-5.8 4-1.2 4.1-1.1 8.4-2.6 12.5-6.1 4.5-11.6-1.7-11.6 8.4 0 2.7-0.6 4.7-1.1 7.3-0.9 5-2.2 0.7-5.8 1.8-1-1.2 0-7.9 0-9.5 0-4.7-1.6-5.8-7-5.4-0.3 5.8-0.2 12-4.9 16.2-2.9-1.9-4-4.8-4.2-8.1-0.3-6.5 0.2-6.7-6.5-8.3-1.2 2.9-2 11.4-1.5 14.5-5.2 2.6-6-5.4-6-8.6 0-2.7 1.1-5.7-2.3-6.7-3.4-0.9-4.6 0.8-4.7 3.9-0.2 6.1-0.5 8.8-5.3 12.2-1.9-5.4-0.3-14.7-6.6-16.4-7-1.8-7.9-6.9-8-13.6-0.1-7.3-8.9-0.3-8.9-8.2 0-0.8-0.6-4.9 0-5.5 2.9-2.1 5.8 1.2 8.5 0.1 1.3-3.6 1.8-9-2.1-9.9-4-0.9-7.8-1.4-6.9-6 1.1-5.7 0.1-5.4 6.3-5.8 4.7-0.3 3-5.2 3.1-8.4-6.2-2.9-8.8 0.8-8.8-7.4 0-5.6-0.4-5.1 5.2-5.1 4.8 0 3.4-1.7 3.4-6.3 0-5.1-9.2-0.6-9.6-7.6-0.2-3 1-5.6 3.9-6.7 5.1-2 5.7-2.3 5.9-7.8 0.3-8 5.6-8.9 12-12.1l0 0 0 0zM88.3 368.3l24.3-92.2-15.7 7.5 21.6-79 25.5-7.3-19.1 53.1 19.2-10.3-55.7 128.3 0 0z" fill="#a5b6d9"/><path d="m278.8 317.9c1.2-3.2 2.5-6.5 3.8-9.9 13.8 5.9 26.4 10.2 40.6 1.9 13.7-8 22.8-24.3 28-38.8 10.2-28.4 10.2-66.8-8.3-91.8-22.5-30.5-54.5-14.5-69.8 13.9-4.7 8.8-11.2 31.3-12.1 45.3-0.5 6.9-0.2 14.1 0.8 21.3 1 8.1 5.2 16.5 4.2 24.7-0.3 2.5-1.8 4.1-4.6 4.6-16.7-28-7.6-72.9 4.9-100.6 12.5-27.6 47.9-55.5 75.9-29 25.7 24.2 28.2 68.1 21.3 100.3-6.2 28.8-26 71.4-61.9 68.2-6.4-0.6-19.1-3.8-22.7-10l0 0zM299.3 272c-3.2-11.6 11.5-19.5 14.8-28.4 1.9-5.2-0.1-9.6-2.2-14-4.9-2.6-9-1.1-10.8 4-3.2 8.9-6.5 14.9-12.6 22.1-3.3-13.7-1.4-29.1 6.6-40.9 4.3-6.3 12.9-9.4 19.4-6.9 20.5 7.8 14.2 42.7 5.3 56.4-4.7 7.3-12.7 7.6-20.5 7.6L299.3 272zm3.4-25.8c0.5 0.7 0.5 1.4 0.2 2-9.4 21.3-18.7 42.6-28.2 64-0.9-0.4-1.4-0.4-1.7-0.7-3.3-3.9-5.6-8.5-7.8-13.1-0.9-1.8 0.1-3.6 1.2-5.1l32.8-43.7c0.9-1.3 2-2.6 3.4-3.4l0 0z" fill="#a5b6d8"/><path d="m188.7 921.7c-6.1 11.9-4.4 25.1-6 38-9.7-2.4-16.7-21.7-18.6-30 1.7-9.9 6.9-17.2 12.9-24.9 2.8-3.6 3.7-7.2 1.9-11.4-0.7-1.6-0.6-3.6-2-4.9-8.7 1.5-13.9 8.2-19.9 14-6.7-7-5.2-33.4 0.2-41.1 8.4-1.5 15.8 1 22.6 5.8 5.3-5.2 5.6-10.3 0.9-15.7-3.6-4.1-14.7-8.9-16.7-13.1-1.6-6.3 10.2-27.5 17.3-27.2 7.8 11.5 12.4 24.5 15 38.1 2.7 1.1 5.1 2.1 8.2 1.5 1.6-15.5-1.9-30.3-6.8-44.8 0.5-0.5 0.8-0.9 1-0.9 8.6 0.6 16.8 2.3 23.4 8.6 14.9 14.2-11.5 41.7 0.4 58.4 10.7-10.3 10.5-23.1 18.6-34 8 10.3 15 31 13.7 44.1-6.9 8.3-12.4 13-28.9 14.2 0.5 3.7-1.8 7.2-0.8 11.5 8.8 9.4 18.5 7.9 30.1 7.2 1.6 8.2-6.7 33.6-12.9 39.7-12.6-5.7-19.1-17.9-26.1-29.1-2.5 1.9-4.6 3.7-6.4 6.1 1.7 12.9 18 29.3 15.9 40.7-5.5 2.6-11.4 4.3-17.7 3.4-6.2-0.9-8.7-4.3-10.2-10.9-3.3-14.7 3.2-32.8-9.2-43.3zm118.5 22.1 0-63.8 67.8 10.9 0 67.4zM307.1 804.2 375 811.3 375 878.1 307.1 868.2zm67.7 165.5 0 66.8-67.6-18.6 0-63.6zm-320.5-31.7 0-28.9 13.7 2 16.5-16.6 0.7 67.6-16.3-20.9z" fill="#a5b6d9"/><path d="m89.1 914.4c1.4-0.6 2.3-0.5 3.4-0.2 2.8 6.5 3.9 13.4 3.6 20.5-0.1 2.7-1.1 5.1-1.7 7.6-0.5 1.9-1.8 3-3.4 3.9-1.3-1.3-0.9-2.5-0.6-3.8 0.8-3.7 1.6-7.3 1.7-11.1 0.2-5.8-1.6-11.2-2.9-16.9l0 0 0 0zm7 42.4c-0.3-3.3 0.9-6.2 1.6-9.1 1-4.4 2.5-8.8 3.1-13.2 0.8-5.6-1-11-2.4-16.4-0.7-2.5-1.5-5-2.2-7.5-0.4-1.6-0.7-3.1 0.2-4.5 1.3-0.1 1.8 0.6 2.1 1.3 2.1 4.3 3.6 8.6 4.5 13.3 1 5.5 0.5 10.9 0.9 16.3 0.3 3.5-0.8 6.9-1.3 10.2-0.6 3.8-2.6 7.4-6.6 9.6l0 0zm7.6 10.4c-1.9-3.7-1.4-6.5-0.1-9.8 3.1-8.1 5.9-16.4 5.3-25.2-0.5-7.7-1.8-15.2-4.6-22.4-1.2-3-2.3-6.1-3.3-9 0.8-1.2 1.7-2 3.4-1.6 1.8 4.1 3.9 8.3 5.1 12.8 5 19 5 37.4-5.7 55.3l0 0z" fill="#a5b6d9"/><path d="m598.7 1047.1-70.3 8.4-0.2-378.8 70.5-3.8zM688.5 533.1c-11 50.3-65.8 45.6-78.3 2.8l-92.4 3.1-0.2-67.9 89.4-3.3c22.8-54 64.5-46.2 81.8 0.2l66.2 0.4 1.6 61.8zm-172.4-237.1 0-24 241.7 7.5 0.1 19.4z" fill="#a5b6d9"/><path d="m52.3 827.5 62.6 9.7-19.2-43.4-8.2 15-13.4-29.3-21.8 48.1zM116.4 788c0 4.4-3.5 7.9-7.9 7.9-4.4 0-7.9-3.5-7.9-7.9 0-4.4 3.5-7.9 7.9-7.9 4.4 0 7.9 3.5 7.9 7.9z" fill="#a5b6d9"/><ellipse cx="649.4" cy="501.8" rx="31" ry="51.8" fill="#365798"/><path d="m177.7 627.1c-1.8 3-1.6 6.7 0.4 9.3l-26.3 40 6.6-0.1 25-36.7c3.2 0.6 6.6-0.9 8.5-3.8 2.4-3.9 1.2-9-2.7-11.4-3.9-2.4-9-1.2-11.5 2.7zm-110.8 29.7-9.7 12.9 4.6 4.3 7.9-11 7.1 0.3c0.4 0.7 0.9 1.4 1.5 2 3.3 3.3 8.6 3.3 11.8 0 3.3-3.3 3.3-8.6 0-11.8-3.3-3.3-8.6-3.3-11.8 0-1 1-1.7 2.3-2.1 3.6zm20.1-68.7c-4.4 0-8 3.6-8 8 0 4.4 3.6 8 8 8 3.7 0 6.8-2.5 7.7-6l44.5 1.3 17.4 21.5c-0.2 0.8-0.4 1.6-0.4 2.4 0 4.6 3.8 8.4 8.4 8.4 4.6 0 8.4-3.8 8.4-8.4 0-4.6-3.8-8.4-8.4-8.4-1.5 0-2.9 0.4-4.1 1.1l-18.9-22.9-48-1.3c-1.4-2.2-3.9-3.7-6.8-3.7zm13.5 27c-4.6 0.1-8.3 4-8.1 8.6 0.1 4.6 4 8.3 8.6 8.1 3.3-0.1 6-2.1 7.3-4.9l22.2-0.5c1.4 2.9 4.4 4.8 7.8 4.7 4.6-0.1 8.3-4 8.1-8.6-0.1-4.6-4-8.3-8.6-8.1-3.6 0.1-6.6 2.5-7.7 5.7l-21.5 0.5c-1.2-3.3-4.4-5.7-8.1-5.6zm-26 16.7c0 4.4-3.6 8-8 8-4.4 0-8-3.6-8-8 0-4.4 3.6-8 8-8 4.4 0 8 3.6 8 8zM87.6 476.5c-3.5 0.2-6.4 2.5-7.5 5.6l-22.6 1 0.3 6.2 22.6-1c1.4 3 4.4 5 7.9 4.9 4.6-0.2 8.1-4.1 7.9-8.7-0.2-4.6-4.1-8.2-8.7-8zm56.3 20c-4.6 0.1-8.3 4-8.1 8.6 0.1 4.6 4 8.3 8.6 8.1 3.3-0.1 6-2.1 7.3-4.9l25.3-0.7c1.4 2.9 4.4 4.8 7.8 4.7 4.6-0.1 8.3-4 8.1-8.6-0.1-4.6-4-8.3-8.6-8.1-3.6 0.1-6.6 2.5-7.7 5.7l-24.6 0.7c-1.2-3.3-4.4-5.7-8.1-5.6zm-44.4-30.4-4.1 4.7 19.8 17.1 80.9-3-0.5-6.2-78.3 2.8zm-41.6 51.7-0.2-6 68.2-4 71.4 103.9-5.3 3.3-70.1-101.1zm132.6 25.4c2.3-2.6 2.6-6.3 1.1-9.3l6.6-9.5 0.4-9-11.7 14.4c-3.1-1.1-6.7-0.2-9 2.4-3 3.5-2.7 8.7 0.8 11.7 3.5 3 8.7 2.7 11.8-0.8zm-32.3 0.4c2 2.9 5.5 4.1 8.7 3.3l30.7 44.3-0.1-9.8-25.5-38c1.8-2.8 1.8-6.4-0.2-9.3-2.6-3.8-7.8-4.7-11.6-2-3.8 2.6-4.7 7.8-2.1 11.6zm-34.8-9.6c-3.5 0.2-6.4 2.5-7.5 5.6l-57.2 2.9 0.3 6.2 57.2-2.9c1.4 3 4.4 5 7.9 4.9 4.6-0.2 8.1-4.1 7.9-8.7-0.2-4.6-4.1-8.2-8.7-8zm17.5 33-81.3 2 0.2 6.3 78.7-2 17.5 22.3c-0.2 0.8-0.4 1.6-0.4 2.4 0 4.6 3.8 8.4 8.4 8.4 4.6 0 8.4-3.8 8.4-8.4 0-4.6-3.8-8.4-8.4-8.4-1.5 0-2.9 0.4-4.1 1.1zM179.2 672.5c1.2 2.6 5 0.2 5.7 3.6-1 4.1-8.9 0.5-11.6 0.9-1.4-4.3 8.4-15.3 10.9-18.8 2.8-1.4 9.4 0 12.6 0 0.3 2.8 0.5 5.3-1.5 7.8-3.4 0.1-6.7-1.4-10.1-1.7-2 2.7-4 5.5-6 8.2zM67.3 604.9l-8.1 0 0-6.7c6.2 0 9.7-1.6 13.2 3.9 6.6 10.3 12.8 20.9 19.1 31.4 3.1 5.2 6.3 10.4 9.5 15.5 4.6 7.4 5.8 8 14.6 8.6 6.3 0.4 12.7 0.4 19.1 0.4 6.6 0 6.4-5.5 12.7-4.9 5.4 5.1 5.4 11.7 0 16.8-6 0.4-5.3-5.8-9.8-5.8l-19.2 0c-9.5 0-12.4 2.1-17.3-5.6-11.2-17.9-22.4-35.7-33.6-53.6z" fill="#a5b6d9"/><path d="m339.3 257.1c0 3.2-2.6 5.9-5.9 5.9-3.2 0-5.9-2.6-5.9-5.9 0-3.2 2.6-5.9 5.9-5.9 3.2 0 5.9 2.6 5.9 5.9zm14.4-13.7c0 3.2-2.6 5.9-5.9 5.9-3.2 0-5.9-2.6-5.9-5.9 0-3.2 2.6-5.9 5.9-5.9 3.2 0 5.9 2.6 5.9 5.9zm23 0c0 3.2-2.6 5.9-5.9 5.9-3.2 0-5.9-2.6-5.9-5.9 0-3.2 2.6-5.9 5.9-5.9 3.2 0 5.9 2.6 5.9 5.9zm-12.9 46.6c0 3.2-2.6 5.9-5.9 5.9-3.2 0-5.9-2.6-5.9-5.9 0-3.2 2.6-5.9 5.9-5.9 3.2 0 5.9 2.6 5.9 5.9zm14.7-11.5c0 3.2-2.6 5.9-5.9 5.9-3.2 0-5.9-2.6-5.9-5.9 0-3.2 2.6-5.9 5.9-5.9 3.2 0 5.9 2.6 5.9 5.9zm7.4-18.3c0 3.2-2.6 5.9-5.9 5.9-3.2 0-5.9-2.6-5.9-5.9 0-3.2 2.6-5.9 5.9-5.9 3.2 0 5.9 2.6 5.9 5.9z" transform="matrix(0.59478444,0,0,0.93466127,95.788817,-7.8295466)" fill="#365798"/></svg>';

    // Mapa de contenedores según el tipo de página de Steam
    // - app: usa 'queueActionsCtn' (se clona para crear sección separada)
    // - bundle/sub: usa 'game_area_purchase_top' (se añade directamente)
    // Las fichas de /sub/ y /bundle/ traen DOS zonas de compra, no una: la de arriba
    // y otra al final, después del listado de lo que incluye el lote. Poner los
    // botones solo en la primera dejaba pelada justo la zona donde acabas tras leer
    // ese listado. Verificado en el HTML del sub 469 y del bundle 232, los dos con
    // este par de ids. Aquí decía además que la de arriba lleva `tablet_hidden` y que
    // por eso en pantallas estrechas no se ve: comprobado en móvil el 2026-09-02, se
    // ven las dos igual que en escritorio, así que esa no es la razón —lo es que cada
    // zona tenga los botones donde estás mirando—. En /app/ el ancla es otra cosa
    // (la fila de acciones de la cola) y ahí sigue habiendo una sola.
    const CONTAINER_IDS = {
        app: ['queueActionsCtn'],
        bundle: ['game_area_purchase_top', 'game_area_purchase_bottom'],
        sub: ['game_area_purchase_top', 'game_area_purchase_bottom']
    };

    // Fuentes del nombre, en orden de preferencia: el encabezado del hub existe en
    // /app/, y el de la cabecera de página en /bundle/ y /sub/. En /app/ también hay
    // un .pageheader ("Comprar …"), por eso el del hub va primero.
    const TITLE_SELECTORS = ['#appHubAppName', '.apphub_AppName', '.pageheader'];

    // Limpieza del título del juego antes de buscarlo fuera de Steam.
    const TRADEMARK_REGEX = /[™®©]/g;
    // Prefijo que Steam pone en las cabeceras de compra y en document.title según
    // el idioma de la tienda ("Comprar Portal 2" / "Buy Portal 2").
    const TITLE_PREFIX_REGEX = /^\s*(?:comprar|compra|buy|acheter|kaufen|acquista|comprar agora|koop|köp|kup)\s+/i;
    // Sufijo que Steam añade en og:title y document.title según el idioma de la
    // tienda ("Portal 2 on Steam" / "Portal 2 en Steam").
    const STEAM_TITLE_SUFFIX = /\s+(?:on|en|sur|auf|su|em|no|op|i|na|w)\s+Steam\s*$/i;
    // Diacríticos combinados, para quitarlos tras normalizar a NFD.
    const DIACRITICS_REGEX = /[\u0300-\u036f]/g;
    // Sufijos de empaquetado que PCGamingWiki no usa: documenta el juego base y no
    // tiene páginas por edición. "Definitive", "Anniversary", "Remastered" y "Game
    // of the Year" NO se tocan: ahí sí suelen ser lanzamientos con página propia.
    const SKU_EDITION_REGEX = /[\s:–—-]+(?:digital\s+)?(?:standard|deluxe|premium|ultimate|gold|platinum|complete|collector'?s|founder'?s)\s+edition\s*$/i;

    // =============================================
    // IDIOMA (solo para los tooltips)
    // =============================================
    // Steam sirve la tienda en 30 idiomas y refleja el elegido en <html lang>, así
    // que ese atributo ES la elección del usuario en el selector del pie: no hay
    // que mapear a mano los códigos raros de `l=` (schinese, brazilian, latam…).
    // Verificado pidiendo la ficha con cada parámetro:
    //   ?l=spanish -> "es"   ?l=german    -> "de"
    //   ?l=schinese -> "zh-cn"  ?l=brazilian -> "pt-br"
    // Es lo contrario de IndieGala, que fija su propio lang e ignora al usuario.
    //
    // Las claves del diccionario son códigos BCP-47 en minúsculas.
    const I18N = {
        en: {
            ggTip: 'Searches the title on GG.deals with the Steam DRM filter. Being a title search, it may not hit the exact game.',
            pcgwTip: 'Searches PCGamingWiki (compatibility and fixes) for the game itself: without the edition suffix and, if the page belongs to another game — a DLC, a soundtrack, a demo — by that game. Being a name search, it may not hit the exact article.'
        },
        es: {
            ggTip: 'Busca el título en GG.deals con el filtro de DRM de Steam. Al buscar por nombre, puede no dar con el juego exacto.',
            pcgwTip: 'Busca en PCGamingWiki (compatibilidad y arreglos) el juego en sí: sin el sufijo de edición y, si la ficha pertenece a otro juego —un DLC, una banda sonora, una demo—, por ese juego. Al buscar por nombre, puede no dar con el artículo exacto.'
        },
        'es-419': {
            ggTip: 'Busca el título en GG.deals con el filtro de DRM de Steam. Al buscar por nombre, puede que no encuentre el juego exacto.',
            pcgwTip: 'Busca en PCGamingWiki (compatibilidad y arreglos) el juego en sí: sin el sufijo de edición y, si la ficha pertenece a otro juego —un DLC, una banda sonora, una demo—, por ese juego. Al buscar por nombre, puede que no encuentre el artículo exacto.'
        },
        de: {
            ggTip: 'Sucht den Titel auf GG.deals mit dem Steam-DRM-Filter. Da es eine Titelsuche ist, wird nicht immer das exakte Spiel getroffen.',
            pcgwTip: 'Sucht auf PCGamingWiki (Kompatibilität und Fixes) nach dem Spiel selbst: ohne Editions-Zusatz und, wenn die Seite zu einem anderen Spiel gehört – ein DLC, ein Soundtrack, eine Demo –, nach diesem Spiel. Da nach dem Namen gesucht wird, trifft es nicht immer den genauen Artikel.'
        },
        fr: {
            ggTip: 'Recherche le titre sur GG.deals avec le filtre DRM Steam. S’agissant d’une recherche par titre, le jeu exact peut ne pas être trouvé.',
            pcgwTip: 'Recherche sur PCGamingWiki (compatibilité et correctifs) le jeu lui-même : sans le suffixe d\'édition et, si la fiche appartient à un autre jeu — un DLC, une bande-son, une démo —, par ce jeu. S\'agissant d\'une recherche par nom, elle peut ne pas tomber sur l\'article exact.'
        },
        it: {
            ggTip: 'Cerca il titolo su GG.deals con il filtro DRM di Steam. Trattandosi di una ricerca per titolo, potrebbe non trovare il gioco esatto.',
            pcgwTip: 'Cerca su PCGamingWiki (compatibilità e correzioni) il gioco vero e proprio: senza il suffisso di edizione e, se la scheda appartiene a un altro gioco — un DLC, una colonna sonora, una demo —, tramite quel gioco. Trattandosi di una ricerca per nome, potrebbe non trovare l\'articolo esatto.'
        },
        nl: {
            ggTip: 'Zoekt de titel op GG.deals met het Steam-DRM-filter. Omdat het een titelzoekopdracht is, wordt niet altijd het exacte spel gevonden.',
            pcgwTip: 'Zoekt op PCGamingWiki (compatibiliteit en fixes) naar het spel zelf: zonder het editiesuffix en, als de pagina bij een ander spel hoort — een DLC, een soundtrack, een demo —, op dat spel. Omdat het op naam zoekt, vindt het niet altijd het juiste artikel.'
        },
        pt: {
            ggTip: 'Procura o título no GG.deals com o filtro de DRM da Steam. Sendo uma pesquisa por título, pode não encontrar o jogo exato.',
            pcgwTip: 'Procura no PCGamingWiki (compatibilidade e correções) o próprio jogo: sem o sufixo de edição e, se a página pertencer a outro jogo — um DLC, uma banda sonora, uma demo —, por esse jogo. Sendo uma pesquisa por nome, pode não encontrar o artigo exato.'
        },
        'pt-br': {
            ggTip: 'Busca o título no GG.deals com o filtro de DRM da Steam. Por ser uma busca por título, pode não encontrar o jogo exato.',
            pcgwTip: 'Busca no PCGamingWiki (compatibilidade e correções) o próprio jogo: sem o sufixo de edição e, se a página pertencer a outro jogo — uma DLC, uma trilha sonora, uma demo —, por esse jogo. Por ser uma busca por nome, pode não encontrar o artigo exato.'
        },
        pl: {
            ggTip: 'Wyszukuje tytuł w GG.deals z filtrem DRM Steam. Ponieważ to wyszukiwanie po tytule, może nie trafić w dokładną grę.',
            pcgwTip: 'Szuka w PCGamingWiki (zgodność i poprawki) samej gry: bez dopisku edycji, a jeśli strona należy do innej gry — DLC, ścieżka dźwiękowa, demo — po tej grze. Ponieważ to wyszukiwanie po nazwie, może nie trafić w dokładny artykuł.'
        },
        ru: {
            ggTip: 'Ищет название на GG.deals с фильтром DRM Steam. Это поиск по названию, поэтому нужная игра может не найтись.',
            pcgwTip: 'Ищет в PCGamingWiki (совместимость и исправления) саму игру: без суффикса издания, а если страница относится к другой игре — DLC, саундтрек, демоверсия — по этой игре. Это поиск по названию, поэтому он может не попасть в нужную статью.'
        },
        uk: {
            ggTip: 'Шукає назву на GG.deals із фільтром DRM Steam. Це пошук за назвою, тож потрібна гра може не знайтися.',
            pcgwTip: 'Шукає в PCGamingWiki (сумісність і виправлення) саму гру: без суфікса видання, а якщо сторінка належить до іншої гри — DLC, саундтрек, демоверсія — за цією грою. Це пошук за назвою, тож він може не влучити в потрібну статтю.'
        },
        cs: {
            ggTip: 'Vyhledá název na GG.deals s filtrem DRM Steam. Protože jde o vyhledávání podle názvu, nemusí najít přesnou hru.',
            pcgwTip: 'Hledá na PCGamingWiki (kompatibilita a opravy) samotnou hru: bez přípony edice, a pokud stránka patří k jiné hře — DLC, soundtrack, demo — podle této hry. Protože jde o hledání podle názvu, nemusí trefit přesný článek.'
        },
        hu: {
            ggTip: 'Megkeresi a címet a GG.deals oldalon a Steam DRM-szűrőjével. Mivel cím szerinti keresés, előfordulhat, hogy nem a pontos játékot találja meg.',
            pcgwTip: 'A PCGamingWikin (kompatibilitás és javítások) magát a játékot keresi: kiadás-utótag nélkül, és ha az oldal egy másik játékhoz tartozik — DLC, filmzene, demó —, annak a játéknak a nevével. Mivel névre keres, nem biztos, hogy a pontos szócikket találja el.'
        },
        ro: {
            ggTip: 'Caută titlul pe GG.deals cu filtrul DRM Steam. Fiind o căutare după titlu, este posibil să nu găsească jocul exact.',
            pcgwTip: 'Caută pe PCGamingWiki (compatibilitate și remedieri) jocul în sine: fără sufixul de ediție, iar dacă pagina aparține altui joc — un DLC, o coloană sonoră, o demonstrație — după acel joc. Fiind o căutare după nume, s-ar putea să nu nimerească articolul exact.'
        },
        bg: {
            ggTip: 'Търси заглавието в GG.deals с филтъра за DRM на Steam. Тъй като е търсене по заглавие, може да не намери точната игра.',
            pcgwTip: 'Търси в PCGamingWiki (съвместимост и поправки) самата игра: без наставката за издание, а ако страницата принадлежи на друга игра — DLC, саундтрак, демоверсия — по тази игра. Това е търсене по име, така че може да не улучи точната статия.'
        },
        el: {
            ggTip: 'Αναζητά τον τίτλο στο GG.deals με το φίλτρο DRM του Steam. Καθώς πρόκειται για αναζήτηση με τίτλο, μπορεί να μη βρει το ακριβές παιχνίδι.',
            pcgwTip: 'Αναζητά στο PCGamingWiki (συμβατότητα και διορθώσεις) το ίδιο το παιχνίδι: χωρίς το επίθημα έκδοσης και, αν η σελίδα ανήκει σε άλλο παιχνίδι — DLC, μουσική επένδυση, demo —, με βάση εκείνο το παιχνίδι. Επειδή είναι αναζήτηση με όνομα, μπορεί να μην βρει το ακριβές άρθρο.'
        },
        tr: {
            ggTip: 'Başlığı GG.deals üzerinde Steam DRM filtresiyle arar. Başlığa göre arama olduğu için tam olarak aradığınız oyunu bulamayabilir.',
            pcgwTip: 'PCGamingWiki\'de (uyumluluk ve düzeltmeler) oyunun kendisini arar: sürüm ekini kullanmadan; sayfa başka bir oyuna aitse — DLC, film müziği, demo — o oyunun adıyla. Ada göre arama olduğu için tam makaleyi bulamayabilir.'
        },
        sv: {
            ggTip: 'Söker efter titeln på GG.deals med Steams DRM-filter. Eftersom det är en titelsökning hittas inte alltid exakt rätt spel.',
            pcgwTip: 'Söker på PCGamingWiki (kompatibilitet och fixar) efter själva spelet: utan editionssuffix och, om sidan hör till ett annat spel — en DLC, ett soundtrack, en demo —, efter det spelet. Eftersom det är en namnsökning träffar den inte alltid rätt artikel.'
        },
        da: {
            ggTip: 'Søger efter titlen på GG.deals med Steams DRM-filter. Da det er en titelsøgning, rammer den ikke altid det præcise spil.',
            pcgwTip: 'Søger på PCGamingWiki (kompatibilitet og rettelser) efter selve spillet: uden editionssuffiks og, hvis siden hører til et andet spil — en DLC, et soundtrack, en demo —, efter det spil. Da det er en navnesøgning, rammer den ikke altid den præcise artikel.'
        },
        no: {
            ggTip: 'Søker etter tittelen på GG.deals med Steams DRM-filter. Siden det er et tittelsøk, treffer det ikke alltid det eksakte spillet.',
            pcgwTip: 'Søker på PCGamingWiki (kompatibilitet og fikser) etter selve spillet: uten edisjonssuffiks, og hvis siden hører til et annet spill — en DLC, et lydspor, en demo — etter det spillet. Siden det er et navnesøk, treffer det ikke alltid den eksakte artikkelen.'
        },
        fi: {
            ggTip: 'Hakee nimen GG.deals-sivustolta Steamin DRM-suodattimella. Koska kyseessä on nimihaku, se ei aina osu täsmälleen oikeaan peliin.',
            pcgwTip: 'Hakee PCGamingWikistä (yhteensopivuus ja korjaukset) itse pelin: ilman laitosliitettä, ja jos sivu kuuluu toiseen peliin — DLC, ääniraita, demo — sen pelin nimellä. Koska haku tehdään nimellä, se ei aina osu oikeaan artikkeliin.'
        },
        ja: {
            ggTip: 'GG.deals で Steam の DRM フィルターを使ってタイトルを検索します。タイトル検索のため、目的のゲームに正確に一致しない場合があります。',
            pcgwTip: 'PCGamingWiki（互換性と修正）でゲーム本体を検索します。エディション表記は外し、ページが別のゲームに属する場合（DLC、サウンドトラック、体験版など）はそのゲーム名で検索します。名前による検索のため、正確な記事に届かないことがあります。'
        },
        ko: {
            ggTip: 'GG.deals에서 Steam DRM 필터로 제목을 검색합니다. 제목 검색이므로 정확한 게임을 찾지 못할 수 있습니다.',
            pcgwTip: 'PCGamingWiki(호환성 및 수정)에서 게임 자체를 검색합니다. 에디션 접미사는 빼고, 페이지가 다른 게임에 속하면(DLC, 사운드트랙, 체험판 등) 그 게임 이름으로 검색합니다. 이름 검색이라 정확한 문서를 찾지 못할 수 있습니다.'
        },
        'zh-cn': {
            ggTip: '在 GG.deals 上按 Steam DRM 筛选搜索该标题。由于是按标题搜索，可能无法精确匹配到该游戏。',
            pcgwTip: '在 PCGamingWiki（兼容性与修复）上搜索游戏本体：去掉版本后缀；若该页面隶属于另一款游戏（DLC、原声音乐、试玩版等），则按那款游戏搜索。由于是按名称搜索，可能无法精确对应到该条目。'
        },
        'zh-tw': {
            ggTip: '在 GG.deals 上以 Steam DRM 篩選搜尋該標題。由於是以標題搜尋，可能無法精確對應到該遊戲。',
            pcgwTip: '在 PCGamingWiki（相容性與修正）上搜尋遊戲本體：去掉版本後綴；若該頁面隸屬於另一款遊戲（DLC、原聲帶、試玩版等），則以那款遊戲搜尋。由於是以名稱搜尋，可能無法精確對應到該條目。'
        },
        th: {
            ggTip: 'ค้นหาชื่อเกมบน GG.deals ด้วยตัวกรอง DRM ของ Steam เนื่องจากเป็นการค้นหาด้วยชื่อ จึงอาจไม่ตรงกับเกมที่ต้องการพอดี',
            pcgwTip: 'ค้นหาตัวเกมบน PCGamingWiki (ความเข้ากันได้และการแก้ไข) โดยตัดคำต่อท้ายที่ระบุรุ่นออก และหากหน้านี้เป็นของเกมอื่น (DLC, เพลงประกอบ, เดโม) จะค้นด้วยชื่อเกมนั้น เนื่องจากเป็นการค้นด้วยชื่อ จึงอาจไม่ตรงกับบทความที่ต้องการ'
        },
        vi: {
            ggTip: 'Tìm tựa đề trên GG.deals với bộ lọc DRM của Steam. Vì là tìm theo tên, kết quả có thể không phải trò chơi chính xác.',
            pcgwTip: 'Tìm chính trò chơi trên PCGamingWiki (tương thích và bản sửa lỗi): bỏ hậu tố phiên bản; nếu trang thuộc về một trò chơi khác — DLC, nhạc nền, bản dùng thử — thì tìm theo trò chơi đó. Vì tìm theo tên nên có thể không ra đúng bài viết.'
        },
        id: {
            ggTip: 'Mencari judul di GG.deals dengan filter DRM Steam. Karena ini pencarian berdasarkan judul, hasilnya mungkin bukan gim yang tepat.',
            pcgwTip: 'Mencari gim itu sendiri di PCGamingWiki (kompatibilitas dan perbaikan): tanpa sufiks edisi, dan jika halaman ini milik gim lain — DLC, musik latar, demo — berdasarkan gim tersebut. Karena mencari berdasarkan nama, hasilnya bisa meleset dari artikel yang tepat.'
        },
        ms: {
            ggTip: 'Mencari tajuk di GG.deals dengan penapis DRM Steam. Oleh kerana ini carian mengikut tajuk, ia mungkin tidak menemui permainan yang tepat.',
            pcgwTip: 'Mencari permainan itu sendiri di PCGamingWiki (keserasian dan pembaikan): tanpa akhiran edisi, dan jika halaman ini milik permainan lain — DLC, muzik latar, demo — mengikut permainan itu. Kerana ia carian nama, ia mungkin tidak menemui artikel yang tepat.'
        }
    };

    // Familias donde la VARIANTE cambia el texto y no basta con el idioma base.
    // Existe para no depender de la forma exacta que escriba Steam: da igual que
    // mande 'zh-hant' o 'zh-tw', o 'es-MX' o 'es-419'; ambos caen en el mismo
    // diccionario. Lo no previsto se reduce a la base ('fr-CA' -> 'fr').
    const LANG_ALIASES = {
        'zh': 'zh-cn', 'zh-hans': 'zh-cn', 'zh-chs': 'zh-cn', 'zh-sg': 'zh-cn',
        'zh-hant': 'zh-tw', 'zh-cht': 'zh-tw', 'zh-hk': 'zh-tw', 'zh-mo': 'zh-tw',
        'pt-pt': 'pt',
        'es-la': 'es-419', 'es-mx': 'es-419', 'es-ar': 'es-419', 'es-cl': 'es-419',
        'es-co': 'es-419', 'es-pe': 'es-419', 'es-us': 'es-419',
        'nb': 'no', 'nn': 'no'
    };

    // Reduce un código BCP-47 a una clave de I18N probando de más específico a
    // menos: 'zh-Hant-TW' -> 'zh-hant' (alias) -> 'zh-tw'. Devuelve '' si no hay
    // nada, para que la cascada de detectLang() pase al siguiente paso.
    function normalizeLang(raw) {
        const code = (raw || '').trim().toLowerCase().replace(/_/g, '-');
        if (!code) return '';
        const parts = code.split('-');
        for (let n = parts.length; n >= 1; n--) {
            const candidate = parts.slice(0, n).join('-');
            if (LANG_ALIASES[candidate]) return LANG_ALIASES[candidate];
            if (I18N[candidate]) return candidate;
        }
        return '';
    }

    // Cascada, de la señal más fiel a la menos:
    //   1) <html lang>: el idioma que el usuario eligió en el selector de Steam.
    //   2) navigator.languages, por si la página no lo declarara.
    //   3) inglés.
    function detectLang() {
        const fromDoc = normalizeLang(document.documentElement.getAttribute('lang'));
        if (fromDoc) return fromDoc;
        for (const l of [navigator.language, ...(navigator.languages || [])]) {
            const n = normalizeLang(l);
            if (n) return n;
        }
        return 'en';
    }

    // Merge sobre `en`: una clave que falte en un idioma cae al inglés en vez de
    // quedar en undefined. Así se pueden añadir idiomas incompletos sin romper nada.
    const t = { ...I18N.en, ...(I18N[detectLang()] || {}) };

    // =============================================
    // FUNCIONES
    // =============================================

    /**
     * Extrae el tipo de página (app, bundle, sub) y el ID numérico
     * desde la URL actual de Steam.
     * @returns {{ type: string, id: string } | null} Objeto con tipo e ID, o null si no coincide.
     */
    function extractPageType() {
        const match = window.location.pathname.match(PATH_REGEX);
        if (!match) return null;
        return { type: match[1], id: match[2] };
    }

    /**
     * Nombre del producto (juego, bundle o paquete). Fuentes primarias: los
     * encabezados de TITLE_SELECTORS; como respaldo, og:title y document.title, a
     * los que hay que quitarles el "… on Steam". El respaldo puede traer el
     * "Save 75% on …" que Steam mete en document.title cuando hay oferta, pero solo
     * entra en juego si faltan todos los encabezados y og:title.
     * @returns {string} Título limpio, o cadena vacía si no se pudo leer.
     */
    function getGameTitle() {
        const heading = TITLE_SELECTORS
            .map((sel) => document.querySelector(sel)?.textContent)
            .find((text) => text && text.trim());
        const og = document.querySelector('meta[property="og:title"]')?.content;
        return (heading || og || document.title || '')
            .trim()
            .replace(TITLE_PREFIX_REGEX, '')
            .replace(STEAM_TITLE_SUFFIX, '')
            .replace(TRADEMARK_REGEX, '')
            .replace(/\s+/g, ' ')
            .trim();
    }

    /**
     * Normaliza el título para la búsqueda de GG.deals quitando los acentos:
     * GG.deals translitera en su índice, así que "Pokémon" se busca como "Pokemon".
     * @param {string} title - Título limpio del juego.
     * @returns {string} Título sin diacríticos.
     */
    function normalizeForGgDeals(title) {
        return title.normalize('NFD').replace(DIACRITICS_REGEX, '');
    }

    // =============================================
    // NOMBRE EN INGLÉS (API de la tienda)
    // =============================================

    function readNameCache(key) {
        try {
            const all = JSON.parse(localStorage.getItem(NAME_CACHE_KEY) || '{}');
            const hit = all[key];
            if (hit && hit.v === NAME_CACHE_SCHEMA && Date.now() - hit.ts < NAME_CACHE_TTL) return hit.names;
        } catch (e) { /* caché corrupta: se ignora y se vuelve a pedir */ }
        return null;
    }

    function writeNameCache(key, names) {
        try {
            let all = {};
            try { all = JSON.parse(localStorage.getItem(NAME_CACHE_KEY) || '{}'); } catch (e) { all = {}; }
            all[key] = { names, ts: Date.now(), v: NAME_CACHE_SCHEMA };
            const keys = Object.keys(all);
            if (keys.length > NAME_CACHE_MAX) {
                keys.sort((a, b) => (all[a].ts || 0) - (all[b].ts || 0))
                    .slice(0, keys.length - NAME_CACHE_MAX)
                    .forEach((k) => delete all[k]);
            }
            localStorage.setItem(NAME_CACHE_KEY, JSON.stringify(all));
        } catch (e) { console.error('(steam2steamdb): writeNameCache error:', e); }
    }

    /**
     * Nombres en inglés del producto, pedidos a la API de la propia tienda. Con
     * corte por tiempo: una petición colgada dejaría los enlaces sin corregir y sin
     * nada en consola que lo explique. Devuelve null ante cualquier fallo, que es lo
     * que deja los botones con el título de la ficha.
     * @param {string} type - Tipo de página (app, bundle, sub).
     * @param {string} id - ID numérico del producto en Steam.
     * @returns {Promise<{name: string, baseName: string}|null>} Nombre propio y, si
     *     la ficha pertenece a otro juego y no es un mod, el nombre de ese juego;
     *     null si no se pudo obtener.
     */
    async function fetchEnglishNames(type, id) {
        const source = NAME_SOURCES[type];
        if (!source) return null;

        const key = `${type}:${id}`;
        const cached = readNameCache(key);
        if (cached) return cached;

        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), NAME_TIMEOUT_MS);
        try {
            const res = await fetch(source.url(id), { credentials: 'omit', signal: ctrl.signal });
            if (!res.ok) return null;
            const picked = source.pick(await res.json(), id);
            if (!picked) return null;
            const names = {
                name: cleanApiName(picked.name),
                baseName: cleanApiName(picked.baseName)
            };
            if (!names.name) return null;
            // Un bundle de un solo juego sí tiene a quién mandar a PCGamingWiki,
            // pero ajaxresolvebundles solo da el appid: el nombre hay que pedirlo.
            // Va con la misma señal, así que el corte de tiempo cubre las dos. Si
            // esa segunda no contesta, el nombre del bundle sirve igual para esta
            // visita, pero no se guarda: congelaría el baseName vacío 30 días.
            if (!names.baseName && picked.baseAppId) {
                const baseName = await fetchAppName(picked.baseAppId, ctrl.signal);
                if (baseName === null) return names;
                names.baseName = baseName;
            }
            writeNameCache(key, names);
            return names;
        } catch (e) {
            console.warn('(steam2steamdb): nombre en inglés sin respuesta:',
                e.name === 'AbortError' ? 'tiempo agotado' : e.message);
            return null;
        } finally { clearTimeout(timer); }
    }

    /**
     * Nombre en inglés de una app suelta. Solo lo usa el caso del bundle de un
     * único juego, que llega sin nombre. Silencioso: sin él, PCGamingWiki se queda
     * con el nombre del bundle.
     * Lo que obtiene lo guarda con la misma clave y la misma forma que la ficha de
     * esa app (`app:<id>`), así que sirve también al visitarla, y al revés.
     * @param {string} appId - AppID del juego.
     * @param {AbortSignal} [signal] - Señal del corte de tiempo de quien la llama.
     * @returns {Promise<string|null>} Nombre en inglés; cadena vacía si la API
     *     contestó sin él; null si no contestó (y entonces no hay nada que guardar).
     */
    async function fetchAppName(appId, signal) {
        const key = `app:${appId}`;
        const cached = readNameCache(key);
        if (cached) return cached.name || '';
        try {
            const res = await fetch(NAME_SOURCES.app.url(appId), { credentials: 'omit', signal });
            if (!res.ok) return null;
            const picked = NAME_SOURCES.app.pick(await res.json(), appId);
            if (!picked) return '';
            const names = {
                name: cleanApiName(picked.name),
                baseName: cleanApiName(picked.baseName)
            };
            if (names.name) writeNameCache(key, names);
            return names.name;
        } catch (e) {
            return null;
        }
    }

    /** Misma limpieza que getGameTitle() aplica al nombre de la ficha. */
    function cleanApiName(name) {
        return (name || '').replace(TRADEMARK_REGEX, '').replace(/\s+/g, ' ').trim();
    }

    // =============================================
    // TOOLTIP NATIVO DE LA TIENDA
    // =============================================
    // Steam no dibuja los tooltips con el `title` del navegador: tiene el suyo, el
    // plugin v_tooltip de tooltip.js, y shared_global.js lo engancha a todo lo que
    // lleve `data-tooltip-text` (o `-html`). Poniendo ese atributo, el aviso de "esto
    // busca por nombre" sale con la caja gris de la tienda en vez de con la del
    // sistema operativo, que es la diferencia entre parecer parte de Steam y parecer
    // un añadido.
    //
    // Su BindTooltips() deja además un MutationObserver global que engancha lo que
    // aparezca después, así que en teoría bastaría el atributo. Pero engancha con
    // `$J('[data-tooltip-text]', addedNodes)`, que es un `.find()`: mira los
    // DESCENDIENTES de cada nodo añadido, no el nodo en sí. Como aquí los botones se
    // insertan de uno en uno, un atributo puesto en el <a> quedaría fuera. Por eso va
    // en el <span> interior —que sí es descendiente— y además se llama a BindTooltips
    // a mano sobre el contenedor ya montado: así el enganche no depende de un detalle
    // de su implementación.
    //
    // El `title` se pone siempre y solo se quita si el enganche se confirma. Es la
    // caída para cuando esto no exista (Steam cambia su JS, o su modo de pantalla
    // pequeña, que ignora todo lo que no lleve `data-tooltip-responsive`), y evita
    // que se vean los dos tooltips a la vez cuando sí existe.

    /**
     * Engancha el tooltip de la tienda a los botones ya insertados y retira el
     * `title` de los que hayan quedado enganchados. Silenciosa: si el sistema de
     * Steam no está, cada botón se queda con su `title` y nadie se entera.
     * @param {HTMLElement} root - Contenedor de los botones, ya en el documento.
     */
    function attachStoreTooltips(root) {
        if (typeof window.BindTooltips !== 'function' || typeof window.$J !== 'function') return;
        try {
            window.BindTooltips(root, { tooltipCSSClass: STEAM_TOOLTIP_CLASS });
        } catch (e) {
            return;  // su plugin no está o cambió: se queda el title
        }
        root.querySelectorAll('[data-tooltip-text]').forEach((el) => {
            // v_tooltip guarda sus ajustes en el elemento al engancharlo; si no están,
            // no se enganchó (modo pantalla pequeña) y el title tiene que seguir ahí.
            if (!window.$J(el).data('tooltip.settings')) return;
            const link = el.closest('a');
            if (link) link.removeAttribute('title');
        });
    }

    /**
     * Crea un botón con el estilo nativo de Steam (btn_black btn_medium) que abre
     * el destino en una pestaña nueva. Es un <a> real, así que funcionan el clic
     * central y "copiar dirección del enlace".
     * Con `shortLabel` el botón lleva las DOS etiquetas puestas y es el CSS el que
     * enseña una u otra según el ancho. Se hace así, y no reescribiendo el texto
     * desde JS, para que el cambio siga al girar el teléfono o al reajustar la
     * ventana sin escuchar `resize`.
     * @param {{ label: string, shortLabel?: string, url: string, iconSvg?: string, iconUrl?: string, tooltip?: string }} opts
     * @returns {HTMLAnchorElement} El botón listo para insertar.
     */
    function createBrandButton({ label, shortLabel, url, iconSvg, iconUrl, tooltip }) {
        const a = document.createElement('a');
        a.className = 'btn_black btn_medium';
        a.href = url;
        a.target = '_blank';
        a.rel = 'nofollow noopener external';
        if (tooltip) a.title = tooltip;

        const span = document.createElement('span');
        if (tooltip) span.dataset.tooltipText = tooltip;
        if (iconSvg) {
            const box = document.createElement('span');
            box.className = ICON_CLASS;
            box.innerHTML = iconSvg;
            span.appendChild(box);
        } else if (iconUrl) {
            const img = document.createElement('img');
            img.className = ICON_CLASS;
            img.src = iconUrl;
            img.alt = '';
            img.addEventListener('error', () => img.remove());  // sin icono si el CSP lo bloquea
            span.appendChild(img);
        }
        if (shortLabel) {
            const long = document.createElement('span');
            long.className = LABEL_LONG_CLASS;
            long.textContent = label;
            const short = document.createElement('span');
            short.className = LABEL_SHORT_CLASS;
            short.textContent = shortLabel;
            span.appendChild(long);
            span.appendChild(short);
        } else {
            span.appendChild(document.createTextNode(label));
        }
        a.appendChild(span);
        return a;
    }

    /**
     * Botón a la página de SteamDB del producto exacto. Se construye con el ID de
     * la URL, así que no puede fallar y no lleva tooltip.
     * @param {string} type - Tipo de página (app, bundle, sub).
     * @param {string} id - ID numérico del producto en Steam.
     * @returns {HTMLAnchorElement} El botón de SteamDB.
     */
    function createSteamDBButton(type, id) {
        return createBrandButton({
            label: 'SteamDB',
            url: `${STEAMDB_BASE_URL}${type}/${id}/`,
            iconSvg: STEAMDB_SVG
        });
    }

    /**
     * URL de la búsqueda de GG.deals por título, filtrada al DRM de Steam. Está
     * aparte del botón porque el href se reescribe cuando llega el nombre en inglés.
     * @param {string} title - Título limpio del juego.
     * @returns {string} La URL de búsqueda.
     */
    function ggDealsUrl(title) {
        const params = new URLSearchParams({
            drm: GGDEALS_STEAM_DRM,
            minRating: GGDEALS_MIN_RATING,
            title: normalizeForGgDeals(title)
        });
        return `${GGDEALS_SEARCH_URL}?${params}`;
    }

    /**
     * URL de la búsqueda de PCGamingWiki por título. Aparte por el mismo motivo
     * que ggDealsUrl().
     * @param {string} title - Título limpio del juego.
     * @returns {string} La URL de búsqueda.
     */
    function pcgwUrl(title) {
        return `${PCGW_SEARCH_URL}?${new URLSearchParams({ search: pcgwSearchTitle(title) })}`;
    }

    /**
     * Recorta lo que PCGamingWiki no indexa: los sufijos de edición. Si el recorte
     * dejara la cadena vacía —un producto llamado solo "Deluxe Edition"— se queda
     * el título entero, que es peor buscar que nada.
     * @param {string} title - Título del producto.
     * @returns {string} Título sin el sufijo de edición.
     */
    function pcgwSearchTitle(title) {
        return title.replace(SKU_EDITION_REGEX, '').trim() || title;
    }

    /**
     * Botón a la búsqueda de GG.deals por título, filtrada al DRM de Steam.
     * @param {string} title - Título limpio del juego.
     * @returns {HTMLAnchorElement} El botón de GG.deals.
     */
    function createGgDealsButton(title) {
        return createBrandButton({
            label: 'GG.deals',
            url: ggDealsUrl(title),
            iconUrl: GGDEALS_ICON_URL,
            tooltip: t.ggTip
        });
    }

    /**
     * Botón a la búsqueda de PCGamingWiki por título.
     * @param {string} title - Título limpio del juego.
     * @returns {HTMLAnchorElement} El botón de PCGamingWiki.
     */
    function createPcgwButton(title) {
        return createBrandButton({
            label: 'PCGamingWiki',
            // En móvil los tres botones comparten renglón y "PCGamingWiki" es la
            // etiqueta que no cabe; el logo de al lado ya dice de qué sitio es.
            shortLabel: 'PCGW',
            url: pcgwUrl(title),
            iconSvg: PCGW_ICON_SVG,
            tooltip: t.pcgwTip
        });
    }

    /**
     * Estilos propios: pone los botones en una fila, como la de Seguir/Ignorar que
     * tienen encima, y da al icono su hueco y su alineación. El espaciado vive aquí
     * (y no en el SVG) para que las tres marcas lo compartan.
     * Lleva flex-wrap para que, si las tres etiquetas no cupieran, bajen a una
     * segunda línea en vez de desbordar. Y justify-content explícito porque en /app/
     * el contenedor es un clon de queueActionsCtn: conserva sus clases, y con ellas
     * el space-between de Steam, que separaba los tres botones a los extremos.
     *
     * La clase va DUPLICADA en el selector de la fila a propósito. La regla de Steam
     * es `.queue_ctn .queue_actions_ctn` (game.css), con especificidad 0,2,0: con un
     * solo `.sdbx-row` (0,1,0) gana Steam y los botones se van a los extremos. Se ve
     * solo en las fichas donde queueActionsCtn cuelga de `.queue_ctn` —las no
     * adquiridas, las que traen el botón de lista de deseados—, así que una ficha de
     * un juego propio no destapa el fallo. Duplicar la clase empata a 0,2,0 y este
     * <style> va al head en tiempo de ejecución, después de las hojas de Steam, de
     * modo que a igual especificidad manda el orden y manda esta.
     *
     * Y en móvil la clase va TRIPLICADA, porque ahí la regla de la tienda es otra y
     * pesa más: `html.responsive .queue_actions_ctn` (game_mob.css, 0,2,1) pone esa
     * fila en COLUMNA. Contra `flex-direction` no había nada que oponerle —esta hoja
     * no la declaraba—, así que los tres botones salían uno debajo del otro, y
     * encima centrados, porque en columna el `align-items: center` de aquí arriba
     * centra en horizontal. Triplicar la clase llega a 0,3,0 y gana; con eso, y con
     * las medidas compactas y la etiqueta corta de PCGamingWiki, los tres caben en
     * un renglón desde 320 px. El `flex-wrap: wrap` de la regla base sigue puesto
     * como red: si algún día no cupieran, bajan en vez de desbordar.
     */
    function injectStyles() {
        if (document.getElementById(STYLES_ID)) return;
        const style = document.createElement('style');
        style.id = STYLES_ID;
        style.textContent = `
            .${ROW_CLASS}.${ROW_CLASS} { display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-start; gap: 6px; }
            .${ROW_CLASS} .btn_medium { margin: 0; }
            .${ICON_CLASS} { display: inline-flex; align-items: center; margin-right: 8px; vertical-align: middle; flex: 0 0 auto; }
            img.${ICON_CLASS} { width: 16px; height: 16px; object-fit: contain; }
            .${LABEL_SHORT_CLASS} { display: none; }
            @media screen and (max-width: ${MOBILE_MAX_WIDTH}px) {
                .${ROW_CLASS}.${ROW_CLASS}.${ROW_CLASS} {
                    flex-direction: row; justify-content: center;
                    /* Su regla de móvil encoge la fila a su contenido y la centra
                       como bloque (width: fit-content; margin: 0 auto). Aquí la
                       fila ocupa el ancho y son los botones los que se centran
                       dentro, igual que hace la tienda con su fila de
                       Seguir/Ignorar (#rowBtnActions). */
                    width: auto; margin: 0; gap: 4px;
                }
                /* El tamaño de letra de la tienda en móvil es !important
                   (html.responsive .btn_medium > span), así que solo se le gana con
                   otro !important y más especificidad. */
                .${ROW_CLASS}.${ROW_CLASS}.${ROW_CLASS} .btn_medium > span {
                    padding: 0 10px; font-size: 13px !important;
                }
                .${ROW_CLASS} .${ICON_CLASS} { margin-right: 5px; }
                .${ROW_CLASS} img.${ICON_CLASS} { width: 14px; height: 14px; }
                .${ROW_CLASS} .${ICON_CLASS} svg { height: 14px; width: auto; display: block; }
                .${ROW_CLASS} .${LABEL_LONG_CLASS} { display: none; }
                .${ROW_CLASS} .${LABEL_SHORT_CLASS} { display: inline; }
            }
        `;
        (document.head || document.documentElement).appendChild(style);
    }

    /**
     * Contenedores donde deben insertarse los botones, según el tipo de página.
     * Devuelve solo los que existan: una ficha puede no traer los dos.
     * @param {string} type - Tipo de página (app, bundle, sub).
     * @returns {HTMLElement[]} Los contenedores encontrados, en orden.
     */
    function getContainers(type) {
        return (CONTAINER_IDS[type] || [])
            .map((containerId) => document.getElementById(containerId))
            .filter(Boolean);
    }

    /**
     * Inserta los botones en el contenedor apropiado.
     * Para páginas de tipo 'app', se clona el contenedor original para crear
     * una sección visual separada debajo. Para 'bundle' y 'sub',
     * el botón se añade directamente al contenedor existente.
     * @param {HTMLAnchorElement[]} buttons - Los botones a insertar, en orden.
     * @param {HTMLElement} container - El contenedor DOM de destino.
     * @param {string} type - Tipo de página (app, bundle, sub).
     * @param {boolean} isFirst - Si es la primera fila de la página (la que lleva el id).
     */
    function insertButtons(buttons, container, type, isFirst) {
        let box;
        if (type === 'app') {
            // Clonar contenedor para crear sección separada debajo
            box = container.cloneNode(true);
            box.innerHTML = '';
            box.style.paddingTop = 'unset';
            container.parentNode.insertBefore(box, container.nextSibling);
            buttons.forEach((b) => box.appendChild(b));
        } else {
            // En bundle/sub los botones van dentro de su propio bloque en vez de
            // sueltos en el contenedor: así forman su propia fila, con el mismo
            // estilo que en /app/, y no se mezclan con la caja de compra.
            box = document.createElement('div');
            buttons.forEach((b) => box.appendChild(b));
            container.appendChild(box);
        }
        box.classList.add(ROW_CLASS);
        if (isFirst) box.id = STEAMDB_BUTTON_ID;
        // Con los botones ya en el documento: el tooltip de la tienda se mide al
        // mostrarlo, pero engancharlo sobre un árbol suelto sería enganchar en el aire.
        attachStoreTooltips(box);
    }

    /**
     * Punto de entrada: extrae el tipo de página, crea los botones
     * y los inserta en el contenedor correspondiente.
     */
    function init() {
        const pageInfo = extractPageType();
        if (!pageInfo) return;

        const { type, id } = pageInfo;
        const containers = getContainers(type);
        if (!containers.length) return;

        injectStyles();

        // GG.deals y PCGamingWiki en los tres tipos de página: GG.deals también
        // lista bundles y paquetes, así que la búsqueda por título tiene sentido
        // más allá de /app/. Si no hay título legible, quedan solo SteamDB.
        const title = getGameTitle();

        // Un juego de botones POR contenedor: son nodos del DOM, así que los mismos
        // no se pueden insertar en dos sitios —al añadirlos al segundo desaparecerían
        // del primero—. Se guardan aparte los de búsqueda de todas las filas para
        // poder reescribirles el href de una vez cuando llegue el nombre en inglés.
        const ggButtons = [];
        const pcgwButtons = [];

        containers.forEach((container, i) => {
            const buttons = [createSteamDBButton(type, id)];
            if (title) {
                const gg = createGgDealsButton(title);
                const pcgw = createPcgwButton(title);
                ggButtons.push(gg);
                pcgwButtons.push(pcgw);
                buttons.push(gg, pcgw);
            }
            insertButtons(buttons, container, type, i === 0);
        });

        // El nombre en inglés se pide DESPUÉS de pintar, y solo reescribe los dos
        // href. Esperarlo antes retrasaría también el botón de SteamDB, y dejaría
        // la ficha sin botones cada vez que la API no contestara; así el peor caso
        // es quedarse con el título de la página, que es exactamente lo de antes.
        // La ventana en la que un clic muy rápido usaría el título localizado dura
        // una petición, y solo la primera vez: después sale de la caché.
        if (ggButtons.length) {
            fetchEnglishNames(type, id).then((names) => {
                if (!names) return;
                const ggHref = ggDealsUrl(names.name);
                // Si la ficha pertenece a otro juego —un DLC, una banda sonora,
                // una demo—, PCGamingWiki va a ese juego: no tiene artículo para el
                // complemento, lo documenta dentro del juego al que pertenece. Los
                // mods NO: se quedan con su nombre, porque muchos sí tienen artículo
                // propio en la wiki.
                const pcgwHref = pcgwUrl(names.baseName || names.name);
                ggButtons.forEach((b) => { b.href = ggHref; });
                pcgwButtons.forEach((b) => { b.href = pcgwHref; });
            });
        }
    }

    // =============================================
    // INICIALIZACIÓN
    // =============================================
    try {
        init();
    } catch (e) {
        console.error('(steam2steamdb): Error al crear los botones:', e);
    }
})();
