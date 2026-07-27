import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Dashboard } from './dashboard/dashboard';
import { TestCreation } from './test-creation/test-creation';
import { EditTestCreation } from './edit-test-creation/edit-test-creation';
import { QuestionBuilder } from './question-builder/question-builder';
import { Confirmation } from './confirmation/confirmation';
import { ConfirmationV2 } from './confirmation-v2/confirmation-v2';
import { AuthGuard } from './services/auth.guard';

export const routes: Routes = [
  { path: '', component: Login },
  { path: 'dashboard', component: Dashboard, canActivate: [AuthGuard] },
  { path: 'test-creation', component: TestCreation, canActivate: [AuthGuard] },
  { path: 'edit-test-creation/:id', component: EditTestCreation, canActivate: [AuthGuard] },
  { path: 'questions/:id', component: QuestionBuilder, canActivate: [AuthGuard] },
  { path: 'preview/:id', component: ConfirmationV2, canActivate: [AuthGuard] },
  { path: 'confirmation', component: Confirmation, canActivate: [AuthGuard] },
  { path: '**', redirectTo: '' }
];
