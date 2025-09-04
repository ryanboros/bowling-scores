import React, {PropTypes} from 'react';
import * as _ from 'lodash';
import { Panel, Grid, Row, Col } from 'react-bootstrap';

import RecordsTable from './RecordsTable';
import * as utils from '../utils';

class RecordPanel extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    const { title } = this.props;

    return (
      <Panel style={{height: 350}} header={title}>
        <Grid fluid={true}>
          <Row>
            <Col xs={12}>
              <RecordsTable {...this.props} />
            </Col>
          </Row>
        </Grid>
      </Panel>
    );
  }
}

RecordPanel.propTypes = {
  title: PropTypes.string
};

export default RecordPanel;