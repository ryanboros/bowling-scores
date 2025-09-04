import moment from 'moment';
import * as _ from 'lodash';

import * as constants from '../constants';

export function getFullname(bowler) { 
  return `${bowler.first_name} ${bowler.last_name}`;
}

export function convertUtc(utc) {
  return moment.utc(utc*1000).format('MM/DD/YYYY');
}

export function convertUtcToDate(utc) {
  return moment.utc(utc*1000).toDate();
}

export function getPin(utc) {
  if (utc <= constants.SILVER_PIN_END) {
    return constants.SILVER_PINS;
  } else if (utc <= constants.GOLD_PIN_END) {
    return constants.GOLD_PINS;
  }

  return constants.BLACK_PINS;
}

export function getHighScore(scores) {
  return _.chain(scores)
    .map('score')
    .max()
    .value();
}

export function getAvgScore(scores) {
  let sum = _.chain(scores)
    .map('score')
    .sum()
    .value();
  let tot = _.size(scores);

  return Math.round(sum/tot);
}

export function getDeuceGames(scores) {
  return _.chain(scores)
    .filter(score => score.score >= 200)
    .size()
    .value();
}

export function getSilverPins(scores) {
  return _.chain(scores)
    .filter(score => getPin(score.date) == constants.SILVER_PINS)
    .size()
    .value();
}

export function getGoldPins(scores) {
  return _.chain(scores)
    .filter(score => getPin(score.date) == constants.GOLD_PINS)
    .size()
    .value();
}

export function getBlackPins(scores) {
  return _.chain(scores)
    .filter(score => getPin(score.date) == constants.BLACK_PINS)
    .size()
    .value();
}

export function getRecordsTotal(bowlers, scores) {
  return _.chain(bowlers)
    .map(function(bowler, i) {
      return {
        id: i,
        name: getFullname(bowler),
        count: _.chain(scores)
          .filter(score => score.bowler_id == bowler.bowler_id)
          .size()
          .value()
      };
    })
    .sortBy('count')
    .value()
    .reverse();
}

export function getRecordsDeuce(bowlers, scores) {
  let bs;

  return _.chain(bowlers)
    .map(function(bowler, i) {
      bs = _.filter(scores, {bowler_id: bowler.bowler_id});

      return {
        id: i,
        name: getFullname(bowler),
        count: getDeuceGames(bs)
      };
    })
    .filter(record => record.count > 0)
    .sortBy('count')
    .value()
    .reverse();
}

export function getRecordsSilver(bowlers, scores) {
  let bs;

  return _.chain(bowlers)
    .map(function(bowler, i) {
      bs = _.filter(scores, {bowler_id: bowler.bowler_id});

      return {
        id: i,
        name: getFullname(bowler),
        count: getSilverPins(bs)
      };
    })
    .filter(record => record.count > 0)
    .sortBy('count')
    .value()
    .reverse();
}

export function getRecordsGold(bowlers, scores) {
  let bs;

  return _.chain(bowlers)
    .map(function(bowler, i) {
      bs = _.filter(scores, {bowler_id: bowler.bowler_id});

      return {
        id: i,
        name: getFullname(bowler),
        count: getGoldPins(bs)
      };
    })
    .filter(record => record.count > 0)
    .sortBy('count')
    .value()
    .reverse();
}

export function getRecordsBlack(bowlers, scores) {
  let bs;

  return _.chain(bowlers)
    .map(function(bowler, i) {
      bs = _.filter(scores, {bowler_id: bowler.bowler_id});

      return {
        id: i,
        name: getFullname(bowler),
        count: getBlackPins(bs)
      };
    })
    .filter(record => record.count > 0)
    .sortBy('count')
    .value()
    .reverse();
}