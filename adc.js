// Selecting elements from the DOM
let iconCart = document.querySelector('.icon-cart'); // Icon to open/close the cart
let closeCart = document.querySelector('.close'); // Close button inside the cart
let body = document.querySelector('body'); // Body element
let listProductHTML = document.querySelector('.listProduct'); // Container for product list
let listCartHTML = document.querySelector('.listCart'); // Container for the shopping cart
let iconCartSpan = document.querySelector('.icon-cart span'); // Span inside the cart icon for displaying total quantity

// Arrays to store product and cart data
let listProducts = []; // Array to store product information
let carts = []; // Array to store shopping cart items

// Event listener for opening/closing the cart when clicking on the cart icon
iconCart.addEventListener('click', () => {
    body.classList.toggle('showCart'); // Toggle the 'showCart' class on the body
})

// Event listener for closing the cart when clicking on the close button
closeCart.addEventListener('click', () => {
    body.classList.toggle('showCart'); // Toggle the 'showCart' class on the body
})

// Function to add product data to the HTML
const addDataToHTML = () => {
    listProductHTML.innerHTML = '';
    // Check if there are products in the list
    if (listProducts.length > 0) {
        // Loop through each product and create HTML elements
        listProducts.forEach(product => {
            let newProduct = document.createElement('div');
            newProduct.classList.add('box');
            newProduct.dataset.id = product.id;
            newProduct.innerHTML = `
                <img src="${product.image}" alt="">
                <h2>${product.name}</h2>
                <h3 class="price">P${product.price}</h3>
                <button class="addCart">
                    Add to cart
                    <i class='bx bx-cart'></i>
                </button>
            `;
            // Append the new product element to the product container
            listProductHTML.appendChild(newProduct);
        })
    }
}

// Event listener for adding items to the cart when clicking on the "Add to cart" button
listProductHTML.addEventListener('click', (event) => {
    let positionClick = event.target;
    if (positionClick.classList.contains('addCart')) {
        // Get the product ID from the clicked element and add it to the cart
        let product_id = positionClick.parentElement.dataset.id;
        addToCart(product_id);
    }
})

// Function to add a product to the shopping cart
const addToCart = (product_id) => {
    let positionThisProductInCart = carts.findIndex((value) => value.product_id == product_id);
    // Check if the cart is empty
    if (carts.length <= 0) {
        // If empty, add the product with quantity 1 to the cart
        carts = [{
            product_id: product_id,
            quantity: 1
        }]
    } else if (positionThisProductInCart < 0) {
        // If the product is not in the cart, add it with quantity 1
        carts.push({
            product_id: product_id,
            quantity: 1
        });
    } else {
        // If the product is already in the cart, increment its quantity
        carts[positionThisProductInCart].quantity = carts[positionThisProductInCart].quantity + 1;
    }
    // Update the cart in the HTML and in the browser's memory
    addCartToHTML();
    addCartMemory();
}

// Function to save the cart data to the browser's memory
const addCartMemory = () => {
    localStorage.setItem('cart', JSON.stringify(carts));
}

// Function to update the cart in the HTML
const addCartToHTML = () => {
    listCartHTML.innerHTML = '';
    let totalQuantity = 0;
    // Check if there are items in the cart
    if (carts.length > 0) {
        // Loop through each cart item and create HTML elements
        carts.forEach(cart => {
            totalQuantity = totalQuantity + cart.quantity;
            let newCart = document.createElement('div');
            newCart.classList.add('item');
            newCart.dataset.id = cart.product_id;
            let positionProduct = listProducts.findIndex((value) => value.id == cart.product_id);
            let info = listProducts[positionProduct];
            newCart.innerHTML = `
            <div class="image">
                <img src="${info.image}" alt="">
            </div>
            <div class="name">
                ${info.name}
            </div>
            <div class="totalPrice">
                ${info.price * cart.quantity}
            </div>
            <div class="quantity">
                <span class="minus">-</span>
                <span>${cart.quantity}</span>
                <span class="plus">+</span>
            </div>
            `;
            // Append the new cart item to the cart container
            listCartHTML.appendChild(newCart);
        })
    }
    // Update the total quantity displayed in the cart icon
    iconCartSpan.innerText = totalQuantity;
}

// Event listener for updating the cart when clicking on the "+" or "-" buttons inside the cart
listCartHTML.addEventListener('click', (event) => {
    let positionClick = event.target;
    if (positionClick.classList.contains('minus') || positionClick.classList.contains('plus')) {
        // Get the product ID and type of operation from the clicked element and update the quantity
        let product_id = positionClick.parentElement.parentElement.dataset.id;
        let type = 'minus';
        if (positionClick.classList.contains('plus')) {
            type = 'plus';
        }
        changeQuantity(product_id, type);
    }
})

// Function to change the quantity of a product in the cart
const changeQuantity = (product_id, type) => {
    let positionItemCart = carts.findIndex((value) => value.product_id == product_id);
    if (positionItemCart >= 0) {
        switch (type) {
            case 'plus':
                // Increment the quantity if the "+" button is clicked
                carts[positionItemCart].quantity = carts[positionItemCart].quantity + 1;
                break;

            default:
                // Decrement the quantity if the "-" button is clicked
                let valueChange = carts[positionItemCart].quantity - 1;
                if (valueChange > 0) {
                    carts[positionItemCart].quantity = valueChange;
                } else {
                    // Remove the item from the cart if the quantity becomes 0
                    carts.splice(positionItemCart, 1);
                }
                break;
        }
    }
    // Update the cart in the browser's memory and in the HTML
    addCartMemory();
    addCartToHTML();
}

// Function to initialize the application
const initApp = () => {
    // Fetch data from a JSON file (assumed to be named 'products.json')
    fetch('products.json')
        .then(response => response.json())
        .then(data => {
            listProducts = data;
            // Add product data to the HTML
            addDataToHTML();

            // Get cart data from the browser's memory
            if (localStorage.getItem('cart')) {
                carts = JSON.parse(localStorage.getItem('cart'));
                // Add cart data to the HTML
                addCartToHTML();
            }
        })
}

// Call the initialization function to start the application
initApp();
