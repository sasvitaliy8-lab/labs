'use strict';

const removeElement = (array, item) => {
  const index = array.indexOf(item);
  array.splice(index, 1);
};

module.exports = { removeElement };
