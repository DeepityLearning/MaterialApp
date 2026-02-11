import { BootstrapContext, bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { config } from './app/app.config.server';

const bootstrap = (context: BootstrapContext) =>
    bootstrapApplication(App, config, context);

export default bootstrap;
//piccola app progetto guttenberg, forma di ricerca in cui si inserisce un nome e restituisce una lista di libri, con titolo, autore e data di pubblicazione.
