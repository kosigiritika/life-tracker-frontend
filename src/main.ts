import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';

import { App } from './app/app';
import { appConfig } from './app/app.config';
import { routes } from './app/app.routes';

bootstrapApplication(App, {
  providers: [
    ...appConfig.providers,   // keep default angular config
    provideRouter(routes)     // add routing support
  ],
}).catch(err => console.error(err));
