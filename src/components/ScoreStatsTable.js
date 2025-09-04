import React, {PropTypes} from 'react';
import { 
  Table
} from 'react-bootstrap';

class ScoreStatsTable extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    const { avgScore, deuceGames, highScore } = this.props;

    return (
      <Table striped>
        <thead>
          <tr>
            <th>
              Score Stats
            </th>
            <th />
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>High Score</td>
            <td>{highScore}</td>
          </tr>
          <tr>
            <td>Average Score</td>
            <td>{avgScore}</td>
          </tr>
          <tr>
            <td>Deuce (200) Games</td>
            <td>{deuceGames}</td>
          </tr>
        </tbody>
      </Table>
    );
  }
}

ScoreStatsTable.propTypes = {
  avgScore: PropTypes.number,
  deuceGames: PropTypes.number,
  highScore: PropTypes.number
};

export default ScoreStatsTable;