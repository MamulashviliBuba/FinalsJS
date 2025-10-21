let section = document.querySelector(".gridMap")
let productCounter = document.querySelector(".productCounter")

function cartItems() {
  section.innerHTML = `
    <h2>Cart</h2>
    <div class="cartCard">
      <p class="product centralisation">Product</p>
      <div class="group">
        <p class="quantity centralisation">Quantity</p>
        <p class="price centralisation">Price</p>
        <p class="total centralisation">Total</p>
      </div>
    </div>
  `;

  fetch("https://restaurant.stepprojects.ge/api/Baskets/GetAll")
    .then(response => response.json())
    .then(data => {
      if (data.length > 0) {
        let grandTotal = 0;

        data.forEach(item => {

          const itemTotal = Number(item.price) * Number(item.quantity);
          grandTotal += itemTotal;


          section.innerHTML += `
            <div class="card">
              <div class="left">
                <div class="buttons">
                  <i class="fa-solid fa-xmark" onclick="removeFromCart(${item.product.id})"></i>
                  <i class="fa-solid fa-pencil"></i>
                </div>
                <div class="productInfo">
                  <div class="picture" style="background-image: url('${item.product.image}'); background-size: contain;"></div>
                  <p>${item.product.name}</p>
                </div>
              </div>
              <div class="right">
                <div class="qtyMenu">
                  <span>
                    <i class="fa-solid fa-plus" onclick="increase(${item.quantity}, ${item.price}, ${item.product.id})"></i>
                    <p>${item.quantity}</p>
                    <i class="fa-solid fa-minus" ${item.quantity == 1 ? 'disabled' : ''} onclick="decrease(${item.quantity}, ${item.price}, ${item.product.id}, event)"></i>
                  </span>
                </div>
                <div class="itemPrice">
                  <p>${item.price.toFixed(2)}</p>
                </div>
                <div class="itemTotal">
                  <p>${itemTotal.toFixed(2)}</p>
                </div>
              </div>
            </div>
          `;
        });

        section.innerHTML += `
          <div class="cartSum">
            <h3>Total: <span id="cartTotal">${grandTotal.toFixed(2)}$</span></h3>
          </div>
        `;
      } else {
        section.innerHTML = `<h3>Cart is Empty</h3>`;
      }

      updateCartCount();
    })
    .catch(() => {
      section.innerHTML = `<h3>Unable to load cart</h3>`;
      productCounter.textContent = 0;
    });
}

cartItems()


function card(item) {
  return `
    <div class="card">
            <div class="left">
              <div class="buttons">
                <i class="fa-solid fa-xmark" onclick="removeFromCart(${item.product.id})" class="btn btn-danger"></i>
                <i class="fa-solid fa-pencil"></i>
              </div>
              <div class="productInfo">
                <div
                  class="picture"
                  style="
                    background-image: url('${item.product.image}');
                    background-size: contain;
                  "
                ></div>
                <p>${item.product.name}</p>
              </div>
            </div>
            <div class="right">
              <div class="qtyMenu">
                <span>
                  <i class="fa-solid fa-plus" onclick="increase(${item.quantity}, ${item.price}, ${item.product.id})"></i>
                  <p>${item.quantity}</p>
                  <i class="fa-solid fa-minus" ${item.quantity == 1 ? 'disabled' : ''}  onclick="decrease(${item.quantity}, ${item.price}, ${item.product.id}, event)"></i>
                </span>
              </div>
              <div class="itemPrice">
                <p>${item.price}</p>
              </div>
              <div class="itemTotal">
                <p>${item.quantity * item.price}</p>
              </div>
            </div>
          </div>`
}



function increase(quantity, price, id) {
  quantity++
  let info = {
    quantity: quantity,
    price: price,
    productId: id
  }
  fetch("https://restaurant.stepprojects.ge/api/Baskets/UpdateBasket", {
    method: "PUT",
    headers: {
      accept: "*/*",
      "Content-Type": "application/json"
    },
    body: JSON.stringify(info)
  }).then(res => res.text())
    .then(() => {
      cartItems()

    })

}
function decrease(quantity, price, id, e) {

  quantity--
  let info = {
    quantity: quantity,
    price: price,
    productId: id
  }
  fetch("https://restaurant.stepprojects.ge/api/Baskets/UpdateBasket", {
    method: "PUT",
    headers: {
      accept: "*/*",
      "Content-Type": "application/json"
    },
    body: JSON.stringify(info)
  }).then(res => res.text())
    .then(() => {
      cartItems()

    })

}

function removeFromCart(id) {
  fetch(`https://restaurant.stepprojects.ge/api/Baskets/DeleteProduct/${id}`, {
    method: "DELETE",
    headers: {
      accept: "*/*"
    }
  })
    .then(res => res.text())
    .then(() => {
      section.innerHTML = ""
      cartItems()

    })

}

function updateCartCount() {
  productCounter.textContent = ""
  fetch("https://restaurant.stepprojects.ge/api/Baskets/GetAll")
    .then(res => res.json())
    .then(data => {
      if (data.length > 0) {
        productCounter.textContent = data.length;
      }
      else {
        productCounter.textContent = 0;
      }
    })
    .catch(() => {
      productCounter.textContent = 0;
    });
}

updateCartCount();

let burger = document.querySelector(".burger");
let navLinks = document.querySelector(".navLinks");

burger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  burger.classList.toggle("toggle");
});
