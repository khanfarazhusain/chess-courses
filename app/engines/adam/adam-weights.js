/* Adam: the weights of the judgement terms (adam-judgment.js), in centipawns per unit of the term's measure.
 * Written by tools/tune_judgment.js from the course's worked examples (2839 positions, report in tools/judgment-fit.json);
 * edit by hand only to experiment. */
(function (root) {
  'use strict';
  const AdamWeights = {
    fitted: {"date":"2026-12-14","positions":2839,"solvedBefore":70.1,"solvedAfter":71,"heldOut":70.1},
    weights: {"J1": 60, "J2": 10, "J3": 6, "J4": 3, "J5": 12, "J6": 5, "J7": 11, "J8": 5, "J9": 15, "J10": 23, "J11": 15, "J12": 0, "J13": 15, "J14": 38, "J15": 50, "J16": 60},
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = AdamWeights; else root.AdamWeights = AdamWeights;
})(typeof self !== 'undefined' ? self : this);
