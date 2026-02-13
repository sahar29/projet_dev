// src/main.ts
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { AppModule } frapp.componentom './app/';

platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.error(err));
