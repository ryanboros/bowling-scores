import React, {PropTypes} from 'react';
import * as _ from 'lodash';
import { Panel, Grid, Row, Col, Tabs, Tab, Nav, NavItem } from 'react-bootstrap';

import MemberScoresTable from './MemberScoresTable';
import PinStatsTable from './PinStatsTable';
import ScoreStatsTable from './ScoreStatsTable';
import TimelineChart from './TimelineChart';
import * as utils from '../utils';

class MemberPanel extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    const { bowler } = this.props;

    let displayName = (!_.isEmpty(bowler)) ? utils.getFullname(bowler) : 'Select a Member';
    let panelHeader = (
      <div>
        <Grid fluid={true}>
          <Col xs={12}>
            <Row>
          <h4>{displayName}</h4>
            </Row>
          </Col>
        </Grid>
      </div>
    );
    let contentElem = (_.isEmpty(bowler)) ? null : (
      <Tab.Container id="left-tabs-example" defaultActiveKey="statsTab">
        <Row className="clearfix">
          <Col sm={12}>
            <Nav bsStyle="tabs">
              <NavItem eventKey="statsTab">
                Stats
              </NavItem>
              <NavItem eventKey="scoresTab">
                Scores
              </NavItem>
              {/*<NavItem eventKey="chartTab">
                Timeline
              </NavItem>*/}
            </Nav>
          </Col>
          <Col sm={12} style={{marginTop: 14}}>
            <Tab.Content animation>
              <Tab.Pane eventKey="statsTab">
                <Grid fluid={true}>
                  <Row>
                    <Col xs={6}>
                      <ScoreStatsTable {...this.props} />
                    </Col>
                    <Col xs={6}>
                      <PinStatsTable {...this.props} />
                    </Col>
                  </Row>
                </Grid>
              </Tab.Pane>
              <Tab.Pane eventKey="scoresTab">
                <MemberScoresTable {...this.props} />
              </Tab.Pane>
              {/*<Tab.Pane eventKey="chartTab">
                <TimelineChart {...this.props} />
              </Tab.Pane>*/}
            </Tab.Content>
          </Col>
        </Row>
      </Tab.Container>
    );

    return (
      <Panel 
          bsStyle="primary"
          style={{height: 450, overflow: 'hidden'}} 
          header={panelHeader}>
        {contentElem}
      </Panel> 
    );
  }
}

MemberPanel.propTypes = {
  bowler: PropTypes.object
};

export default MemberPanel;