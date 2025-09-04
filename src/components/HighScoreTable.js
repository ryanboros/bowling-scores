import React, {PropTypes} from 'react';
import { BootstrapTable, TableHeaderColumn } from 'react-bootstrap-table';
import * as _ from 'lodash';

import * as utils from '../utils';

class HighScoreTable extends React.Component {
  constructor(props) {
    super(props);

    this.dateFormatter = this.dateFormatter.bind(this);
    this.nameFormatter = this.nameFormatter.bind(this);
    this.pinFormatter = this.pinFormatter.bind(this);
  }
  
  dateFormatter(data) {
    return utils.convertUtc(data);
  }

  nameFormatter(data) {
    const { bowlers } = this.props;
    let bowler = _.first(_.filter(bowlers, { bowler_id: data }));

    return utils.getFullname(bowler);
  }

  pinFormatter(data, row) {
    let pin = utils.getPin(row.date);

    return (
      <img src={require(`../images/${pin.name}_pin.png`)} />
    );
  }

  render() {
    const { scores } = this.props;

    let tableOptions = {
      sizePerPage: 8,
      hideSizePerPage: true
    };

    return (
      <div>
        <BootstrapTable data={scores} striped={true} condensed={true} pagination={true} options={tableOptions}>
          <TableHeaderColumn dataField="score_id" hidden={true} isKey={true}>Score ID</TableHeaderColumn>
          <TableHeaderColumn dataField={null} dataFormat={this.pinFormatter} width="200">Pin</TableHeaderColumn>
          <TableHeaderColumn dataField="score" dataSort={true} width="200">Score</TableHeaderColumn>
          <TableHeaderColumn dataField="bowler_id" dataFormat={this.nameFormatter}>Name</TableHeaderColumn>
          <TableHeaderColumn dataField="date" dataFormat={this.dateFormatter} dataSort={true} width="350">Date</TableHeaderColumn>
        </BootstrapTable>
      </div>
    );
  }
}

HighScoreTable.propTypes = {
  bowlers: PropTypes.array,
  scores: PropTypes.array
};

export default HighScoreTable;
