'use strict';

const array = () => {
  const items = [];
  const a = (i) => items[i];
  a.push = (value) => {
      items.push(value);
  };
  a.pop = () => {
    if (items.length === 0) {
      return null;
    }
     return items.pop();
  };
    return a;
};

module.exports = { array };
