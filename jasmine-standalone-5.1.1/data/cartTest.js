import { addToCart, cart, loadFromStorage } from "../../data/cart.js";

describe('test suite: addToCart',() =>{
  it('adds an existing product to the cart',() =>{

    spyOn(localStorage, 'setItem'); // a mock only lasts for one test which is why we mock setItem and getItem twice in each different test

    spyOn(localStorage, 'getItem').and.callFake(() =>{
      return JSON.stringify([{
        productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity: 1,
        deliveryOptionId: '1'
      }]);
    });
    loadFromStorage();

    addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart.length).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);

    expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart[0].quantity).toEqual(2);//as now we are adding an existing product the quantity should go to 2 not one so we just add one to this line and now it will work

  });
  it('adds a new product to the cart',() =>{
    //spyOn records every time a method is used 
    spyOn(localStorage, 'setItem');//so that our test doesn't save an empty cart to local storage we want to mock the 'setItem' before we do the addToCart function

    spyOn(localStorage, 'getItem').and.callFake(() =>{
      return JSON.stringify([]);
    });
    loadFromStorage();

    //console.log(localStorage.getItem('cart'));
    addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart.length).toEqual(1);

    //this checks how many times the localStorage.setItem has been called # checks if a method was called once
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);

    expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart[0].quantity).toEqual(1);
  });
});