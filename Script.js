let total = 0;

function addToCart(name, price) {
    let cartItems = document.getElementById("cartItems");

    let item = document.createElement("li");
    item.textContent = name + " - ₹" + price;

    cartItems.appendChild(item);

    total = total + price;

    document.getElementById("total").textContent = total;
}

function placeOrder() {
    if (total === 0) {
        alert("Please add food items to cart!");
    } else {
        alert("Your order has been placed successfully!");

        document.getElementById("cartItems").innerHTML = "";
        total = 0;

        document.getElementById("total").textContent = total;
    }
}
