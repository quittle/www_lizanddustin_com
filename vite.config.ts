// Vite build for the static site. index.html is the entry point: the
// <head> (title, meta, Google Fonts, and the Google Analytics snippet)
// and the body are written out in full there, and Vite bundles the module
// script, the stylesheet, and the relative <img> paths. The bespoke
// steps — the engagement photos and the gallery injection — live in
// scripts/lizanddustin-plugin.ts; see that file for why no stock loader
// covers them. favicon.ico (plus PNG/touch icons) is generated at build
// time by vite-plugin-favicon from the water-color splash PNG, so no
// .ico binary is checked in; rootIco emits it at the output root.
import type { UserConfig } from 'vite';
import { ViteFaviconsPlugin } from 'vite-plugin-favicon';
import { ViteMinifyPlugin } from 'vite-plugin-minify';
import { lizanddustinPlugin } from './scripts/lizanddustin-plugin';

const config: UserConfig = {
    plugins: [
        lizanddustinPlugin(),
        ViteFaviconsPlugin({
            source: 'media/images/water-color/color-splashes.png',
            rootIco: true,
        }),
        ViteMinifyPlugin(),
    ],
    build: {
        // Never inline assets as data: URLs.
        assetsInlineLimit: 0,
        sourcemap: true,
    },
    css: {
        preprocessorOptions: {
            scss: {
                // The SCSS uses @import and `/` division; keep it
                // compiling as-is.
                silenceDeprecations: ['import', 'slash-div'],
            },
        },
    },
};

export default config;
