import React, {PropTypes} from 'react';
import {connect} from 'react-redux';
import {bindActionCreators} from 'redux';
import {Grid, Row, Col} from 'react-bootstrap';
import * as _ from 'lodash';

import MemberNav from '../components/MemberNav';
import MemberPanel from '../components/MemberPanel';
import * as BowlerActions from '../actions/bowlerActions';
import * as ScoreActions from '../actions/scoreActions';
import * as StatsActions from '../actions/statsActions';

class MemberStatsPage extends React.Component {
  constructor(props) {
    super(props);

    this.eventHandler = this.eventHandler.bind(this);
  }

  componentDidMount() {
    const { actions } = this.props;

    actions.fetchBowlers();
    actions.fetchScores();
  }

  eventHandler(val, type) {
    const { actions } = this.props;

    let bowler, bowlerScores;

    switch(type) {
      case 'SELECT' :
        bowler = _.get(val, 'bowler');
        bowlerScores = _.get(val, 'bowlerScores');
        actions.fetchStats(bowler, bowlerScores);
        break;
    }
  }

  render() {
    return (
      <Grid>
        <Row>
          <Col xs={12}>
            <h4>Member Stats</h4>
          </Col>
        </Row>
        <Row>
          <Col xs={4}>
            <MemberNav 
                eventHandler={this.eventHandler}
                {...this.props} />
          </Col>
          <Col xs={8}>
            <MemberPanel 
                {...this.props} />
          </Col>
        </Row>
      </Grid>
    );
  }
}

MemberStatsPage.propTypes = {
  actions: PropTypes.object.isRequired
};

function mapStateToProps(state) {
  let error = state.bowlerReducer.error || state.scoreReducer.error;
  let loading = state.bowlerReducer.loading || state.scoreReducer.loading;

  return {
    error: error,
    loading: loading,
    avgScore: state.statsReducer.avgScore,
    blackPins: state.statsReducer.blackPins,
    bowler: state.statsReducer.bowler,
    bowlers: state.bowlerReducer.bowlers,
    bowlerScores: state.statsReducer.bowlerScores,
    deuceGames: state.statsReducer.deuceGames,
    goldPins: state.statsReducer.goldPins,
    highScore: state.statsReducer.highScore,
    scores: state.scoreReducer.scores,
    silverPins: state.statsReducer.silverPins
  };
}

function mapDispatchToProps(dispatch) {
  return {
    actions: bindActionCreators(
      _.assign({}, 
        BowlerActions, 
        ScoreActions,
        StatsActions
      ),
    dispatch)
  };
}

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(MemberStatsPage);