import { configureStore } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';
import { rootReducers } from './_rootStore/rootReducer';
import rootSaga from './_rootStore/rootSaga';

const sagaMiddleware = createSagaMiddleware();

export const store = configureStore({
  reducer: rootReducers,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({thunk: false,
      serializableCheck: {
      ignoredActionPaths: ["payload.callback"],
    },
    }).concat(sagaMiddleware),
  });

sagaMiddleware.run(rootSaga);

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch