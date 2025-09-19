import { call, put, takeLatest } from "redux-saga/effects";
import { base_url, endPoints } from "../constants";
import { AxiosService } from "../services";
import { getPostsFailure, getPostsRequest, getPostsSuccess } from "../slices/getPostsSlice";

function* getPosts(action: any): any {
  const {payload, callback} = action.payload;
  try {
    const response: any = yield call(AxiosService, {
      method: "get",
      base_url: base_url,
      endPoint: endPoints?.getPosts,
      payload,
      isAuth: false,
    });
    console.log("GET_POSTS_SUCCESS :", {
      status: response?.status,
      response: response?.data,
    });
    yield put(
      getPostsSuccess({
        status: response?.status,
        data: response?.data,
        message: "success"
      })
    );
    if (callback){
      callback(
        response?.status, response?.data, "Success"
      );
    }
  } catch (error: any) {
    console.log("GET_POSTS_FAILURE :", {
      error,
      status: error?.response?.status,
    });
    yield put(
      getPostsFailure({
        status: error?.response?.status,
        message: error?.response?.message || "Something went wrong",
      })
    );
    if (callback) {
      callback(error?.response?.status, {}, error?.response?.message || "Error");
    }
  }
}

function* getPostsSaga() {
  yield takeLatest(getPostsRequest.type, getPosts);
}

export default getPostsSaga;
