import { AppRootState } from './store'

export const selectError = (state: AppRootState) => state.app.error
