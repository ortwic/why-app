import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, provideRouter, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { firstValueFrom, Observable, of } from 'rxjs';
import { UnitService } from '../services/content/unit.service';
import { paywallGuard } from './paywall.guard';

describe('paywallGuard', () => {
    const units = [{ id: 'first' }, { id: 'second' }];

    const executeGuard = (unit: string, page: string) => {
        const route = { params: { unit, page } } as unknown as ActivatedRouteSnapshot;
        const state = { url: `/p/${unit}/${page}` } as RouterStateSnapshot;
        const result$ = TestBed.runInInjectionContext(() => paywallGuard(route, state)) as Observable<true | UrlTree>;
        return firstValueFrom(result$);
    };

    const serialize = (result: true | UrlTree) => TestBed.inject(Router).serializeUrl(result as UrlTree);

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                provideRouter([]),
                { provide: UnitService, useValue: { getUnits: () => of([], units) } },
            ],
        });
    });

    it('should allow the third page of the first unit', async () => {
        const result = await executeGuard('first', '2');

        expect(result).toBeTrue();
    });

    it('should redirect the fourth page of the first unit to funding', async () => {
        const result = await executeGuard('first', '3');

        expect(serialize(result)).toBe('/p/funding?from=%2Fp%2Ffirst%2F3');
    });

    it('should redirect any page of another unit to funding', async () => {
        const result = await executeGuard('second', '0');

        expect(serialize(result)).toBe('/p/funding?from=%2Fp%2Fsecond%2F0');
    });
});
