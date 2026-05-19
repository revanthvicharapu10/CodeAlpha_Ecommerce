let count = 0;

let cart = document.getElementById("cart");

document.querySelectorAll("button").forEach(button => {

button.addEventListener("click", () => {

    count++;

    cart.innerText = "Cart: " + count;

    alert("Product Added to Cart");

});

});