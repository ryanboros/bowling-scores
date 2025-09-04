import * as _ from 'lodash';

import { SET_BOWLER, SET_SCORES } from '../constants/actionTypes';
import initialState from './statsInitialState';
import * as utils from '../utils';

export default function statsReducer(state = initialState, action = {}) {
  switch (action.type) {
    case SET_BOWLER : 
      return _.assign({}, state, {
        bowler: action.bowler
      });
    case SET_SCORES :
      return _.assign({}, state, {
        avgScore: utils.getAvgScore(action.bowlerScores),
        blackPins: utils.getBlackPins(action.bowlerScores),
        bowlerScores: action.bowlerScores,
        deuceGames: utils.getDeuceGames(action.bowlerScores),
        goldPins: utils.getGoldPins(action.bowlerScores),
        highScore: utils.getHighScore(action.bowlerScores),
        silverPins: utils.getSilverPins(action.bowlerScores)
      });
    default:
      return state;
  }
}