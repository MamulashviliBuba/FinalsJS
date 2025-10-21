let cardSection = document.querySelector(".shopCards")
let mainFilter = document.querySelector(".mainFilter")
let spiceSlider = document.getElementById("spiceSlider");
let spiceValue = document.getElementById("spiceValue");
let vegCheck = document.getElementById("vegCheck");
let noNutsCheck = document.getElementById("noNutsCheck");
let applyBtn = document.getElementById("applyBtn");
let resetBtn = document.getElementById("resetBtn");
let productCounter = document.querySelector(".productCounter")

function cardShop() {
    cardSection.innerHTML = "";
    fetch("https://restaurant.stepprojects.ge/api/Products/GetAll")
        .then((response) => response.json())
        .then((allCards) => allCards.forEach((item) => cardSection.innerHTML += card(item)))
        .catch(() => cardSection.innerHTML = "Connection Problem")
}

cardShop();

function card(item) {
    return `<div class="card">
                    <div class="top" style="background-image: url('${item.image}')">
                        <span class="priceTag">${item.price} $</span>
                        <span class="spiciness">Spiciness: ${item.spiciness}</span>
                    </div>
                    <div class="bottom">
                        <h3>${item.name}</h3>
                        <div class="veggieNuts">
                            <span>Vegeterian: <i style="color: ${item.vegeterian ? 'green' : 'red'}" class="fa-solid fa-square-${item.vegeterian ? 'check' : 'xmark'}"></i></span>
                            <span>Nuts: <i style="color: ${item.nuts ? 'green' : 'red'}" class="fa-solid fa-square-${item.nuts ? 'check' : 'xmark'}"></i></span>
                        </div>
                        <div class="buttons">
                            <button>View Details</button>
                            <button onclick="addToCart(${item.price}, ${item.id})">Add To Cart</button>
                        </div>
                    </div>
                </div>`
}

fetch("https://restaurant.stepprojects.ge/api/Categories/GetAll")
    .then((reponse) => reponse.json())
    .then((filterData) => filterData.forEach(item => mainFilter.innerHTML += `<li class="liButton" onclick="filterList(${item.id})">${item.name}</li>`))
    .catch(() => cardSection.innerHTML = "Connection Problem")

function filterList(id) {
    cardSection.innerHTML = "";
    fetch(`https://restaurant.stepprojects.ge/api/Categories/GetCategory/${id}`)
        .then((response) => response.json())
        .then(filterData => filterData.products.forEach(item => cardSection.innerHTML += card(item)))
        .catch(() => cardSection.innerHTML = "Connection Problem")
}



function fetchFilteredProducts(vegetarian, nuts, spiciness) {
    cardSection.innerHTML = "";

    const url = new URL("https://restaurant.stepprojects.ge/api/Products/GetFiltered");

    if (vegetarian) url.searchParams.append("vegeterian", "true");
    if (!nuts) url.searchParams.append("nuts", "false");
    if (spiciness !== "") url.searchParams.append("spiciness", spiciness);

    console.log("Fetching:", url.toString());

    fetch(url)
        .then(res => res.json())
        .then(data => {
            cardSection.innerHTML = "";
            if (!data || data.length === 0) {
                cardSection.innerHTML = "No products found";
            } else {
                data.forEach(item => cardSection.innerHTML += card(item));
            }
        })
        .catch(() => cardSection.innerHTML = "Connection Problem");
}



spiceSlider.addEventListener("input", () => {
    spiceValue.textContent = spiceSlider.value;
});

applyBtn.addEventListener("click", (e) => {
    e.preventDefault();

    const vegetarian = vegCheck.checked;
    const nuts = !noNutsCheck.checked;
    const spiciness = spiceSlider.value;

    fetchFilteredProducts(vegetarian, nuts, spiciness);
});

resetBtn.addEventListener("click", (e) => {
    e.preventDefault();

    spiceSlider.value = 0;
    spiceValue.textContent = 0;
    vegCheck.checked = false;
    noNutsCheck.checked = false;

    cardShop();
});

function addToCart(price, id) {
    let info = {
        quantity: 1,
        price: price,
        productId: id
    }

    fetch("https://restaurant.stepprojects.ge/api/Baskets/AddToBasket", {
        method: "POST",
        headers: {
            accept: "text/plain",
            "Content-Type": "application/json"
        },
        body: JSON.stringify(info)
    }).then(res => res.text())
        .then(() => {

        })

}

function updateCartCount() {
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




function register(e) {
    e.preventDefault()
    let formArea = new FormData(e.target)
    let finalForm = Object.fromEntries(formArea)

    fetch("https://api.everrest.educata.dev/auth/sign_up", {
        method: "POST",
        headers: {
            accept: 'application/json',
            "Content-Type": "application/json"
        },
        body: JSON.stringify(finalForm)
    }).then(res => res.json())
        .then(data => {
            console.log(data);

        })
}


function login(e) {
    e.preventDefault()
    let formArea = new FormData(e.target)
    let finalForm = Object.fromEntries(formArea)

    fetch("https://api.everrest.educata.dev/auth/sign_in", {
        method: "POST",
        headers: {
            accept: 'application/json',
            "Content-Type": "application/json"
        },
        body: JSON.stringify(finalForm)
    }).then(res => res.json())
        .then(data => {
            console.log(data);
            Cookies.set("user", data.access_token)
        })
}



function goToProfile() {
    if(Cookies.get("user")) {
        window.location.href = "./profile.html"
    }
    else {
        alert("You must Log in or Sign up")
        window.location.href = "./login.html"
    }
}

let burger = document.querySelector("header nav .burger");
let navLinks = document.querySelector("header nav .navLinks");


document.addEventListener("DOMContentLoaded", () => {
  const burger = document.querySelector(".burger");
  const navLinks = document.querySelector(".navLinks");

  if (!burger || !navLinks) return; 

  burger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    burger.classList.toggle("toggle");
  });
});