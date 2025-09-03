//Element Reference
const productData = document.getElementById("product-data");
const cartData = document.getElementById("cart-data");
const feedbackEle = document.getElementById("feedback");
const totalPrice = document.getElementById("total-price");
const clearCart = document.getElementById("clear-cart-button");
const priceSort = document.getElementById("priceSort");
const purchaseBtn = document.getElementById("purchase");
const finalPurchase = document.getElementById("finalPurchase");
//Default Products
const products = [
  {
    id: 1,
    name: "Wireless Earbuds",
    category: "Electronics",
    price: 1999,
    inStock: true,
    rating: 4.5,
    image: "https://m.media-amazon.com/images/I/61kWB+uzR2L._AC_SL1500_.jpg", // Earbuds
  },
  {
    id: 2,
    name: "Smartphone",
    category: "Electronics",
    price: 15999,
    inStock: false,
    rating: 4.2,
    image:
      "https://www.gbalaji.co/wp-content/uploads/2024/08/infinix-GT-20pro-macha-silver-2.jpg", // Smartphone
  },
  {
    id: 3,
    name: "Running Shoes",
    category: "Footwear",
    price: 2999,
    inStock: true,
    rating: 4.7,
    image:
      "https://static.nike.com/a/images/t_PDP_936_v1/f_auto,q_auto:eco/3138c8f0-5929-48d7-8c58-9126f53d8463/NIKE+INTERACT+RUN+EASYON.png", // Shoes
  },
  {
    id: 4,
    name: "Backpack",
    category: "Accessories",
    price: 1499,
    inStock: true,
    rating: 4.3,
    image: "https://img.fruugo.com/product/2/55/951663552_max.jpg", // Backpack
  },
  {
    id: 5,
    name: "Coffee Maker",
    category: "Home Appliances",
    price: 3499,
    inStock: false,
    rating: 4.0,
    image:
      "https://images-cdn.ubuy.co.in/653fc5a70fdd3b03d3619ee4-mainstays-black-5-cup-drip-coffee-maker.jpg", // Coffee Maker
  },
];

//Rendering Products
products.forEach((product) => {
  const SingleProduct = `<div class="product-row">
  <img class="image" src="${product.image}"/>
    <p>${product["name"]} - Rs.${product.price}</p>
    <button onclick="addToCart(${product.id})">Add to Cart</button>
    </div>`;
  productData.insertAdjacentHTML("beforeend", SingleProduct);

  // const divElement=document.createElement('div');
  // divElement.className='product-row';
  // divElement.innerHTML=`<p>${product.name} - Rs.${product.price}</p>
  // <button>Add to Cart</button>`;
  // productData.appendChild(divElement);
});

//Empty cart
let cart = [];

//Add to cart
function addToCart(id) {
  // console.log(`Product added to cart with ID:${id}`);
  //check if the product is already avaliable in the cart.
  const checkProduct = cart.some((product) => product.id === id);
  if (checkProduct)
    return updateUserFeedback(`Product already added to the Cart`, "red");
  const productToAdd = products.find((product) => {
    // console.log(product.name);
    return product.id === id;
  });
  // console.log(productToAdd);
  cart.push(productToAdd);
  console.log(cart);
  renderCartDetails();

  updateUserFeedback(`${productToAdd.name} Added to the Cart`, "green");

  //My own code some error add to cart
  // let cartArr = [];
  // for (let i = 0; i < products.length; i++) {
  //   if (products[i].id === id) {
  //     cartArr.push(products[i]);
  //     cartArr.forEach(function (product) {
  //       const SingleCartProduct = `<div class="product-row">
  //   <p>${cartArr[0].name} - Rs.${cartArr[0].price}</p>
  //   <button onclick="addToCart()">Remove</button>
  //   </div>`;
  //       cartData.insertAdjacentHTML("beforeend", SingleCartProduct);
  //     });
  //     console.log(cartArr[0].name);
  //   }
  // }

  //youtube
}

//Render Cart Details
function renderCartDetails() {
  cartData.innerHTML = "";
  cart.forEach(function (product) {
    const SingleCartProduct = `<div class="product-row">
    <img class="image" src="${product.image}"/>
    <p>${product.name} - Rs.${product.price}</p>
    <button onclick="removeFromCart(${product.id})">Remove</button>
    </div>`;
    cartData.insertAdjacentHTML("beforeend", SingleCartProduct);
  });
  // let totalSumPrice = 0;
  // for (let i = 0; i < cart.length; i++) {
  //   totalSumPrice = totalSumPrice + cart[i].price;
  // }

  const totalSumPrice = cart.reduce(function (acc, curProduct) {
    return acc + curProduct.price;
  }, 0);
  totalPrice.textContent = `Rs. ${totalSumPrice}`;
}

//Remove from Cart
function removeFromCart(id) {
  console.log(id);
  const product = cart.find((product) => product.id === id);
  let productId = cart.findIndex((product) => product.id === id);
  cart.splice(productId, 1);
  renderCartDetails();
  updateUserFeedback(`${product.name} removed successfully`);
}

//Feedback
let feedbackTime;
function updateUserFeedback(msg, response) {
  clearTimeout(feedbackTime);
  feedbackEle.style.display = "block";
  if (response === "green") {
    feedbackEle.style.backgroundColor = "green";
    feedbackEle.style.color = "white";
  } else {
    feedbackEle.style.backgroundColor = "red";
    feedbackEle.style.color = "white";
  }
  feedbackEle.innerHTML = msg;
  feedbackTime = setTimeout(function () {
    feedbackEle.style.display = "none";
  }, 2000);
}

//clear Btn
clearCart.addEventListener("click", () => {
  if (cart.length > 0) {
    cart.length = 0;
    renderCartDetails();
    updateUserFeedback("Cart is Cleared", "green");
  } else {
    updateUserFeedback("No more products to clear the cart", "red");
  }
});

//Sort Btn
priceSort.addEventListener("click", () => {
  if (cart.length > 0) {
    cart.sort((product1, product2) => product1.price - product2.price);
    updateUserFeedback("Products sorted", "green");
    renderCartDetails();
  } else {
    updateUserFeedback("Please add products to the cart", "red");
  }
});

let TimerBtn;
purchaseBtn.addEventListener("click", () => {
  clearTimeout(TimerBtn);
  finalPurchase.style.display = "block";
  if (cart.length > 0) {
    cart.length = 0;
    renderCartDetails();
    finalPurchase.innerHTML = "<b>Thanks for purchasing ❤️</b>";
    updateUserFeedback("Thanks for purchasing ❤️", "green");
  } else {
    finalPurchase.innerHTML = "<b>Please add something to the cart...</b>";
    updateUserFeedback("Please add something to the cart...", "red");
  }
  TimerBtn = setTimeout(() => {
    finalPurchase.style.display = "none";
  }, 3000);
});
