import { ApplicationConfig, provideBrowserGlobalErrorListeners, APP_INITIALIZER } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { HTTP_INTERCEPTORS } from '@angular/common/http';

import { routes } from './app.routes';
import { appInitializer } from './_helpers/app-initializer';
import { JwtInterceptor } from './_helpers/jwt.interceptor';
import { ErrorInterceptor } from './_helpers/error.interceptor';
import { AccountService } from './_services';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),

    
    provideHttpClient(withInterceptorsFromDi()),

    
    { provide: HTTP_INTERCEPTORS, useClass: JwtInterceptor, multi: true },

   
    { provide: HTTP_INTERCEPTORS, useClass: ErrorInterceptor, multi: true },

    
    {
      provide: APP_INITIALIZER,
      useFactory: appInitializer,
      deps: [AccountService],
      multi: true
    }
  ]
};