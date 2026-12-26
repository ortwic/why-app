import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, provideRouter, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { firstValueFrom, Observable, of } from 'rxjs';
import { GuideConfig } from '../models/guide.model';
import { GuideService } from '../services/content/guide.service';
import { UnitService } from '../services/content/unit.service';
import { freeAccessGuard } from './free-access.guard';

describe('freeAccessGuard', () => {
    const units = [{ id: 'first' }, { id: 'second' }, { id: 'third' }];
    const config: GuideConfig = { freeUnitCount: 1, freePageCount: 2, redirectPageId: 'funding' };
    let guideService: { currentConfig?: GuideConfig };

    const executeGuard = (unit: string, page: string) => {
        const route = { params: { unit, page } } as unknown as ActivatedRouteSnapshot;
        const state = { url: `/p/${unit}/${page}` } as RouterStateSnapshot;
        const result$ = TestBed.runInInjectionContext(() => freeAccessGuard(route, state)) as Observable<true | UrlTree>;
        return firstValueFrom(result$);
    };

    const serialize = (result: true | UrlTree) => TestBed.inject(Router).serializeUrl(result as UrlTree);

    beforeEach(() => {
        guideService = { currentConfig: config };
        TestBed.configureTestingModule({
            providers: [
                provideRouter([]),
                { provide: GuideService, useValue: guideService },
                { provide: UnitService, useValue: { getUnits: () => of([], units) } },
            ],
        });
    });

    it('should allow every page of a free unit', async () => {
        const result = await executeGuard('first', '7');

        expect(result).toBeTrue();
    });

    it('should allow a free page of the following unit', async () => {
        const result = await executeGuard('second', '1');

        expect(result).toBeTrue();
    });

    it('should redirect after the free page count', async () => {
        const result = await executeGuard('second', '2');

        expect(serialize(result)).toBe('/p/funding?from=%2Fp%2Fsecond%2F2');
    });

    it('should redirect every later unit', async () => {
        const result = await executeGuard('third', '0');

        expect(serialize(result)).toBe('/p/funding?from=%2Fp%2Fthird%2F0');
    });

    it('should allow everything without config', async () => {
        guideService.currentConfig = undefined;

        const result = await executeGuard('third', '0');

        expect(result).toBeTrue();
    });
});
