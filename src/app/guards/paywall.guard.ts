import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { filter, map, take } from 'rxjs';
import { UnitService } from '../services/content/unit.service';

export const freePageCount = 3;
export const fundingPage = 'funding';

export const paywallGuard: CanActivateFn = (route, state) => {
    const router = inject(Router);
    const unitId = route.params['unit'];
    const pageIndex = Number(route.params['page']);
    const fundingUrl = router.createUrlTree(['/p', fundingPage], {
        queryParams: { from: state.url },
    });
    const isWithinFreePages = pageIndex >= 0 && pageIndex < freePageCount;

    return inject(UnitService).getUnits().pipe(
        filter(units => units.length > 0),
        take(1),
        map(([firstUnit]) => firstUnit.id === unitId && isWithinFreePages || fundingUrl)
    );
};
