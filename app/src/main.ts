// Boundary — the composition root: the only place the real library is wired in. The library's
// module has loaded its wasm by the time this runs (library.ts).
import { mount } from 'svelte';
import App from './App.svelte';
import { libraryCalculator } from './calculator/library';
import { referenceDrop500 } from './skeleton/reference';

const target = document.getElementById('app');
if (target === null) throw new Error('The page has no #app element');

mount(App, { target, props: { referenceDrop: referenceDrop500(libraryCalculator) } });
