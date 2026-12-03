const PRODUCTS = [

    {
        id: 1,
        name: "Möse Maus",
        category: "Möse",
        type: "Computer Mouse",
        features: [
            "Silent click",
            "Wireless",
            "Compact"
        ],
        image: "assets/images/01.jpg"
    },

    {
        id: 2,
        name: "Möse Ubermaus",
        category: "Möse",
        type: "Ergonomic Mouse",
        features: [
            "Silent click",
            "Wireless",
            "Ergonomic form"
        ],
        image: "assets/images/02.jpg"
    },

    {
        id: 3,
        name: "Möse Augen",
        category: "Möse",
        type: "Computer Monitor",
        features: [
            "20–30 inches",
            "Blue light filter",
            "Multi-compatible"
        ],
        image: "assets/images/03.jpg"
    },

    {
        id: 4,
        name: "Möse Augen Kurve",
        category: "Möse",
        type: "Curved Monitor",
        features: [
            "Ergonomically curved",
            "Anti-glare",
            "Blue light filter"
        ],
        image: "assets/images/04.jpg"
    },

    {
        id: 5,
        name: "Möse Tastatur",
        category: "Möse",
        type: "Basic Keyboard",
        features: [
            "Tactile switches",
            "75% size",
            "Multiple connection options"
        ],
        image: "assets/images/05.jpg"
    },

    {
        id: 6,
        name: "Möse Tastatur Dünn",
        category: "Möse",
        type: "Slim Keyboard",
        features: [
            "Silent scissor switches",
            "Compact",
            "Wireless"
        ],
        image: "assets/images/06.jpg"
    },

    {
        id: 7,
        name: "Möse Hören",
        category: "Möse",
        type: "Desk Speakers",
        features: [
            "Stereo",
            "High-fidelity",
            "Wireless"
        ],
        image: "assets/images/07.jpg"
    },

    {
        id: 8,
        name: "Möse Berühren",
        category: "Möse",
        type: "Trackpad",
        features: [
            "Haptic touch",
            "Cross-compatibility",
            "Wireless"
        ],
        image: "assets/images/08.jpg"
    },

    {
        id: 9,
        name: "Möse Gliedmaß",
        category: "Möse",
        type: "Monitor Mount",
        features: [
            "1–3 arms",
            "Variable positioning",
            "Cable organizers"
        ],
        image: "assets/images/09.jpg"
    },

    {
        id: 10,
        name: "Möse Sprechen",
        category: "Möse",
        type: "Microphone",
        features: [
            "Noise filtering",
            "Wireless",
            "High-fidelity recording"
        ],
        image: "assets/images/10.jpg"
    },


    {
        id: 11,
        name: "Hoden Eins",
        category: "Hoden",
        type: "Laptop Sleeve",
        features: [
            "Zippered closure",
            "Microfiber lining",
            "Water resistant material"
        ],
        image: "assets/images/11.jpg"
    },

    {
        id: 12,
        name: "Hoden Zwei",
        category: "Hoden",
        type: "Dual Sleeve",
        features: [
            "Dual microfiber lined sleeves",
            "Inner and outer pockets",
            "Padded corners"
        ],
        image: "assets/images/12.jpg"
    },

    {
        id: 13,
        name: "Hoden Groß",
        category: "Hoden",
        type: "Laptop Bag",
        features: [
            "Multiple compartments",
            "Thick shoulder strap",
            "Drop resistant"
        ],
        image: "assets/images/13.jpg"
    },

    {
        id: 14,
        name: "Hoden Dünn",
        category: "Hoden",
        type: "Tablet Sleeve",
        features: [
            "Microfiber lining",
            "Padded sides",
            "Accessory compartments"
        ],
        image: "assets/images/14.jpg"
    },

    {
        id: 15,
        name: "Hoden Klein",
        category: "Hoden",
        type: "Phone Bag",
        features: [
            "Compact",
            "Adjustable strap",
            "Quick access"
        ],
        image: "assets/images/15.jpg"
    },

    {
        id: 16,
        name: "Hoden Riese",
        category: "Hoden",
        type: "Backpack",
        features: [
            "Thick padding",
            "Battery pack",
            "Secure zippers"
        ],
        image: "assets/images/16.jpg"
    },

    {
        id: 17,
        name: "Hoden Leder",
        category: "Hoden",
        type: "Leather Sleeve",
        features: [
            "Vegan leather",
            "Water resistant",
            "Sleek and formal"
        ],
        image: "assets/images/17.jpg"
    },

    {
        id: 18,
        name: "Hoden Beutel",
        category: "Hoden",
        type: "Pouch",
        features: [
            "Different sizes",
            "Multi-use",
            "Multiple compartments"
        ],
        image: "assets/images/18.jpg"
    },

    {
        id: 19,
        name: "Hoden Reisen",
        category: "Hoden",
        type: "Travel Laptop Bag",
        features: [
            "Zipper lock",
            "Slash resistant",
            "Lightweight"
        ],
        image: "assets/images/19.jpg"
    },

    {
        id: 20,
        name: "Hoden Kabel",
        category: "Hoden",
        type: "Cable Pouch",
        features: [
            "Organized interior",
            "Round shape",
            "Compact"
        ],
        image: "assets/images/20.jpg"
    },


    {
        id: 21,
        name: "Zicke Fall",
        category: "Zicke",
        type: "Phone Case",
        features: [
            "Corner and edge protection",
            "Camera shield",
            "Mount compatible"
        ],
        image: "assets/images/21.jpg"
    },

    {
        id: 22,
        name: "Zicke Blitz",
        category: "Zicke",
        type: "Charging Cable",
        features: [
            "Fast charging",
            "Data transfer",
            "Thunderbolt 5"
        ],
        image: "assets/images/22.jpg"
    },

    {
        id: 23,
        name: "Zicke Halt",
        category: "Zicke",
        type: "Phone Holder",
        features: [
            "Magnetic",
            "Comfortable grip",
            "Strong connection"
        ],
        image: "assets/images/23.jpg"
    },

    {
        id: 24,
        name: "Zicke Batterie",
        category: "Zicke",
        type: "Powerbank",
        features: [
            "Multi-device charging",
            "Wireless compatibility",
            "Compact"
        ],
        image: "assets/images/24.jpg"
    },

    {
        id: 25,
        name: "Zicke Ruhe",
        category: "Zicke",
        type: "Wireless Charger",
        features: [
            "Magnetic",
            "Qi and MagSafe compatible",
            "Fast charging"
        ],
        image: "assets/images/25.jpg"
    },

    {
        id: 26,
        name: "Zicke Stecker",
        category: "Zicke",
        type: "Charging Block",
        features: [
            "20W–45W",
            "Fast charging",
            "Type C"
        ],
        image: "assets/images/26.jpg"
    },

    {
        id: 27,
        name: "Zicke Stopp",
        category: "Zicke",
        type: "Phone Stand",
        features: [
            "Magnetic",
            "Repositionable",
            "Small desk area"
        ],
        image: "assets/images/27.jpg"
    },

    {
        id: 28,
        name: "Zicke Auto",
        category: "Zicke",
        type: "Car Mount",
        features: [
            "Magnetic",
            "Strong connection",
            "Multiple angles"
        ],
        image: "assets/images/28.jpg"
    },

    {
        id: 29,
        name: "Zicke Linse",
        category: "Zicke",
        type: "Lens Attachment",
        features: [
            "Enhanced images",
            "Zoom or wide lenses",
            "Clip-on"
        ],
        image: "assets/images/29.jpg"
    },

    {
        id: 30,
        name: "Zicke Ohren",
        category: "Zicke",
        type: "Wired Earphones",
        features: [
            "High-fidelity",
            "Braided cable",
            "Noise-cancelling"
        ],
        image: "assets/images/30.jpg"
    }

];

const PRODUCT_PRICES = {


    1: 24.99,     // Möse Maus
    2: 49.99,     // Möse Ubermaus
    3: 149.99,    // Möse Augen
    4: 249.99,    // Möse Augen Kurve
    5: 89.99,     // Möse Tastatur
    6: 49.99,     // Möse Tastatur Dünn
    7: 69.99,     // Möse Hören
    8: 79.99,     // Möse Berühren
    9: 59.99,     // Möse Gliedmaß
    10: 79.99,    // Möse Sprechen


    11: 24.99,    // Hoden Eins
    12: 34.99,    // Hoden Zwei
    13: 49.99,    // Hoden Groß
    14: 19.99,    // Hoden Dünn
    15: 19.99,    // Hoden Klein
    16: 79.99,    // Hoden Riese
    17: 39.99,    // Hoden Leder
    18: 24.99,    // Hoden Beutel
    19: 89.99,    // Hoden Reisen
    20: 12.99,    // Hoden Kabel


    21: 24.99,    // Zicke Fall
    22: 29.99,    // Zicke Blitz
    23: 14.99,    // Zicke Halt
    24: 39.99,    // Zicke Batterie
    25: 29.99,    // Zicke Ruhe
    26: 24.99,    // Zicke Stecker
    27: 19.99,    // Zicke Stopp
    28: 29.99,    // Zicke Auto
    29: 24.99,    // Zicke Linse
    30: 29.99     // Zicke Ohren

};


PRODUCTS.forEach(product => {

    product.price = PRODUCT_PRICES[product.id];

});


const COLLECTION_NAMES = {

    "Möse": "Computer Peripherals",
    "Hoden": "Bags & Sleeves",
    "Zicke": "Phone Accessories"

};


function formatPrice(price) {

    return new Intl.NumberFormat("en-IE", {

        style: "currency",
        currency: "EUR",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2

    }).format(price);

}


PRODUCTS.forEach(product => {

    const imageNumber = String(product.id)
        .padStart(2, "0");

    product.transparentImage =
        `assets/images/transparent/${imageNumber}.png`;

});