import getPostsSaga from "../sagas/getPostsSaga";
// @ts-ignore
import { all } from "redux-saga/effects";

export default function* rootSaga() {
    yield all([
        getPostsSaga(),
    ])
}