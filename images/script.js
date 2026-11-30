/* ==========================================
       PRODUCT DATABASE

       EDIT YOUR PRODUCTS HERE
    ========================================== */


    const products = [
    { id: 1, name: "Jordan 8 Retro Aqua", brand: "Jordan", price: 200, condition: "Brand New", category: "new", image: "images/IMG_2085.jpg" },
    { id: 2, name: "Jordan 5 Retro White Metallic", brand: "Jordan", price: 160, condition: "Brand New", category: "new", image: "images/IMG_2084.jpg" },
    { id: 3, name: "Jordan 12 Retro White/Blue", brand: "Jordan", price: 200, condition: "Brand New", category: "new", image: "images/IMG_1689.jpg" },
/* ========================================
           PRE-OWNED
        ======================================== */


        {
            id: 5,

            name:
            "Jordan 3 Retro",

            brand:
            "Jordan",

            price:
            199,

            condition:
            "Pre-Owned",

            category:
            "preowned",

            image:
            "images/photo-pending.svg"
        },


        {
            id: 6,

            name:
            "Nike Air Force 1",

            brand:
            "Nike",

            price:
            90,

            condition:
            "Pre-Owned",

            category:
            "preowned",

            image:
            "images/photo-pending.svg"
        },


        {
            id: 7,

            name:
            "Yeezy 350",

            brand:
            "Adidas",

            price:
            180,

            condition:
            "Pre-Owned",

            category:
            "preowned",

            image:
            "images/photo-pending.svg"
        },


        {
            id: 8,

            name:
            "Jordan 1 Retro",

            brand:
            "Jordan",

            price:
            225,

            condition:
            "Pre-Owned",

            category:
            "preowned",

            image:
            "images/photo-pending.svg"
        },


            { id: 9, name: "Abominable Pink Tracksuit", brand: "Abominable", price: 120, condition: "Brand New", category: "clothes", image: "images/IMG_2060.jpg" },
    { id: 10, name: "Abominable Green Tracksuit", brand: "Abominable", price: 120, condition: "Brand New", category: "clothes", image: "images/IMG_2061.jpg" }
];



    /* ==========================================
       CART
    ========================================== */


    let cart =
        JSON.parse(
            localStorage.getItem("soleCart")
        ) || [];


    function saveCart() {

        localStorage.setItem(
            "soleCart",
            JSON.stringify(cart)
        );

    }


    function addToCart(id) {

        const product =
            products.find(
                item => item.id === id
            );


        if (!product) return;


        cart.push(product);


        saveCart();

        updateCart();

        openCart();

    }


    function removeFromCart(index) {

        cart.splice(index, 1);

        saveCart();

        updateCart();

    }


    function updateCart() {

        document.getElementById(
            "cartCount"
        ).textContent =
            cart.length;


        const container =
            document.getElementById(
                "cartItems"
            );


        if (cart.length === 0) {

            container.innerHTML =
                `
                <p class="muted-cart">
                    Your cart is empty.
                </p>
                `;

        } else {

            container.innerHTML =

                cart.map(
                    (item, index) => `

                    <div class="cart-item">

                        <img
                            src="${item.image}"
                            alt="${item.name}"
                        >

                        <div
                            class="cart-item-info"
                        >

                            <div
                                class="cart-item-name"
                            >
                                ${item.name}
                            </div>

                            <div
                                class="cart-item-price"
                            >
                                $${item.price.toFixed(2)}
                            </div>

                        </div>

                        <button
                            class="remove-item"
                            onclick="removeFromCart(${index})"
                        >
                            ×
                        </button>

                    </div>

                `
                ).join("");

        }


        const total =
            cart.reduce(
                (sum, item) =>
                sum + item.price,
                0
            );


        document.getElementById(
            "cartTotal"
        ).textContent =
            "$" + total.toFixed(2);

    }



    /* ==========================================
       CART OPEN / CLOSE
    ========================================== */


    function openCart() {

        document
            .getElementById("cart")
            .classList.add("active");


        document
            .getElementById("cartOverlay")
            .classList.add("active");

    }


    function closeCart() {

        document
            .getElementById("cart")
            .classList.remove("active");


        document
            .getElementById("cartOverlay")
            .classList.remove("active");

    }



    /* ==========================================
       PRODUCT DISPLAY
    ========================================== */


    function renderProducts(
        containerId,
        category
    ) {


        const container =
            document.getElementById(
                containerId
            );


        const filtered =
            products.filter(
                product =>
                product.category === category && matchesFilters(product)
            );


        container.innerHTML =

            filtered.map(
                product => `

                <article
                    class="product"
                >

                    <div
                        class="product-image"
                    >

                        <img
                            src="${product.image}"
                            alt="${product.name}"
                        >

                    </div>


                    <div
                        class="condition"
                    >
                        ${product.condition}
                    </div>


                    <button
                        class="quick-add"
                        onclick="addToCart(${product.id})"
                    >
                        ADD TO CART
                    </button>


                    <div
                        class="product-info"
                    >

                        <div
                            class="product-brand"
                        >
                            ${product.brand}
                        </div>


                        <div
                            class="product-name"
                        >
                            ${product.name}
                        </div>
                        <p class="product-size">Size: ${product.size || "Not listed"}</p>


                        <div
                            class="product-price"
                        >
                            $${product.price.toFixed(2)}
                        </div>

                    </div>

                </article>

            `
            ).join("") || `<p class="empty-products">No matching items in this collection.</p>`;

    }



    /* ==========================================
       PAYMENT REDIRECT
    ========================================== */


    function checkout() {


        if (cart.length === 0) {

            alert(
                "Your cart is empty."
            );

            return;

        }


        /*
        ==================================================

        CHANGE THIS URL TO YOUR PAYMENT PAGE.

        EXAMPLE:

        const paymentURL =
        "https://buy.stripe.com/YOUR-LINK";

        OR:

        const paymentURL =
        "https://paypal.me/YOURNAME";

        ==================================================
        */


        const paymentURL =
        "https://YOUR-PAYMENT-LINK-HERE.com";


        alert("Checkout is not available yet.");

    }



    /* ==========================================
       GIVEAWAY
    ========================================== */


    function giveawayAlert() {

        alert(
            "Giveaway entry will be available soon!"
        );

    }



    /* ==========================================
       SELL
    ========================================== */


    function sellAlert() {

        alert(
            "SELL YOUR KICKS\n\n" +
            "Your sneaker submission form " +
            "will go here."
        );

    }



    /* ==========================================
       FAQ
    ========================================== */


    function toggleFAQ(button) {

        const item =
            button.parentElement;


        const allItems =
            document.querySelectorAll(
                ".faq-item"
            );


        allItems.forEach(
            otherItem => {

                if (
                    otherItem !== item
                ) {

                    otherItem.classList.remove(
                        "active"
                    );

                }

            }
        );


        item.classList.toggle(
            "active"
        );

    }



    /* ==========================================
       HEADER SCROLL
    ========================================== */


    window.addEventListener(
        "scroll",
        () => {

            const header =
                document.getElementById(
                    "header"
                );


            if (
                window.scrollY > 80
            ) {

                header.classList.add(
                    "scrolled"
                );

            } else {

                header.classList.remove(
                    "scrolled"
                );

            }

        }
    );



    /* ==========================================
       INITIALIZE
    ========================================== */


    function matchesFilters(product) {
        const brand = document.getElementById('filterBrand').value;
        const size = document.getElementById('filterSize').value;
        const price = document.getElementById('filterPrice').value;
        const condition = document.getElementById('filterCondition').value;
        return (!brand || product.brand === brand) &&
            (!size || (size === 'unknown' ? !product.size : String(product.size) === size)) &&
            (!price || (price === 'over200' ? product.price >= 200 : product.price < Number(price))) &&
            (!condition || product.condition === condition);
    }
    const filterIds = ['filterBrand','filterSize','filterPrice','filterCondition'];
    const sizeSelect = document.getElementById('filterSize');
    [...new Set(products.map(p => p.size).filter(Boolean).map(String))].sort().forEach(size => sizeSelect.add(new Option(size,size)));
    function refreshFilters() {
        renderProducts('newProducts','new');
        renderProducts('usedProducts','preowned');
        renderProducts('clothesProducts','clothes');
        document.getElementById('filterStatus').textContent = products.filter(matchesFilters).length + ' matching items';
        document.querySelectorAll('[data-brand]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.brand === document.getElementById('filterBrand').value)));
    }
    filterIds.forEach(id => document.getElementById(id).addEventListener('change',refreshFilters));
    document.querySelectorAll('[data-brand]').forEach(button => button.addEventListener('click',() => { document.getElementById('filterBrand').value = button.dataset.brand; refreshFilters(); }));
    document.getElementById('resetFilters').addEventListener('click',() => { filterIds.forEach(id => document.getElementById(id).value = ''); refreshFilters(); });
    refreshFilters();
    renderProducts(
        "newProducts",
        "new"
    );


    renderProducts(
        "usedProducts",
        "preowned"
    );


    renderProducts(
        "clothesProducts",
        "clothes"
    );


    updateCart();