// Create a product object with productName, price and quantity. Calculate total price.

let product={
    prodName:"Laptop",
    price:56400,
    quantity:22,

    calculate:function(){
      let totalPrice=this.price*this.quantity;
      console.log("Total Price of Products:"+totalPrice);
    }
}
product.calculate();
