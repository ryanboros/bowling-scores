import React, {PropTypes} from 'react';
import { BootstrapTable, TableHeaderColumn } from 'react-bootstrap-table';
import * as _ from 'lodash';

import * as utils from '../utils';

class MemberScoresTable extends React.Component {
  constructor(props) {
    super(props);

    this.dateFormatter = this.dateFormatter.bind(this);
    this.pinFormatter = this.pinFormatter.bind(this);
  }
  
  dateFormatter(data) {
    return utils.convertUtc(data);
  }

  pinFormatter(data, row) {
    let pin = utils.getPin(row.date);

    return (
      <img src={require(`../images/${pin.name}_pin.png`)} />
    );
  }

  render() {
    const { bowlerScores } = this.props;

    let tableOptions = {
      sizePerPage: 5,
      paginationSize: 3,
      hideSizePerPage: true
    };

    return (
      <div>
        <BootstrapTable data={bowlerScores} striped={true} condensed={true} pagination={true} options={tableOptions}>
          <TableHeaderColumn dataField="score_id" hidden={true} isKey={true}>Score ID</TableHeaderColumn>
          <TableHeaderColumn dataField={null} dataFormat={this.pinFormatter} width="150">Pin</TableHeaderColumn>
          <TableHeaderColumn dataField="score" dataSort={true}>Score</TableHeaderColumn>
          <TableHeaderColumn dataField="date" dataFormat={this.dateFormatter} dataSort={true} width="250">Date</TableHeaderColumn>
        </BootstrapTable>
      </div>
    );
  }
}

MemberScoresTable.propTypes = {
  bowlerScores: PropTypes.array
};

export default MemberScoresTable;
