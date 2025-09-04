import React, {PropTypes} from 'react';
import { BootstrapTable, TableHeaderColumn } from 'react-bootstrap-table';

import * as utils from '../utils';

class RecordsTable extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    let { recordLabel, records } = this.props;

    let tableOptions = {
      sizePerPage: 5,
      paginationSize: 3,
      hideSizePerPage: true
    };

    return (
      <div>
        <BootstrapTable data={records} striped={true} condensed={true} pagination={true} options={tableOptions}>
          <TableHeaderColumn dataField="id" hidden={true} isKey={true}>ID</TableHeaderColumn>
          <TableHeaderColumn dataField="name">Name</TableHeaderColumn>
          <TableHeaderColumn dataField="count" width="100">{recordLabel}</TableHeaderColumn>
        </BootstrapTable>
      </div>
    );
  }
}

RecordsTable.propTypes = {
  recordLabel: PropTypes.string,
  records: PropTypes.array
};

export default RecordsTable;