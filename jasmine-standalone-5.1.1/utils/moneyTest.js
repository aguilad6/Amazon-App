import {formatCurrency} from '../../scripts/utils/money.js';


//we can also use describe within describe which helps us organise our code better
describe("test suite: formatCurrency", () =>{
  it("converts cents into dollars", ()=>{
    expect(formatCurrency(2095)).toEqual("20.95");//lets us compare a value to another value  (checks if both values are equal and displays result on the page)

  });//creates a test

  it('works with 0', () => {
    expect(formatCurrency(0)).toEqual("0.00");
  });

  it('rounds up to the nearest cent', () =>{
    expect(formatCurrency("2000.5")).toEqual("20.01");
  })

}); //creates a test suite second parameter is a function to test
