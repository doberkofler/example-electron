import {h, render} from 'preact';
import {App} from './renderer.js';

globalThis.addEventListener('DOMContentLoaded', () => {
	render(h(App, {}), document.body);
});
