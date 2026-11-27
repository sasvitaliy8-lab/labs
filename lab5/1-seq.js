'use strict';

const seq = (f) => {
  const fns = [f];
  const next = (arg) => {
    if (typeof arg === 'number') {
        let res = arg;
      for (let i = fns.length - 1; i >= 0; i--) {
         res = fns[i](res);
      }
      return res;
    }
    fns.push(arg);
   return next;
  };
  return next;
};

module.exports = { seq };
