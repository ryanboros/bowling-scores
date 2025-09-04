import * as types from '../constants/actionTypes';
import * as Axios from 'axios';

const SCORES_URI = require('../json/scores.json');

/* SCORES */

function getScores() {
  return {
    type: types.GET_SCORES
  };
}

function getScoresSuccess(data) {
  return {
    type: types.GET_SCORES_SUCCESS,
    scores: data
  };
}

function getScoresFailed(err) {
  return {
    type: types.GET_SCORES_FAILED,
    error: err
  };
}

export function fetchScores() {
  return function(dispatch) {
    dispatch(getScores());

    return Axios.get(SCORES_URI)
      .then(function(response) {
        dispatch(getScoresSuccess(response.data));
      })
      .catch(function(response){
        dispatch(getScoresFailed(response.data));
      });
  };
}