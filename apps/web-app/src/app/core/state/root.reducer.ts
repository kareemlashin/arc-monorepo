import { ActionReducerMap, MetaReducer } from '@ngrx/store';
import { routerReducer, RouterReducerState } from '@ngrx/router-store';
import { authReducer, AuthState } from './auth/auth.reducer';

export interface AppState {
  router: RouterReducerState;
  auth: AuthState;
}

export const rootReducers: ActionReducerMap<AppState> = {
  router: routerReducer,
  auth: authReducer,
};

export const metaReducers: MetaReducer<AppState>[] = [];
