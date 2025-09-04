import * as types from '../constants/actionTypes';
import * as Axios from 'axios';

const BOWLERS_URI = require('../json/bowlers.json');

/* BOWLERS */

function getBowlers() {
  return {
    type: types.GET_BOWLERS
  };
}

function getBowlersSuccess(data) {
  return {
    type: types.GET_BOWLERS_SUCCESS,
    bowlers: data
  };
}

function getBowlersFailed(err) {
  return {
    type: types.GET_BOWLERS_FAILED,
    error: err
  };
}

export function fetchBowlers() {
  return function(dispatch) {
    dispatch(getBowlers());

    return Axios.get(BOWLERS_URI)
      .then(function(response) {
        dispatch(getBowlersSuccess(response.data));
      })
      .catch(function(response){
        dispatch(getBowlersFailed(response.data));
      });
  };
}