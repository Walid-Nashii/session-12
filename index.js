  document.addEventListener('DOMContentLoaded',function(){
    reRenderGallery()
    updateCartTotal();
     
   })
// let listProducts =[];
let carts = [];
const listProducts = [
  {
    id : 1,
    name :'LD01 LOUNGE CHAIR',
    price : 200 ,
    image :'images/images-1.webp'

  },
    {
    id : 2,
    name :'LD02 LOUNGE CHAIR',
    price : 210 ,
    image :'images/images-2.webp'

  },
    {
    id : 3,
    name :'LD03 LOUNGE CHAIR',
    price : 270 ,
    image :'images/images-3.jpg'

  },
    {
    id : 4,
    name :'LD04 LOUNGE CHAIR',
    price : 300 ,
    image :'images/images-4.jpg'

  },
    {
    id : 5,
    name :'LD05 LOUNGE CHAIR',
    price : 150 ,
    image :'images/images-5.jpg'

  },
    {
    id : 6,
    name :'LD06 LOUNGE CHAIR',
    price : 290 ,
    image :'images/images-6.jpg'

  },
    {
    id : 7,
    name :'LD07 LOUNGE CHAIR',
    price : 370 ,
    image :'images/images-7.jpg'

  },
    {
    id : 8,
    name :'LD08 LOUNGE CHAIR',
    price : 170 ,
    image :'images/images-1.webp'

  }
]


let iconCart = document.querySelector('.icon-cart');
let body = document.querySelector('body');
let closeCart = document.querySelector('.close');
let  listProductHTML = document.querySelector('.listProduct');
let listCartHTML = document.querySelector('.listCart');
let iconCartSpan = document.querySelector('.icon-cart span');
// let minus = document.querySelector('.minus')
// let plus = document.querySelector('.plus')


iconCart.addEventListener('click', () => {
body.classList.toggle('showCart')
})
closeCart.addEventListener('click' , () => {
  body.classList.toggle('showCart' , false)
})
// add data to html (gallery of products)

 const addDataToHtml = () => {
 listProductHTML.innerHTML = '';  
  if (listProducts.length > 0){
    listProducts.forEach(function(product){
      let newProduct = document.createElement('div')
      
      newProduct.classList.add('item')
      newProduct.dataset.id = product.id;
      newProduct.innerHTML =` <img src="${product.image}" alt="image 1">
       <h2>${product.name}</h2>
        <div class="price">$${product.price}</div>
        <button class="addCart">Add To Cart</button>
    `;
    listProductHTML.appendChild(newProduct)
    })
  }
 }
 

 
//  my own
 function reRenderGallery() {
      
          addDataToHtml()
           addCartToHTML()
        };
     
     
      // changeQuantity(product_id, type);
      
      

      listProductHTML.addEventListener('click', (event) =>{
        let positionClick = event.target;
        if(positionClick.classList.contains('addCart')) {
          let product_id = positionClick.parentElement.dataset.id;
          addToCart(product_id);
        }
        // addCartToHTML()
      })
      function addToCart(product_id){
        let positionThisProductInCart = carts.findIndex((value) =>value.product_id == product_id)
        if(carts.length <= 0){
          carts = [{
             product_id: product_id,
            quantity:1
          }]
         }
         else if(positionThisProductInCart <0){
          
carts.push({
    product_id: product_id,
            quantity:1
})
         }
         else{
          carts[positionThisProductInCart].quantity = carts[positionThisProductInCart].quantity +1;
         }
         addCartToHTML();
         updateCartTotal();
        //  changeQuantity(product_id, type);
         

 

        }
        

        function addCartToHTML(){
          listCartHTML.innerHTML = '';
          let totalQuantity = 0;
          if (carts.length > 0){
            carts.forEach(cart => {
              totalQuantity = totalQuantity + cart.quantity;
              let newCart = document.createElement('div');
              
              newCart.classList.add('item');
              newCart.dataset.id = cart.product_id;
              let positionProduct  = listProducts.findIndex((value) => value.id == cart.product_id);
              let info = listProducts[positionProduct]
              newCart.innerHTML = 
              `  <div class="image">
          <img src="${info.image}" alt="image 1">
        </div>
        <div class="name">${info.name}</div>
        <div class="totalPrice">$${info.price * cart.quantity}</div>
        <div class="quantity">
          <button class="quantity-btn minus" data-action="decrease"> -</button>
          <span>${cart.quantity}</span>
          <button class="quantity-btn plus" data-action="increase">+ </button>
        </div> `
        listCartHTML.appendChild(newCart);
            })
          }
          iconCartSpan.innerText = totalQuantity
        }
 
          listCartHTML.addEventListener('click', (event) => {
  const button = event.target.closest('.quantity-btn');
  
  if (!button) return; // Exit if not a quantity button
  
  const cartItem = button.closest('.item');
  const product_id = cartItem.dataset.id;
  const action = button.dataset.action;
  
  if (action === 'increase' || action === 'decrease') {
    changeQuantity(product_id, action === 'increase' ? 'plus' : 'minus');
  }
});
function changeQuantity(product_id, type) {
  let positionItemInCart = carts.findIndex((value) => value.product_id == product_id);
  if (positionItemInCart >= 0) {
    switch(type) {
      case 'plus':
        carts[positionItemInCart].quantity += 1;
        break;
      default: // 'minus'
        let valueChange = carts[positionItemInCart].quantity - 1;
        if (valueChange > 0) {
          carts[positionItemInCart].quantity = valueChange;
        } else {
          carts.splice(positionItemInCart, 1); // Remove if quantity reaches 0
        }
        break;
    }
    updateCartTotal();
    addCartToHTML(); // Update the display
  }
}

  function updateCartTotal() {
  // Initialize total to 0
  let total = 0;
  
  // Calculate total by going through each cart item
  carts.forEach(cartItem => {
    // Find the corresponding product in your listProducts array
    const product = listProducts.find(p => p.id === cartItem.product_id);
    
    // Only add to total if product exists and has valid price
    if (product && typeof product.p  === 'number') {
      total += product.price * cartItem.quantity;
    }
  });
  
  // Update the display
  const totalElement = document.getElementById('cartTotal');
  if (totalElement) {
    totalElement.textContent = total.toFixed(2);
  }
}