let count = 0;

function addToCart(){
    count++;
    document.getElementById("cart-btn").innerText = `Cart (${count})`;
}