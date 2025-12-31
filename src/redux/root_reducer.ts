// rootReducer.ts
import { combineReducers } from '@reduxjs/toolkit'
import ComplaintReducer from './features/complaint_reducer';
import AuthReducer from './features/auth_reducer';

const rootReducer = combineReducers({
    complaint_provider: ComplaintReducer,
    auth_provider: AuthReducer
});

export default rootReducer;
