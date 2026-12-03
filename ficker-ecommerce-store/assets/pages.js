
"use strict";

const $ = (selector) => document.querySelector(selector);

const get = (id) => {
    return PRODUCTS.find(product => product.id === Number(id));
};

function load(key, fallback) {
    try {
        return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
        return fallback;
    }
}


let bag = load("ficker-bag", {});

let saved = load("ficker-saved", []);

if (
    !bag ||
    Array.isArray(bag) ||
    typeof bag !== "object"
) {
    bag = {};
}


if (!Array.isArray(saved)) {
    saved = [];
}

saved = [...new Set(
    saved.map(Number).filter(id => get(id))
)];

for (const id of Object.keys(bag)) {
    if (
        !get(id) ||
        !Number.isInteger(bag[id]) ||
        bag[id] < 1 ||
        bag[id] > 99
    ) {
        delete bag[id];
    }
}



let timer;

function notify(message) {

    const toast = $("#toast");

    if (!toast) return;

    toast.textContent = message;

    clearTimeout(timer);

    timer = setTimeout(() => {
        toast.textContent = "";
    }, 2500);
}


function persist() {

    try {

        localStorage.setItem(
            "ficker-bag",
            JSON.stringify(bag)
        );

        localStorage.setItem(
            "ficker-saved",
            JSON.stringify(saved)
        );

    } catch (error) {

        console.warn(
            "Local storage is unavailable.",
            error
        );

    }

    const totalQuantity = Object.values(bag).reduce(
        (total, quantity) => total + quantity,
        0
    );

    const counter = $("#count");

    if (counter) {
        counter.textContent = totalQuantity;
    }
}



function card(product) {

    const isSaved = saved.includes(product.id);

    const productNumber = String(product.id)
        .padStart(2, "0");

    const features = product.features
        .map(feature => `<li>${feature}</li>`)
        .join("");

    return `
        <article class="product">

            <img
                src="${product.image}"
                alt="${product.name} concept reference"
                loading="lazy"
            >

            <button
                class="save"
                data-save="${product.id}"
                aria-label="Save ${product.name}"
                aria-pressed="${isSaved}"
            >
                ${isSaved ? "♥" : "♡"}
            </button>

            <div class="product-body">

                <p class="number">
                    ${product.category} / ${productNumber}
                </p>

                <h3>${product.name}</h3>

                <p>${product.type} · Concept</p>

                <ul>
                    ${features}
                </ul>

                <p class="product-price"> 
                ${formatPrice(product.price)}
                </p>

                <div class="product-actions">

                    <button
                        class="button"
                        data-add="${product.id}"
                    >
                        Add to bag +
                    </button>

                    <button
                        class="secondary"
                        data-detail="${product.id}"
                    >
                        Details
                    </button>

                </div>

            </div>

        </article>
    `;
}



function renderFeatured() {

    const featuredContainer = $("#featured");

    if (!featuredContainer) return;

    const featuredProducts = [5, 11, 24];

    featuredContainer.innerHTML = featuredProducts
        .map(id => card(get(id)))
        .join("");
}



function renderCatalog() {

    const catalog = $("#catalog");

    if (!catalog) return;

    const searchQuery = ($("#search")?.value || "")
        .toLowerCase()
        .trim();
    const selectedCategory = catalog.dataset.category || $("#category")?.value || "";

    const sortMethod = $("#sort")?.value || "default";

    const savedOnly = $("#saved")?.checked || false;



    let filteredProducts = PRODUCTS.filter(product => {

        const matchesCategory =
            !selectedCategory ||
            product.category === selectedCategory;

        const matchesWishlist =
            !savedOnly ||
            saved.includes(product.id);

        const searchableText = [
            product.name,
            product.category,
            product.type,
            ...product.features
        ]
            .join(" ")
            .toLowerCase();

        const matchesSearch =
            searchableText.includes(searchQuery);

        return (
            matchesCategory &&
            matchesWishlist &&
            matchesSearch
        );

    });


switch (sortMethod) {

    case "az":

        filteredProducts.sort((a, b) =>
            a.name.localeCompare(b.name)
        );

        break;

    case "za":

        filteredProducts.sort((a, b) =>
            b.name.localeCompare(a.name)
        );

        break;

    case "price-low":

        filteredProducts.sort((a, b) =>
            a.price - b.price
        );

        break;

    case "price-high":

        filteredProducts.sort((a, b) =>
            b.price - a.price
        );

        break;

    default:

        break;

}



    const results = $("#results");

    if (results) {

        results.textContent =
            `${filteredProducts.length} of ${PRODUCTS.filter(p => !catalog.dataset.category || p.category === catalog.dataset.category).length} products`;

    }


    if (filteredProducts.length === 0) {

        catalog.innerHTML = `
            <div class="empty-state">

                <h2>No matching products.</h2>

                <p>
                    Try another search or choose a
                    different collection.
                </p>

            </div>
        `;

        return;
    }

    catalog.innerHTML = filteredProducts
        .map(product => card(product))
        .join("");
}


function renderBag() {

    const bagContainer = $("#bag");

    if (!bagContainer) return;

    const entries = Object.entries(bag);

    const enquireButton = $("#enquire");


    if (entries.length === 0) {

        bagContainer.innerHTML = `
            <div class="empty-state">

                <h2>Your bag is empty.</h2>

                <p>
                    Explore our collections to get started.
                </p>

                <a class="button" href="shop.html">
                    Explore products →
                </a>

            </div>
        `;

        if (enquireButton) {
            enquireButton.hidden = true;
        }

        return;
    }


    if (enquireButton) enquireButton.hidden = false;

    bagContainer.innerHTML = entries.map(([id, quantity]) => {

        const product = get(id);

        return `
            <article class="bag-row">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                >

                <div>

                    <h3>${product.name}</h3>

                    <p>${product.type}</p>

                     <p>
                       Unit price:
                    <strong>
                     ${formatPrice(product.price)}
                     </strong>
                       </p>

<p>
    Subtotal:
    <strong>
        ${formatPrice(product.price * quantity)}
    </strong>
</p>

                </div>

                <div>

                    <label for="qty${id}">
                        Quantity
                    </label>

                    <input
                        id="qty${id}"
                        data-qty="${id}"
                        type="number"
                        min="1"
                        max="99"
                        value="${quantity}"
                    >

                </div>

                <button
                    class="secondary"
                    data-remove="${id}"
                >
                    Remove
                </button>

            </article>
        `;

    }).join("");

    
const totalCents = Object.entries(bag).reduce(

    (total, [id, quantity]) => {

        const product = get(id);

        return total + (

            Math.round(product.price * 100) *
            quantity

        );

    },

    0

);


bagContainer.insertAdjacentHTML(

    "beforeend",

    `
        <div class="bag-total">

            <div>

                <span>Estimated total</span>

                <p class="small" style="color:#aaa">
                    Excludes delivery and any
                    applicable additional charges.
                </p>

            </div>

            <strong>
                ${formatPrice(totalCents / 100)}
            </strong>

        </div>
    `

);

}


function render() {

    renderFeatured();

    renderCatalog();

    renderBag();

}


function addToBag(id) {

    id = Number(id);

    const product = get(id);

    if (!product) return;

    const currentQuantity = bag[id] || 0;

    if (currentQuantity >= 99) {

        notify("Maximum quantity reached.");

        return;
    }

    bag[id] = currentQuantity + 1;

    persist();

    render();

    notify(`${product.name} added to your bag.`);

}


function removeFromBag(id) {

    const product = get(id);

    if (!product) return;

    delete bag[id];

    persist();

    render();

    notify(`${product.name} removed from your bag.`);

}







function updateQuantity(id, quantity) {

    if (!get(id) || !bag[id]) return;

    quantity = Math.floor(Number(quantity) || 1);

    quantity = Math.max(
        1,
        Math.min(99, quantity)
    );

    bag[id] = quantity;

    persist();

    render();

}


function toggleWishlist(id) {

    id = Number(id);

    const product = get(id);

    if (!product) return;

    if (saved.includes(id)) {

        saved = saved.filter(
            savedId => savedId !== id
        );

        notify("Removed from wishlist.");

    } else {

        saved.push(id);

        notify("Saved to wishlist.");

    }

    persist();

    render();

}


function showProductDetails(id) {

    const product = get(id);

    const modal = $("#detail");

    if (!product || !modal) return;

    const features = product.features
        .map(feature => `<li>${feature}</li>`)
        .join("");

    modal.innerHTML = `

        <button
            class="secondary close"
            data-close="1"
            aria-label="Close details"
        >
            ×
        </button>

        <div class="detail-grid">

            <img
                src="${product.image}"
                alt="${product.name}"
            >

            <div>

                <p class="number">
                    ${product.category} / CONCEPT
                </p>

                <h2>${product.name}</h2>

               <p>${product.type}</p>

               <p class="product-price">
                ${formatPrice(product.price)}
                 </p>

                <h3>Product features</h3>

                <ul>
                    ${features}
                </ul>

                <p>
                    Planned specifications. Final compatibility,
                    pricing and availability are to be confirmed.
                    Image is a design reference.
                </p>

                <button
                    class="button"
                    data-add="${product.id}"
                >
                    Add to bag +
                </button>

            </div>

        </div>
    `;

    if (!modal.open) {
        modal.showModal();
    }
}


function closeProductDetails() {

    const modal = $("#detail");

    if (modal && modal.open) {
        modal.close();
    }

}



function initializeFilters() {

    const categorySelect = $("#category");

    if (!categorySelect) return;

    const parameters = new URLSearchParams(
        window.location.search
    );

    const category = parameters.get("category");

    const validCategories = [
        "Möse",
        "Hoden",
        "Zicke"
    ];

    if (!$("#catalog")?.dataset.category && validCategories.includes(category)) {

        categorySelect.value = category;

    }

    const filterSelectors = [
        "#search",
        "#category",
        "#sort",
        "#saved"
    ];

    filterSelectors.forEach(selector => {

        const element = $(selector);

        if (element) {

            element.addEventListener(
                "input",
                renderCatalog
            );

        }

    });

}



document.addEventListener("click", event => {

    const button = event.target.closest("button");

    if (!button) return;

    const data = button.dataset;


    if (data.add) {

        addToBag(data.add);

    }

    if (data.save) {

        toggleWishlist(data.save);

    }


    if (data.remove) {

        removeFromBag(data.remove);

    }


    if (data.detail) {

        showProductDetails(data.detail);

    }

    if (data.close) {

        closeProductDetails();

    }

});


document.addEventListener("change", event => {

    const input = event.target;

    if (input.dataset.qty) {

        updateQuantity(
            input.dataset.qty,
            input.value
        );

    }

});


function initializeContactForm() {

    const form = $("#contact-form");

    if (!form) return;

    const feedback = $("#feedback");

    const preview = $("#preview");

    const previewText = $("#preview-text");

    if (!feedback || !preview || !previewText) {
        return;
    }

    const parameters = new URLSearchParams(
        window.location.search
    );


    if (parameters.has("bag")) {

        const selectedProducts = Object.entries(bag)
            .map(([id, quantity]) => {

                const product = get(id);

                return `${product.name} × ${quantity}`;

            })
            .join("\n");

        form.elements.topic.value = "General question";

        form.elements.message.value =
            "I would like to enquire about:\n\n" +
            selectedProducts;

    }


    form.addEventListener("submit", event => {

        event.preventDefault();

        const name = form.elements.name.value.trim();

        const email = form.elements.email.value.trim();

        const topic = form.elements.topic.value;

        const message = form.elements.message.value.trim();


        if (!name) {

            feedback.textContent =
                "Please enter your full name.";

            preview.hidden = true;

            return;
        }


        if (!email || !form.elements.email.validity.valid) {

            feedback.textContent =
                "Please enter a valid email address.";

            preview.hidden = true;

            return;
        }


        if (!topic) {

            feedback.textContent =
                "Please select an enquiry topic.";

            preview.hidden = true;

            return;
        }


        if (!message) {

            feedback.textContent =
                "Please enter your message.";

            preview.hidden = true;

            return;
        }


        previewText.textContent =

            `FICKER — CUSTOMER ENQUIRY\n` +
            `============================\n\n` +
            `From: ${name}\n` +
            `Email: ${email}\n` +
            `Topic: ${topic}\n\n` +
            `Message:\n${message}\n\n` +
            `============================\n` +
            `Function. Innovation.`;

        preview.hidden = false;

        feedback.textContent =
            "Your enquiry is ready. Nothing has been sent.";

    });


    form.addEventListener("reset", () => {

        preview.hidden = true;

        previewText.textContent = "";

        feedback.textContent = "";

    });


    const downloadButton = document.createElement("button");

    downloadButton.type = "button";

    downloadButton.className = "secondary";

    downloadButton.textContent = "Download enquiry";

    downloadButton.addEventListener("click", () => {

        const message = previewText.textContent;

        if (!message.trim()) return;

        const file = new Blob(
            [message],
            {
                type: "text/plain;charset=utf-8"
            }
        );

        const url = URL.createObjectURL(file);

        const link = document.createElement("a");

        link.href = url;

        link.download = "ficker-enquiry.txt";

        document.body.appendChild(link);

        link.click();

        link.remove();

        setTimeout(() => {
            URL.revokeObjectURL(url);
        }, 1000);

    });

    preview.appendChild(downloadButton);

}



function initializeWebsite() {

    initializeFilters();

    initializeContactForm();

    persist();

    render();

    console.log(
        "Ficker website initialized successfully."
    );

    console.log(
        `Total products loaded: ${PRODUCTS.length}`
    );

}

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeWebsite
    );

} else {

    initializeWebsite();

}


function initializeShowcase() {

    const showcase = document.querySelector(
        "#hero-showcase"
    );

    if (!showcase) return;

    const image = document.querySelector(
        "#showcase-image"
    );

    const info = document.querySelector(
        "#showcase-info"
    );

    const name = document.querySelector(
        "#showcase-name"
    );

    const category = document.querySelector(
        "#showcase-category"
    );

    const type = document.querySelector(
        "#showcase-type"
    );

    const price = document.querySelector(
        "#showcase-price"
    );

    const counter = document.querySelector(
        "#showcase-counter"
    );

    const progress = document.querySelector(
        "#showcase-progress-bar"
    );

    const previousButton = document.querySelector(
        "#showcase-prev"
    );

    const nextButton = document.querySelector(
        "#showcase-next"
    );

    const pauseButton = document.querySelector(
        "#showcase-pause"
    );

    const viewButton = document.querySelector(
        "#showcase-view"
    );


    const SLIDE_DURATION = 4000;

    const featuredIds = [5, 11, 24];

    const showcaseProducts = [

        ...featuredIds
            .map(id => get(id))
            .filter(Boolean),

        ...PRODUCTS.filter(product =>
            !featuredIds.includes(product.id)
        )

    ];

    if (!showcaseProducts.length) return;

    let currentIndex = 0;

    let elapsed = 0;

    let lastTime = null;

    let animationFrame = null;

    let paused = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    let hovering = false;

    let focused = false;

    function renderShowcase() {

        const product = showcaseProducts[currentIndex];

        if (!product) return;

        image.onerror = function() {

            image.onerror = null;

            image.src = product.image;

        };

        image.src =
            product.transparentImage || product.image;

        image.alt = product.name;

        name.textContent = product.name;

        category.textContent =
            product.category + " / " +
            COLLECTION_NAMES[product.category];

        type.textContent = product.type;

        price.textContent = formatPrice(product.price);

        counter.textContent =

            String(currentIndex + 1).padStart(2, "0") +

            " / " +

            String(showcaseProducts.length)
                .padStart(2, "0");

        viewButton.dataset.detail = product.id;


        image.classList.remove(
            "showcase-enter-image"
        );

        info.classList.remove(
            "showcase-enter-text"
        );
        void image.offsetWidth;
        void info.offsetWidth;

        image.classList.add(
            "showcase-enter-image"
        );

        info.classList.add(
            "showcase-enter-text"
        );


        elapsed = 0;

        lastTime = null;

        progress.style.width = "0%";

        const nextIndex =
            (currentIndex + 1) %
            showcaseProducts.length;

        const nextProduct =
            showcaseProducts[nextIndex];

        const preload = new Image();

        preload.src =
            nextProduct.transparentImage ||
            nextProduct.image;

    }


    function moveSlide(direction) {

        currentIndex = (

            currentIndex +
            direction +
            showcaseProducts.length

        ) % showcaseProducts.length;

        renderShowcase();

    }

    function animateProgress(timestamp) {

        if (lastTime === null) {

            lastTime = timestamp;

        }

        const delta = timestamp - lastTime;

        lastTime = timestamp;


        if (
            !paused &&
            !hovering &&
            !focused &&
            !document.hidden
        ) {

            elapsed += delta;

            const percentage = Math.min(

                (elapsed / SLIDE_DURATION) * 100,

                100

            );

            progress.style.width =
                percentage + "%";

            if (elapsed >= SLIDE_DURATION) {

                moveSlide(1);

            }

        }

        animationFrame = requestAnimationFrame(
            animateProgress
        );

    }


    nextButton.addEventListener("click", () => {

        moveSlide(1);

    });

    previousButton.addEventListener("click", () => {

        moveSlide(-1);

    });


    function updatePauseButton() {

        pauseButton.textContent =
            paused ? "▶" : "Ⅱ";

        pauseButton.setAttribute(

            "aria-label",

            paused
                ? "Resume slideshow"
                : "Pause slideshow"

        );

    }

    pauseButton.addEventListener("click", () => {

        paused = !paused;

        updatePauseButton();

    });


    showcase.addEventListener("mouseenter", () => {

        hovering = true;

    });

    showcase.addEventListener("mouseleave", () => {

        hovering = false;

    });

    showcase.addEventListener("focusin", () => {

        focused = true;

    });

    showcase.addEventListener("focusout", event => {

        if (!showcase.contains(event.relatedTarget)) {

            focused = false;

        }

    });

    document.addEventListener(
        "visibilitychange",
        () => {

            lastTime = null;

        }
    );


    showcase.addEventListener("keydown", event => {

        if (event.key === "ArrowRight") {

            event.preventDefault();

            moveSlide(1);

        }

        if (event.key === "ArrowLeft") {

            event.preventDefault();

            moveSlide(-1);

        }

    });

    renderShowcase();

    updatePauseButton();

    animationFrame = requestAnimationFrame(
        animateProgress
    );

    window.addEventListener("pagehide", () => {

        cancelAnimationFrame(animationFrame);

    });

    window.addEventListener("pageshow", event => {

        if (event.persisted) {

            lastTime = null;

            animationFrame = requestAnimationFrame(
                animateProgress
            );

        }

    });

}


if (document.readyState === "loading") {

    document.addEventListener(

        "DOMContentLoaded",

        initializeShowcase

    );

} else {

    initializeShowcase();

}

// Accessible disclosure navigation shared by every page.
const shopToggle = document.querySelector('.shop-toggle');
const shopMenu = document.querySelector('.shop-menu');
if (shopToggle && shopMenu) {
  function closeShop() { shopToggle.setAttribute('aria-expanded', 'false'); shopMenu.hidden = true; }
  shopToggle.addEventListener('click', () => {
    const open = shopToggle.getAttribute('aria-expanded') !== 'true';
    shopToggle.setAttribute('aria-expanded', String(open)); shopMenu.hidden = !open;
  });
  document.addEventListener('click', event => { if (!event.target.closest('.shop-nav')) closeShop(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && !shopMenu.hidden) { closeShop(); shopToggle.focus(); } });
  document.querySelector('.shop-nav').addEventListener('focusout', event => { if (!event.currentTarget.contains(event.relatedTarget)) closeShop(); });
}
