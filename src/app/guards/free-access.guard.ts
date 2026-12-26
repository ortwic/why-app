import { inject } from '@angular/core';
import { CanActivateFn, Router, UrlTree } from '@angular/router';
import { filter, map, Observable, of, take } from 'rxjs';
import { GuideConfig } from '../models/guide.model';
import { UnitService } from '../services/content/unit.service';
import { GuideService } from '../services/content/guide.service';

const isFreeAccess = (config: GuideConfig, unitIndex: number, pageIndex: number) => {
    const isFreeUnit = unitIndex >= 0 && unitIndex < config.freeUnitCount;
    const isFreePage = unitIndex === config.freeUnitCount && pageIndex >= 0 && pageIndex < config.freePageCount;
    return isFreeUnit || isFreePage;
};

export const freeAccessGuard: CanActivateFn = (route, state): Observable<true | UrlTree> => {
    const router = inject(Router);
    const unitService = inject(UnitService);
    const config = inject(GuideService).currentConfig;
    let access$: Observable<true | UrlTree> = of(true);

    if (config) {
        const redirectUrl = router.createUrlTree(['/p', config.redirectPageId], {
            queryParams: { from: state.url },
        });
        const pageIndex = Number(route.params['page']);

        access$ = unitService.getUnits().pipe(
            filter(units => units.length > 0),
            take(1),
            map(units => units.findIndex(unit => unit.id === route.params['unit'])),
            map(unitIndex => isFreeAccess(config, unitIndex, pageIndex) || redirectUrl)
        );
    }

    return access$;
};
