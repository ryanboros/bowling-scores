import React, {PropTypes} from 'react';
import * as _ from 'lodash';
import moment from 'moment';

import { d3, LineChart } from 'react-d3-components';
import * as utils from '../utils';

class TimelineChart extends React.Component {
  constructor(props) {
    super(props);
  }

  data(bs) {
    //const { scores, bowler } = this.props;

    let d = [];
    let x, y;

    bs.map(function(score, i) {
      x = utils.convertUtcToDate(score.date);
      y = score.score;
      d.push({x: x, y: y});
    });

    return {
      label: '',
      values: d
    };
  }

  render() {
    const { scores, bowler } = this.props;

    let bs = _.filter(scores, {'bowler_id' : bowler.bowler_id});
    let start = _.get(_.first(bs), 'date');
    let end = _.get(_.last(bs), 'date');

    let data = this.data(bs);
    let xscale = d3.time
      .scale()
      .domain([utils.convertUtcToDate(start), utils.convertUtcToDate(end)])
      .range([0, 600 - 70]);
    let xaxis = {
      tickValues: xscale.ticks(d3.time.day, 2), 
      tickFormat: d3.time.format("%m/%d")
    };
    
    return (
      <div>
        <LineChart
            data={data}
            width={600}
            height={200}
            margin={{top: 10, bottom: 50, left: 50, right: 20}}
            xScale={xscale}
            xAxis={xaxis} />

      </div>
    );
  }
}

TimelineChart.propTypes = {
  scores: PropTypes.array,
  bowler: PropTypes.object
};

export default TimelineChart;