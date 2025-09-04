import React, {PropTypes} from 'react';
import {connect} from 'react-redux';
import {bindActionCreators} from 'redux';
import {Grid, Row, Col} from 'react-bootstrap';
import * as _ from 'lodash';

import HighScoreTable from '../components/HighScoreTable';
import * as BowlerActions from '../actions/bowlerActions';
import * as ScoreActions from '../actions/scoreActions';

class HighScorePage extends React.Component {
  componentDidMount() {
    const { actions } = this.props;

    actions.fetchBowlers();
    actions.fetchScores();
  }

  render() {
    const { bowlers, scores } = this.props;

    return (
      <Grid>
        <Row>
          <Col xs={12}>
            <h4>High Scores</h4>
          </Col>
        </Row>
        <Row>
          <Col xs={12}>
            <HighScoreTable bowlers={bowlers} scores={scores} />
          </Col>
        </Row>
      </Grid>
    );
  }
}

HighScorePage.propTypes = {
  actions: PropTypes.object.isRequired,
  bowlers: PropTypes.array,
  scores: PropTypes.array
};

function mapStateToProps(state) {
  let error = state.bowlerReducer.error || state.scoreReducer.error;
  let loading = state.bowlerReducer.loading || state.scoreReducer.loading;

  return {
    error: error,
    loading: loading,
    bowlers: state.bowlerReducer.bowlers,
    scores: state.scoreReducer.scores
  };
}

function mapDispatchToProps(dispatch) {
  return {
    actions: bindActionCreators(
      _.assign({}, BowlerActions, ScoreActions)
    , dispatch)
  };
}

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(HighScorePage);