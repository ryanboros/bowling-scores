import React, {PropTypes} from 'react';
import * as _ from 'lodash';
import { 
  Button,
  ButtonGroup,
  Panel
} from 'react-bootstrap';

import * as utils from '../utils';

class MemberNav extends React.Component {
  constructor(props) {
    super(props);
  }

  clickHandler(bowler) {
    const { eventHandler, scores } = this.props;
    let id = _.get(bowler, 'bowler_id');
    let bs = _.filter(scores.slice(), { 'bowler_id' : id });

    let select = {
      bowler: bowler,
      bowlerScores: bs
    };

    eventHandler(select, 'SELECT');
  }

  render() {
    const { bowlers } = this.props;
    let self = this;

    let buttonElem = bowlers.map(function(bowler, i){
      return (
        <Button 
            key={i}
            bsStyle="primary"
            onClick={self.clickHandler.bind(self, bowler)}>
          {utils.getFullname(bowler)}
        </Button>
      );
    });

    return (
      <Panel style={{height: 450, overflow: "auto"}}>
        <ButtonGroup vertical block>
          {buttonElem}
        </ButtonGroup>
      </Panel>
    );
  }
}

MemberNav.propTypes = {
  bowlers: PropTypes.array,
  scores: PropTypes.array,
  eventHandler: PropTypes.func
};

export default MemberNav;