const multiply = require('./multiply');

describe('multiply function', () => {
  it('multiplies 2 * 3 to equal 6', () => {
    expect(multiply.multiply(2, 3)).toBe(6);
  });
});
