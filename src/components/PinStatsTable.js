import React, {PropTypes} from 'react';
import { 
  Table
} from 'react-bootstrap';

class PinStatsTable extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    const { blackPins, bowlerScores, goldPins, silverPins } = this.props;

    return (
      <Table striped>
        <thead>
          <tr>
            <th>Pin Stats</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Silver Pins</td>
            <td><img src={require('../images/silver_pin.png')} width={6} height={18} /> {silverPins}</td>
          </tr>
          <tr>
            <td>Gold Pins</td>
            <td><img src={require('../images/gold_pin.png')} width={6} height={18} /> {goldPins}</td>
          </tr>
          <tr>
            <td>Black Pins</td>
            <td><img src={require('../images/black_pin.png')} width={6} height={18} /> {blackPins}</td>
          </tr>
        </tbody>
        <tfoot>
          <tr>
            <td>Total Pins</td>
            <td>{bowlerScores.length}</td>
          </tr>
        </tfoot>
      </Table>     
    );
  }
}

PinStatsTable.propTypes = {
  blackPins: PropTypes.number,
  bowlerScores: PropTypes.array,
  goldPins: PropTypes.number,
  silverPins: PropTypes.number
};

export default PinStatsTable;