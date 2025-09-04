import React from 'react';
import { Route, IndexRoute } from 'react-router';

import App from './containers/App';
import HighScorePage from './containers/HighScorePage';
import MemberStatsPage from './containers/MemberStatsPage'; 
import RecordsPage from './containers/RecordsPage';
import NotFoundPage from './containers/NotFoundPage.js';

export default (
  <Route path="/" component={App}>
    <IndexRoute component={HighScorePage} />
    <Route path="/high-scores" component={HighScorePage} />
    <Route path="/member-stats" component={MemberStatsPage} />
    <Route path="/records" component={RecordsPage} />
    <Route path="*" component={NotFoundPage} />
  </Route>
);