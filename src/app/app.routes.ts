import { Routes } from '@angular/router';
import { DestroyalQurantineComponent } from './features/destroyal-qurantine/destroyal-qurantine.component';
import { PhysicalIntegrityTestComponent } from './features/physical-integrity-test/physical-integrity-test.component';
import { StabilitySampleComponent } from './features/stability-sample/stability-sample.component';

export const routes: Routes = [
	{ path: '', redirectTo: 'physical-integrity-test', pathMatch: 'full' },
	{ path: 'physical-integrity-test', component: PhysicalIntegrityTestComponent },
	{ path: 'stability-sample', component: StabilitySampleComponent },
	{ path: 'destroyal-qurantine', component: DestroyalQurantineComponent },
	{ path: '**', redirectTo: 'physical-integrity-test' }
];
