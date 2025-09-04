import { combineReducers } from 'redux';
import bowlerReducer from './bowlerReducer';
import scoreReducer from './scoreReducer';
import statsReducer from './statsReducer';
import { routerReducer } from 'react-router-redux';

const rootReducer = combineReducers({
  bowlerReducer,
  scoreReducer,
  statsReducer,
  routing: routerReducer
});

export default rootReducer;