'use strict';

const compose = (...fns) => {
  let handler = null;
  const f = (x) => {
    let res = x;
    for (let i = fns.length - 1; i >= 0; i--) {
      try {
        res = fns[i](res);
      } catch (e) {
        if (handler) handler(e);
         return undefined;
      }
    }
    return res;
  };
  f.on = (name, callback) => {
    if (name === 'error') {
      handler = callback;
    }
  };
  return f;
};

module.exports = { compose };
