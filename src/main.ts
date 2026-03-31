/**
 * Application entry point.
 * Bootstraps the Angular AppModule using the browser-dynamic platform.
 */

import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { AppModule } from './app/app.module';

platformBrowserDynamic().bootstrapModule(AppModule);