import { catchError, of } from 'rxjs';

import { AccountService } from '@app/_services';

export function appInitializer(accountService: AccountService) {
    return () => {
      
        const publicPaths = ['/account/reset-password', '/account/verify-email'];
        if (publicPaths.some(p => window.location.pathname.includes(p))) {
            return of(null);
        }
        return accountService.refreshToken()
            .pipe(catchError(() => of(null)));
    };
}