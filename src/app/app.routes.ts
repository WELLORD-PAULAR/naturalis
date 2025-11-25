import { Routes } from '@angular/router';
import { EvacuationCenter } from './evacuation-center/evacuation-center';
import { IncidentReport } from './incident-report/incident-report';
import { ReliefDistribution } from './relief-distribution/relief-distribution';
import { Home } from './home/home';


export const routes: Routes = [
  {path: '', component: Home},
  {path: 'evacuation-centers', component: EvacuationCenter},
  {path: 'incident-reports', component: IncidentReport},
  {path: 'relief-distributions', component: ReliefDistribution}
];
