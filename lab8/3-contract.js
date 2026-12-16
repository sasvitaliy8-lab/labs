'use strict';

const contract = (fn, ...types) => (...args) => {
  const resultType = types[types.length - 1];
  for (let i = 0; i < args.length; i++) {
    const type = types[i].name.toLowerCase();
    if (typeof args[i] !== type) {
      throw new TypeError(`Argument ${i} must be ${types[i].name}`);
    }
  }
  const result = fn(...args);
  if (typeof result !== resultType.name.toLowerCase()) {
    throw new TypeError(`Result must be ${resultType.name}`);
  }
  return result;
};

module.exports = { contract };
