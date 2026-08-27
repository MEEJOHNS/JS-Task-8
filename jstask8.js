let apicard = document.querySelector(".apicard");

let productCount = document.querySelector("#productCount");

let searchInput = document.querySelector("#searchInput");
let searchButton = document.querySelector("#searchButton");

let allButton = document.querySelector("#allButton");
let menButton = document.querySelector("#menButton");
let womenButton = document.querySelector("#womenButton");
let jewelleryButton = document.querySelector("#jewelleryButton");
let electronicsButton = document.querySelector("#electronicsButton");

let lowHighButton = document.querySelector("#lowHighButton");
let highLowButton = document.querySelector("#highLowButton");

let jsData = [];


// Fetch API

fetch("https://fakestoreapi.com/products")

    .then(function (response) {
        return response.json();
    })

    .then(function (data) {

        jsData = data;

        productCount.innerText =
            "Total Products: " + jsData.length;

        displayProducts(jsData);

    })

    .catch(function () {

        apicard.innerText = "Something went wrong";

    });


// Display Products

function displayProducts(products) {

    apicard.innerText = "";

    products.forEach(function (product) {

        let card = document.createElement("div");

        card.className = "card";


        let image = document.createElement("img");

        image.src = product.image;


        let title = document.createElement("h3");

        title.innerText = product.title;


        let category = document.createElement("p");

        category.innerText =
            "Category: " + product.category;


        let price = document.createElement("p");

        price.innerText =
            "Price: $" + product.price;


        let description = document.createElement("p");

        description.innerText =
            product.description;


        let viewButton = document.createElement("button");

        viewButton.innerText = "View Product";


        card.append(image);
        card.append(title);
        card.append(category);
        card.append(price);
        card.append(description);
        card.append(viewButton);

        apicard.append(card);

    });

}


// Task 2 — Show Only 5 Products

function showFiveProducts() {

    let fiveProducts = jsData.slice(0, 5);

    displayProducts(fiveProducts);

}


// Task 3 — Price Filter

function priceFilter() {

    let expensiveProducts = jsData.filter(function (product) {

        return product.price > 50;

    });

    displayProducts(expensiveProducts);

}


// Task 4 — Category Filter

function menProducts() {

    let result = jsData.filter(function (product) {

        return product.category === "men's clothing";

    });

    displayProducts(result);

}


// Task 6 — Search Product

searchButton.addEventListener("click", function () {

    let searchValue = searchInput.value.toLowerCase();

    let result = jsData.filter(function (product) {

        return product.title
            .toLowerCase()
            .includes(searchValue);

    });

    displayProducts(result);

});


// Task 7 — Low to High

lowHighButton.addEventListener("click", function () {

    let sortedProducts = [...jsData];

    sortedProducts.sort(function (a, b) {

        return a.price - b.price;

    });

    displayProducts(sortedProducts);

});


// Task 7 — High to Low

highLowButton.addEventListener("click", function () {

    let sortedProducts = [...jsData];

    sortedProducts.sort(function (a, b) {

        return b.price - a.price;

    });

    displayProducts(sortedProducts);

});


// Task 8 — All

allButton.addEventListener("click", function () {

    displayProducts(jsData);

});


// Task 8 — Men's Clothing

menButton.addEventListener("click", function () {

    let result = jsData.filter(function (product) {

        return product.category === "men's clothing";

    });

    displayProducts(result);

});


// Task 8 — Women's Clothing

womenButton.addEventListener("click", function () {

    let result = jsData.filter(function (product) {

        return product.category === "women's clothing";

    });

    displayProducts(result);

});


// Task 8 — Jewellery

jewelleryButton.addEventListener("click", function () {

    let result = jsData.filter(function (product) {

        return product.category === "jewelery";

    });

    displayProducts(result);

});


// Task 8 — Electronics

electronicsButton.addEventListener("click", function () {

    let result = jsData.filter(function (product) {

        return product.category === "electronics";

    });

    displayProducts(result);

});