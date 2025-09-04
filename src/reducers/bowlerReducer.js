import * as _ from 'lodash';

import { 
  GET_BOWLERS, GET_BOWLERS_SUCCESS, GET_BOWLERS_FAILED,
  SELECT_BOWLER
} from '../constants/actionTypes';

import initialState from './bowlerInitialState';

export default function bowlerReducer(state = initialState, action = {}) {
  switch (action.type) {
    case GET_BOWLERS : 
      return _.assign({}, state, {
        error: null,
        loading: true
      });
    case GET_BOWLERS_SUCCESS :
      return _.assign({}, state, {
        error: null,
        loading: false,
        bowlers: _.sortBy(action.bowlers, ['last_name', 'first_name'])
      });
    case GET_BOWLERS_FAILED :
      return _.assign({}, state, {
        error: action.error,
        loading: false
      });
    case SELECT_BOWLER :
      return _.assign({}, state, {
        bowler: action.bowler
      });
    default:
      return state;
  }
}