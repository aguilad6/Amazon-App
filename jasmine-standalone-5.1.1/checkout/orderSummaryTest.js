import { renderOrderSummary } from "../../scripts/checkout/orderSummary.js";
import {cart, loadFromStorage } from "../../data/cart.js";


//we need to test how the page looks, and how the page behaves
describe('test suite: renderOrderSummary', () =>{
  const productId1 = "e43638ce-6aa0-4b85-b27f-e1d07eb678c6";
  const productId2 = "15b6fc6f-327a-4ec4-896f-486349e85a3d";

  //runs this function before each test
  beforeEach(() =>{
    spyOn(localStorage, 'setItem');
    document.querySelector('.js-test-container').innerHTML =`
      <div class = "js-order-summary"></div>
      <div class = "js-payment-summary"></div>
    `;//we need payment summary here otherwise theres an error as when we refresh the ordersummary after deleting an item it re-renders the payment summary

    
    spyOn(localStorage, 'getItem').and.callFake(() =>{//this code is copied from the other cartTest which mocks local storage, allowing us to control what is in localStorage so we can do our test
      return JSON.stringify([{
          productId: productId1,
          quantity: 2,
          deliveryOptionId: '1',
        },{
          productId: productId2,
          quantity: 1,
          deliveryOptionId: '2',//this bigger cart has two different items with different quantities which allows us to test more things
        }]);
    });
    loadFromStorage();

    renderOrderSummary();
  });

  it('displays the cart',() =>{
    expect(
      document.querySelectorAll('.js-cart-item-container').length
    ).toEqual(2);//checks if there's two items in the cart
    expect(
      document.querySelector(`.js-product-quantity-${productId1}`).innerText
    ).toContain('Quantity: 2');//checks for presence of this string anywhere in the generated table

    expect(
      document.querySelector(`.js-product-quantity-${productId2}`).innerText
    ).toContain('Quantity: 1');

    document.querySelector('.js-test-container').innerHTML =``;

  });



  it('removes a product', () =>{
    document.querySelector(`.js-delete-link-${productId1}`).click()//this clicks delete on the first product
    expect(
      document.querySelectorAll('.js-cart-item-container').length
    ).toEqual(1);

    expect(
      document.querySelector(`.js-cart-item-container-${productId1}`)//checks if first item is gone
    ).toEqual(null);

    expect(
      document.querySelector(`.js-cart-item-container-${productId2}`)//checks if 2nd item still there
    ).not.toEqual(null);

  expect(cart.length).toEqual(1);
  expect(cart[0].productId).toEqual(productId2);


  document.querySelector('.js-test-container').innerHTML =``;
  });

});