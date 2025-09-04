import * as types from '../constants/actionTypes';

/* STATS */

function setBowler(bowler) {
  return {
    type: types.SET_BOWLER,
    bowler: bowler
  };
}

function setScores(bowlerScores) {
  return {
    type: types.SET_SCORES,
    bowlerScores: bowlerScores
  };
}

export function fetchStats(bowler, bowlerScores) {
  return function(dispatch) {
    dispatch(setBowler(bowler));
    dispatch(setScores(bowlerScores));
  };
}