import React, {PropTypes} from 'react';
import {connect} from 'react-redux';
import {bindActionCreators} from 'redux';
import {Grid, Row, Col, Tabs, Tab} from 'react-bootstrap';
import * as _ from 'lodash';

import RecordPanel from '../components/RecordPanel';
import * as BowlerActions from '../actions/bowlerActions';
import * as ScoreActions from '../actions/scoreActions';
import * as utils from '../utils';

class RecordsPage extends React.Component {
  componentDidMount() {
    const { actions } = this.props;

    actions.fetchBowlers();
    actions.fetchScores();
  }

  render() {
    let { bowlers, scores } = this.props;

    let totalRecords = utils.getRecordsTotal(bowlers, scores);
    let deuceRecords = utils.getRecordsDeuce(bowlers, scores);
    let silverRecords = utils.getRecordsSilver(bowlers, scores);
    let goldRecords = utils.getRecordsGold(bowlers, scores);
    let blackRecords = utils.getRecordsBlack(bowlers, scores);

    return (
      <Grid>
        <Row>
          <Col xs={12}>
            <h4>Records</h4>
          </Col>
        </Row>
        <Row>
          <Col xs={12}>
            <Tabs defaultActiveKey={1} id="record-tabs">
              <Tab eventKey={1} title="Total Pins">
                <RecordPanel 
                    recordLabel="Pins"
                    records={totalRecords}
                    title="Total Pins" />
              </Tab>
              <Tab eventKey={2} title="Deuce (200) Games">
                <RecordPanel 
                    recordLabel="Total"
                    records={deuceRecords}
                    title="Deuce (200) Games" />
              </Tab>
              <Tab eventKey={3} title="Silver Pins">
                <RecordPanel 
                    recordLabel="Total"
                    records={silverRecords}
                    title="Silver Pins" />
              </Tab>
              <Tab eventKey={4} title="Gold Pins">
                <RecordPanel 
                    recordLabel="Total"
                    records={goldRecords}
                    title="Gold Pins" />
              </Tab>
              <Tab eventKey={5} title="Black Pins">
                <RecordPanel 
                    recordLabel="Total"
                    records={blackRecords}
                    title="Black Pins" />
              </Tab>
            </Tabs>
          </Col>
        </Row>
      </Grid>
    );
  }
}

RecordsPage.propTypes = {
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
)(RecordsPage);