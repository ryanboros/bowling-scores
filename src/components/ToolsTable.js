import React, {PropTypes} from 'react';
import { 
  Table
} from 'react-bootstrap';

class ToolsTable extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    const { title, tools } = this.props;

    let toolElem;

    if (tools) {
      toolElem = tools.map(function(tool, i) {
        return (
          <tr key={i}>
            <td>{tool.name}</td>
            <td>{tool.version}</td>
            <td><a href={tool.link} target="_blank">{tool.link}</a></td>
          </tr>
        );
      });
    }

    return (
      <Table responsive striped style={{fontSize: 11}} className="tool-table">
        <thead>
          <tr>
            <th colSpan="3">{title}</th>
          </tr>
        </thead>
        <tbody>
          {toolElem}
        </tbody>
      </Table>    
    );
  }
}

ToolsTable.propTypes = {
  title: PropTypes.string,
  tools: PropTypes.array
};

export default ToolsTable;