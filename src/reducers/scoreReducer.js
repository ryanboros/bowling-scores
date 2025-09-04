import * as _ from 'lodash';

import { GET_SCORES, GET_SCORES_SUCCESS, GET_SCORES_FAILED } from '../constants/actionTypes';
import initialState from './scoreInitialState';

export default function scoreReducer(state = initialState, action = {}) {
  switch (action.type) {
    case GET_SCORES : 
      return _.assign({}, state, {
        error: null,
        loading: true
      });
    case GET_SCORES_SUCCESS :
      return _.assign({}, state, {
        error: null,
        loading: false,
        scores: _.sortBy(action.scores, 'date').reverse()
      });
    case GET_SCORES_FAILED :
      return _.assign({}, state, {
        error: action.error,
        loading: false
      });
    default:
      return state;
  }
}