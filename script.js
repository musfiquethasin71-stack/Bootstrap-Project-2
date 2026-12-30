// One catalog keeps product words, prices, and specs consistent across pages.
const PRODUCTS = [
    {
        id: "lookout-tent",
        name: "Lookout 2-Person Tent",
        category: "Tents",
        price: 149,
        oldPrice: 189,
        rating: 4.8,
        reviews: 214,
        badges: ["Beginner Pick", "Sale"],
        specs: [
            "Sleeps 2",
            "5.2 lbs",
            "3-season",
            "Packs to 18 in",
            "Sets up in 5 min"
        ],
        chips: ["5.2 lbs", "Sleeps 2", "Sets up in 5 min"],
        benefit: "A simple shelter to anchor a first-trip gear list.",
        image: "https://images.unsplash.com/photo-1710943010091-e0713435e8ed?q=80&w=1600&auto=format&fit=crop",
        alt: "A camping chair sits beside a pitched tent."
    },
    {
        id: "skyline-tent",
        name: "Skyline 4-Person Tent",
        category: "Tents",
        price: 229,
        oldPrice: null,
        rating: 4.7,
        reviews: 156,
        badges: ["Best Seller"],
        specs: [
            "Sleeps 4",
            "8.1 lbs",
            "3-season",
            "Packs to 22 in",
            "Sets up in 8 min"
        ],
        chips: ["8.1 lbs", "Sleeps 4", "Packs to 22 in"],
        benefit: "Room for a group, with an easy setup and a dry place to rest.",
        image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=1600&auto=format&fit=crop",
        alt: "A view from inside a tent looking out toward trees."
    },
    {
        id: "cloudrest-bag",
        name: "Cloudrest 30F Sleeping Bag",
        category: "Sleeping Bags",
        price: 89,
        oldPrice: null,
        rating: 4.9,
        reviews: 301,
        badges: ["Beginner Pick"],
        specs: [
            "Rated to 30F",
            "2.4 lbs",
            "Packs to 12 in",
            "Fits up to 6 ft 2 in"
        ],
        chips: ["2.4 lbs", "Fits 6 ft 2 in", "Rated to 30F"],
        benefit: "A warm, simple bag for spring, summer, and fall nights.",
        image: "https://images.unsplash.com/photo-1698731048404-1c12d7189e48?q=80&w=1600&auto=format&fit=crop",
        alt: "A camper packs gear beside a yellow tent."
    },
    {
        id: "nightowl-bag",
        name: "Nightowl 15F Sleeping Bag",
        category: "Sleeping Bags",
        price: 129,
        oldPrice: 149,
        rating: 4.8,
        reviews: 178,
        badges: ["Sale"],
        specs: [
            "Rated to 15F",
            "3.1 lbs",
            "Packs to 14 in",
            "Fits up to 6 ft 4 in"
        ],
        chips: ["3.1 lbs", "Fits 6 ft 4 in", "Rated to 15F"],
        benefit: "A warmer bag for chilly nights outdoors.",
        image: "https://images.unsplash.com/photo-1784813489465-beffe178dbe0?q=80&w=1600&auto=format&fit=crop",
        alt: "A sleeping bag inside a tent with a mountain view."
    },
    {
        id: "trailseat-chair",
        name: "Trailseat Folding Chair",
        category: "Camp Chairs",
        price: 49,
        oldPrice: null,
        rating: 4.7,
        reviews: 189,
        badges: ["Beginner Pick"],
        specs: [
            "Holds 250 lbs",
            "3.9 lbs",
            "Folds to 20 in",
            "Cup holder"
        ],
        chips: ["3.9 lbs", "Holds 250 lbs", "Cup holder"],
        benefit: "A steady seat with a cup holder for slow camp mornings.",
        image: "https://images.unsplash.com/photo-1710943010091-e0713435e8ed?q=80&w=1600&auto=format&fit=crop",
        alt: "A camp chair stands on grass beside a tent."
    },
    {
        id: "campfire-duo-chair",
        name: "Campfire Duo Chair",
        category: "Camp Chairs",
        price: 79,
        oldPrice: null,
        rating: 4.6,
        reviews: 92,
        badges: [],
        specs: [
            "Holds 2 people",
            "9.8 lbs",
            "Folds to 24 in",
            "Side pockets"
        ],
        chips: ["9.8 lbs", "Holds 2 people", "Side pockets"],
        benefit: "Share one comfortable seat and keep small things close.",
        image: "https://images.unsplash.com/photo-1793843384001-4b3c2da9f533?q=80&w=1600&auto=format&fit=crop",
        alt: "Two folding camping chairs sit beside a lake."
    },
    {
        id: "ridgeway-backpack",
        name: "Ridgeway 45L Backpack",
        category: "Backpacks",
        price: 119,
        oldPrice: null,
        rating: 4.8,
        reviews: 243,
        badges: ["Best Seller"],
        specs: [
            "45L",
            "3.2 lbs",
            "Fits 2 to 3 nights",
            "Rain cover included"
        ],
        chips: ["3.2 lbs", "45L", "Rain cover included"],
        benefit: "Carry what you need for a weekend, with a rain cover ready.",
        image: "https://images.unsplash.com/photo-1624128930377-9a8b9927d76d?q=80&w=1600&auto=format&fit=crop",
        alt: "A hiking backpack resting on a forest trail."
    },
    {
        id: "daybreak-daypack",
        name: "Daybreak 25L Daypack",
        category: "Backpacks",
        price: 69,
        oldPrice: null,
        rating: 4.7,
        reviews: 167,
        badges: ["Beginner Pick"],
        specs: [
            "25L",
            "1.8 lbs",
            "Fits 1 day",
            "Water bottle pockets"
        ],
        chips: ["1.8 lbs", "25L", "Bottle pockets"],
        benefit: "A light pack for an easy day walk from camp.",
        image: "https://images.unsplash.com/photo-1680528812422-b3d813313956?q=80&w=1600&auto=format&fit=crop",
        alt: "A day hiker carrying a pack along a shaded trail."
    },
    {
        id: "camp-kitchen-set",
        name: "Camp Kitchen Set, 5 piece",
        category: "Cookware",
        price: 59,
        oldPrice: null,
        rating: 4.8,
        reviews: 134,
        badges: ["Beginner Pick"],
        specs: [
            "Pot, pan, 2 plates, 2 mugs",
            "2.6 lbs",
            "Nests together"
        ],
        chips: ["2.6 lbs", "5 pieces", "Nests together"],
        benefit: "The basics for two, packed together to save space.",
        image: "https://images.unsplash.com/photo-1773762159604-0ec52bcdf918?q=80&w=1600&auto=format&fit=crop",
        alt: "A portable camp stove with a pot and ingredients outdoors."
    },
    {
        id: "trail-kettle-set",
        name: "Trail Kettle and Mug Set",
        category: "Cookware",
        price: 39,
        oldPrice: null,
        rating: 4.6,
        reviews: 88,
        badges: [],
        specs: [
            "1.2L kettle",
            "2 mugs",
            "1.4 lbs",
            "Pours without spills"
        ],
        chips: ["1.4 lbs", "1.2L kettle", "2 mugs"],
        benefit: "Pour a warm drink at camp without bringing kitchen gear.",
        image: "https://images.unsplash.com/photo-1770433942218-1f177e12ce81?q=80&w=1600&auto=format&fit=crop",
        alt: "A metal camping kettle heats over a campfire."
    },
    {
        id: "firefly-lantern",
        name: "Firefly Lantern",
        category: "Lanterns",
        price: 29,
        oldPrice: null,
        rating: 4.9,
        reviews: 322,
        badges: ["Best Seller"],
        specs: [
            "200 lumens",
            "40 hours",
            "0.8 lbs",
            "Warm light",
            "USB rechargeable"
        ],
        chips: ["0.8 lbs", "40 hours", "Warm light"],
        benefit: "Soft light for camp, with power that lasts through the weekend.",
        image: "https://images.unsplash.com/photo-1774886302070-0553eb9b4215?q=80&w=1600&auto=format&fit=crop",
        alt: "A lantern hangs inside a tent and glows at night."
    },
    {
        id: "starlight-pro",
        name: "Starlight Lantern Pro",
        category: "Lanterns",
        price: 39,
        oldPrice: 49,
        rating: 4.7,
        reviews: 101,
        badges: ["Sale"],
        specs: [
            "350 lumens",
            "60 hours",
            "1.1 lbs",
            "Dimmer",
            "Hangs from tent"
        ],
        chips: ["1.1 lbs", "60 hours", "Hangs from tent"],
        benefit: "Choose a soft or bright glow and hang it overhead.",
        image: "https://images.unsplash.com/photo-1749008078593-418ca225b82b?q=80&w=1600&auto=format&fit=crop",
        alt: "Lanterns glow at a campsite at dusk."
    },
    {
        id: "trailview-camera",
        name: "Trailview Digital Camera",
        category: "Accessories",
        price: 179,
        oldPrice: null,
        badges: ["New"],
        specs: [
            "4K video",
            "20 MP photos",
            "USB-C charging",
            "Compact body"
        ],
        chips: ["4K video", "20 MP", "USB-C"],
        benefit: "Save clear campsite and trail photos with a camera made for travel.",
        image: "https://images.unsplash.com/photo-1719937206098-236a481a2b6d?q=80&w=1600&auto=format&fit=crop",
        alt: "A person holding a digital camera and memory card."
    },
    {
        id: "suntrail-solar-power-bank",
        name: "Suntrail Solar Rechargeable Power Bank",
        category: "Accessories",
        price: 59,
        oldPrice: null,
        badges: ["New"],
        specs: [
            "Solar backup charging",
            "USB-C input",
            "Dual USB output",
            "LED charge display"
        ],
        chips: ["Solar charging", "USB-C", "Off-grid power"],
        benefit: "Keep small devices charged away from an outlet with solar backup power.",
        image: "https://images.unsplash.com/photo-1681263576084-e054b2d89903?q=80&w=1600&auto=format&fit=crop",
        alt: "A portable solar panel and charger set on grass."
    },
    {
        id: "trail-creator-tripod",
        name: "Trail Creator Phone Tripod",
        category: "Accessories",
        price: 29,
        oldPrice: null,
        badges: ["New"],
        specs: [
            "Adjustable phone mount",
            "Bluetooth shutter",
            "Folding legs",
            "Hands-free recording"
        ],
        chips: ["Phone mount", "Bluetooth remote", "Folds small"],
        benefit: "Capture group photos and trail clips without asking someone to hold your phone.",
        image: "https://images.unsplash.com/photo-1729074044023-bc08b8a9028c?q=80&w=1600&auto=format&fit=crop",
        alt: "A smartphone on a small tripod recording a mountain landscape."
    },
    {
        id: "reroute-book",
        name: "Reroute: Post Grad Guide to Success — Physically, Mentally and Financially",
        category: "Books",
        author: "Geraldin Noemis Diaz",
        externalUrl: "https://a.co/d/00k8V6B6",
        price: null,
        oldPrice: null,
        badges: ["Book"],
        specs: [
            "Personal growth",
            "Post-graduate life",
            "Health, mindset, and finances"
        ],
        chips: ["Personal growth", "Post-grad"],
        benefit: "A practical guide to building a balanced life after graduation.",
        image: "book-reroute.jpg",
        alt: "Cover of Reroute: Post Grad Guide to Success by Geraldin Noemis Diaz."
    },
    {
        id: "dreams-dont-cost-book",
        name: "Dreams Don't Cost A Thing",
        category: "Books",
        author: "Geraldin Noemis Diaz",
        externalUrl: "https://a.co/d/0d27sRC7",
        price: null,
        oldPrice: null,
        badges: ["Book"],
        specs: [
            "Personal growth",
            "Motivation",
            "Setting goals"
        ],
        chips: ["Mindset", "Motivation"],
        benefit: "An encouraging read about turning ambitious ideas into meaningful steps.",
        image: "book-dream.jpg",
        alt: "Cover of Dreams Don't Cost A Thing by Geraldin Noemis Diaz."
    }
];

// Kits refer to catalog ids so their totals use the product prices above.
const KITS = [
    {
        id: "first-night",
        name: "First Night Kit",
        label: "For 1 night, 2 people.",
        saving: 0,
        products: [
            { id: "lookout-tent", quantity: 1 },
            { id: "cloudrest-bag", quantity: 2 },
            { id: "firefly-lantern", quantity: 1 }
        ],
        why: "A simple first kit for two people: one tent, two bags, and one lantern."
    },
    {
        id: "weekend",
        name: "Weekend Kit",
        label: "For 2 to 3 nights, 2 people.",
        saving: 17,
        products: [
            { id: "lookout-tent", quantity: 1 },
            { id: "cloudrest-bag", quantity: 2 },
            { id: "trailseat-chair", quantity: 1 },
            { id: "ridgeway-backpack", quantity: 1 }
        ],
        why: "For two people and more nights: two bags, a backpack, and a chair."
    },
    {
        id: "family",
        name: "Family Kit",
        label: "For 3 to 4 people.",
        saving: 0,
        products: [
            { id: "skyline-tent", quantity: 1 },
            { id: "cloudrest-bag", quantity: 4 },
            { id: "camp-kitchen-set", quantity: 2 },
            { id: "firefly-lantern", quantity: 2 },
            { id: "trailseat-chair", quantity: 2 }
        ],
        why: "A larger tent and one sleeping bag per camper, with shared cooking and seating gear."
    }
];

// These three cards introduce the basic steps of a first trip.
const TRIP_STEPS = [
    {
        title: "Pick your trip",
        description: "Choose one night close to home. You do not need a big plan to begin.",
        image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=1600&auto=format&fit=crop",
        alt: "A quiet trail winding into green mountains."
    },
    {
        title: "Pack your kit",
        description: "Start with a tent, a warm bag, and a light. Add only what your trip needs.",
        image: "https://images.unsplash.com/photo-1624128930377-9a8b9927d76d?q=80&w=1600&auto=format&fit=crop",
        alt: "A backpack ready for a short forest walk."
    },
    {
        title: "Sleep under the stars",
        description: "Let the fresh air and a slower pace do the rest.",
        image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1600&auto=format&fit=crop",
        alt: "Stars appearing above a mountain campsite."
    }
];

// The same category names appear in the Shop filters.
const CATEGORIES = [
    "All",
    "Tents",
    "Sleeping Bags",
    "Camp Chairs",
    "Backpacks",
    "Cookware",
    "Lanterns",
    "Accessories",
    "Books"
];

// The Builder asks these questions in this order.
const BUILDER_QUESTIONS = [
    {
        text: "How much camping have you done?",
        options: ["Never", "Once or twice", "A few times"]
    },
    {
        text: "How many nights?",
        options: ["1 night", "2 to 3 nights", "4 plus nights"]
    },
    {
        text: "How many people?",
        options: ["Just me", "2 people", "3 to 4 people"]
    },
    {
        text: "What season?",
        options: ["Warm", "Cool", "Cold"]
    }
];

// The welcome overlay stays for five seconds unless clicked first.
const SPLASH_DURATION_MS = 5000;

// Shared facts keep sample store values and page counts in one place.
const STORE_FACTS = {
    freeShipping: 75,
    freeReturnDays: 30,
    demoShipping: 0,
    teamNumber: 3,
    schoolTerm: "Fall 2026"
};
let cartState = {
    items: [],
    weekendKitCount: 0
};

let shopState = {
    category: "All",
    beginnerOnly: false,
    search: "",
    sort: "default"
};

let builderState = {
    question: 0,
    answers: []
};

let lastCartTrigger = null;
let toastTimer = null;
let splashTimer = null;
let splashExitTimer = null;
let splashButton = null;

// Finds one catalog product by its id.
function getProduct(productId) {
    for (const product of PRODUCTS) {
        if (product.id === productId) return product;
    }
    return null;
}

// Reads one product specification by its position.
function getSpec(productId, specIndex) {
    const product = getProduct(productId);
    if (!product) return "";
    return product.specs[specIndex] || "";
}

// Removes a label such as “Rated to” from a specification.
function getSpecValue(productId, specIndex, prefix) {
    return getSpec(productId, specIndex).replace(prefix, "");
}

// Formats a number as dollars without unnecessary cents.
function formatMoney(amount) {
    return "$" + Number(amount).toFixed(2).replace(/\.00$/, "");
}

// Adds a kit's product prices and subtracts its saving.
function getKitSummary(kit) {
    let value = 0;
    for (const kitLine of kit.products) {
        const product = getProduct(kitLine.id);
        if (product) value += product.price * kitLine.quantity;
    }
    return {
        value: value,
        saving: kit.saving,
        total: value - kit.saving
    };
}

// Counts complete Weekend Kits in the cart.
function getWeekendDiscountCount() {
    let weekendKit = null;
    for (const kit of KITS) {
        if (kit.id === "weekend") weekendKit = kit;
    }
    if (!weekendKit || cartState.weekendKitCount < 1) return 0;

    let possibleKits = cartState.weekendKitCount;
    for (const kitProduct of weekendKit.products) {
        let cartLine = null;
        for (const line of cartState.items) {
            if (line.id === kitProduct.id) cartLine = line;
        }
        const quantity = cartLine ? cartLine.quantity : 0;
        possibleKits = Math.min(
            possibleKits,
            Math.floor(quantity / kitProduct.quantity)
        );
    }
    return Math.max(0, possibleKits);
}

// Adds cart prices and subtracts valid Weekend Kit savings.
function getCartSummary() {
    let value = 0;
    for (const cartLine of cartState.items) {
        const product = getProduct(cartLine.id);
        if (product) value += product.price * cartLine.quantity;
    }
    let weekendKit = null;
    for (const kit of KITS) {
        if (kit.id === "weekend") weekendKit = kit;
    }
    const saving = weekendKit
        ? getWeekendDiscountCount() * weekendKit.saving
        : 0;
    return {
        value: value,
        saving: saving,
        total: value - saving
    };
}

// Restores known product ids and quantities from localStorage.
function loadCart() {
    try {
        const savedCart = JSON.parse(localStorage.getItem("openairCart") || "null");
        if (!savedCart || !Array.isArray(savedCart.items)) return;

        cartState.items = [];
        for (const savedLine of savedCart.items) {
            if (!savedLine || !getProduct(savedLine.id)) continue;
            if (!Number.isInteger(savedLine.quantity) || savedLine.quantity < 1) continue;

            let cartLine = null;
            for (const line of cartState.items) {
                if (line.id === savedLine.id) cartLine = line;
            }
            if (cartLine) cartLine.quantity += savedLine.quantity;
            else {
                cartState.items.push({
                    id: savedLine.id,
                    quantity: savedLine.quantity
                });
            }
        }

        if (
            Number.isInteger(savedCart.weekendKitCount) &&
            savedCart.weekendKitCount > 0
        ) {
            cartState.weekendKitCount = savedCart.weekendKitCount;
        }
    } catch (error) {
        cartState = {
            items: [],
            weekendKitCount: 0
        };
        console.warn(
            "Saved cart data could not be loaded; starting with an empty cart.",
            error
        );
    }
}

// Stores cart ids, quantities, and the Weekend Kit count.
function saveCart() {
    try {
        const savedLines = [];
        for (const cartLine of cartState.items) {
            savedLines.push({
                id: cartLine.id,
                quantity: cartLine.quantity
            });
        }
        localStorage.setItem("openairCart", JSON.stringify({
            items: savedLines,
            weekendKitCount: cartState.weekendKitCount
        }));
    } catch (error) {
        console.warn(
            "Cart changes could not be saved; they will last for this page only.",
            error
        );
    }
}

// Adds product lines or increases their current quantities.
function addCartLines(products) {
    for (const productLine of products) {
        const product = getProduct(productLine.id);
        if (!product) continue;

        let cartLine = null;
        for (const line of cartState.items) {
            if (line.id === productLine.id) cartLine = line;
        }
        if (cartLine) cartLine.quantity += productLine.quantity;
        else {
            cartState.items.push({
                id: productLine.id,
                quantity: productLine.quantity
            });
        }
    }
}
// Adds one product and shows a confirmation.
function addToCart(productId) {
    const product = getProduct(productId);
    if (!product) return;
    addCartLines([{ id: productId, quantity: 1 }]);
    updateCart();
    showToast("Added to cart: " + product.name);
}
// Adds every product in a kit and records a kit saving.
function addKitToCart(kitId) {
    let kit = null;
    for (const savedKit of KITS) {
        if (savedKit.id === kitId) kit = savedKit;
    }
    if (!kit) return;

    addCartLines(kit.products);
    if (kit.saving > 0) cartState.weekendKitCount += 1;
    updateCart();
    showToast("Added to cart: " + kit.name);
}

// Adds the Builder's custom cold weather bundle.
function addBundleToCart(bundle) {
    if (!bundle) return;
    addCartLines(bundle.products);
    updateCart();
    showToast("Added to cart: " + bundle.name);
}
// Removes one product row.
function removeFromCart(productId) {
    const remainingLines = [];
    for (const cartLine of cartState.items) {
        if (cartLine.id !== productId) remainingLines.push(cartLine);
    }
    cartState.items = remainingLines;
    updateCart();
}

// Changes a row quantity or removes the row when it reaches zero.
function changeQuantity(productId, changeBy) {
    let cartLine = null;
    for (const line of cartState.items) {
        if (line.id === productId) cartLine = line;
    }
    if (!cartLine) return;

    cartLine.quantity += changeBy;
    if (cartLine.quantity < 1) removeFromCart(productId);
    else updateCart();
}

// Saves the cart and refreshes its count, total, shipping note, and rows.
function updateCart() {
    saveCart();

    let count = 0;
    for (const cartLine of cartState.items) count += cartLine.quantity;
    const visibleCount = count > 99 ? "99+" : String(count);
    for (const badge of document.querySelectorAll("[data-cart-count]")) {
        badge.textContent = visibleCount;
        badge.hidden = count === 0;
        badge.classList.toggle("is-compact", count > 99);
    }
    for (const button of document.querySelectorAll("[data-cart-open]")) {
        const itemWord = count === 1 ? " item" : " items";
        button.setAttribute("aria-label", "Open cart with " + count + itemWord);
    }
    renderCart();
}

// Draws the cart rows and current prices.
function renderCart() {
    const list = document.getElementById("cart-items");
    if (!list) return;

    if (cartState.items.length === 0) {
        list.innerHTML =
            '<div class="cart-empty">' +
            '<p>Your cart is empty. Start with a Beginner Pick.</p>' +
            '<a class="btn btn-forest" href="shop.html">Shop beginner gear</a>' +
            '</div>';
    } else {
        let rows = "";
        for (const cartLine of cartState.items) {
            const product = getProduct(cartLine.id);
            if (!product) continue;
            rows += `<article class="cart-line">
        <img src="${product.image}" alt="${product.alt}" loading="lazy">
        <div>
          <h3>${product.name}</h3>
          <div class="cart-line-price">${formatMoney(product.price)} each</div>
          <div class="quantity-control" aria-label="Quantity for ${product.name}">
            <button
              type="button"
              data-action="quantity"
              data-id="${product.id}"
              data-change="-1"
              aria-label="Decrease ${product.name} quantity"
            >−</button>
            <span>${cartLine.quantity > 999 ? "999+" : cartLine.quantity}</span>
            <button
              type="button"
              data-action="quantity"
              data-id="${product.id}"
              data-change="1"
              aria-label="Increase ${product.name} quantity"
            >+</button>
          </div>
          <button
            type="button"
            class="remove-button"
            data-action="remove"
            data-id="${product.id}"
          >Remove</button>
        </div>
        <div class="cart-line-total">${formatMoney(product.price * cartLine.quantity)}</div>
      </article>`;
        }
        list.innerHTML = rows;
    }

    const summary = getCartSummary();
    const total = document.getElementById("cart-subtotal");
    const discount = document.getElementById("cart-discount");
    const message = document.getElementById("shipping-message");
    const progress = document.getElementById("shipping-fill");
    const checkout = document.getElementById("checkout-button");

    if (total) total.textContent = formatMoney(summary.total);
    if (discount) {
        discount.textContent = summary.saving
            ? "Weekend Kit saving: −" + formatMoney(summary.saving)
            : "";
        discount.hidden = summary.saving === 0;
    }
    if (message && progress) {
        progress.max = STORE_FACTS.freeShipping;
        progress.value = Math.min(STORE_FACTS.freeShipping, summary.total);
        if (summary.total >= STORE_FACTS.freeShipping) {
            message.textContent = "Free shipping unlocked.";
        } else {
            const remaining = STORE_FACTS.freeShipping - summary.total;
            message.textContent = "Add " + formatMoney(remaining) + " more for free shipping.";
        }
    }
    if (checkout) checkout.disabled = cartState.items.length === 0;
}

// Opens the drawer and moves keyboard focus to its close button.
function openCart() {
    const drawer = document.getElementById("cart-drawer");
    if (!drawer) return;

    lastCartTrigger = document.activeElement;
    drawer.inert = false;
    drawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("cart-open");
    document.getElementById("cart-close").focus();
}

// Closes the drawer and returns focus to the button that opened it.
function closeCart(returnFocus) {
    const drawer = document.getElementById("cart-drawer");
    if (!drawer) return;

    document.body.classList.remove("cart-open");
    drawer.inert = true;
    drawer.setAttribute("aria-hidden", "true");
    if (returnFocus !== false && lastCartTrigger) lastCartTrigger.focus();
}

// Displays a short confirmation message.
function showToast(message) {
    const toast = document.getElementById("cart-toast");
    const label = document.getElementById("toast-message");
    if (!toast || !label) return;

    label.textContent = message;
    toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(hideToast, 5000);
}

// Hides the confirmation message.
function hideToast() {
    const toast = document.getElementById("cart-toast");
    if (toast) toast.hidden = true;
}

// Opens the demo checkout when the cart has products.
function openCheckout() {
    const modal = document.getElementById("checkout-modal");
    if (!modal || cartState.items.length === 0) return;

    const status = document.getElementById("checkout-confirmation");
    if (status) status.textContent = "";
    bootstrap.Modal.getOrCreateInstance(modal).show();
}

// Creates a local order number and clears the demo cart.
function placeDemoOrder() {
    if (cartState.items.length === 0) return;

    let previousCount = 0;
    try {
        const savedCount = Number(localStorage.getItem("openairDemoOrderCount") || "0");
        if (Number.isInteger(savedCount) && savedCount > 0) {
            previousCount = savedCount;
        }
    } catch (error) {
        console.warn("The demo order count could not be loaded.", error);
        previousCount = 0;
    }
    const orderNumber = "OA-" + String(1001 + previousCount);

    try {
        localStorage.setItem("openairDemoOrderCount", String(previousCount + 1));
    } catch (error) {
        console.warn("The demo order count could not be saved.", error);
    }

    cartState = {
        items: [],
        weekendKitCount: 0
    };
    updateCart();

    const modal = document.getElementById("checkout-modal");
    const finishOrder = function finishOrder() {
        closeCart(false);
        if (lastCartTrigger && lastCartTrigger.isConnected) {
            lastCartTrigger.focus({ preventScroll: true });
        }
        showToast(
            "Demo order " + orderNumber + " confirmed. No real order was placed."
        );
    };
    if (modal && modal.classList.contains("show")) {
        modal.addEventListener("hidden.bs.modal", finishOrder, { once: true });
        if (document.activeElement instanceof HTMLElement) {
            document.activeElement.blur();
        }
        bootstrap.Modal.getOrCreateInstance(modal).hide();
    } else {
        finishOrder();
    }
}

// Sorts priced gear by price and keeps outbound book links at the end.
function sortProducts(products) {
    const pricedProducts = products.filter(function hasPrice(product) {
        return Number.isFinite(product.price);
    });
    const linkedBooks = products.filter(function hasNoPrice(product) {
        return !Number.isFinite(product.price);
    });

    if (shopState.sort === "low") {
        pricedProducts.sort(function sortLowToHigh(firstProduct, secondProduct) {
            return firstProduct.price - secondProduct.price;
        });
    }
    if (shopState.sort === "high") {
        pricedProducts.sort(function sortHighToLow(firstProduct, secondProduct) {
            return secondProduct.price - firstProduct.price;
        });
    }
    return pricedProducts.concat(linkedBooks);
}

// Combines the selected category, Beginner Picks setting, and search words.
function filterProducts() {
    const searchText = shopState.search.trim().toLowerCase();
    const matchingProducts = [];

    for (const product of PRODUCTS) {
        const categoryMatches =
            shopState.category === "All" || product.category === shopState.category;
        const beginnerMatches =
            !shopState.beginnerOnly || product.badges.includes("Beginner Pick");
        const searchWords =
            (product.name + " " + product.category + " " + (product.author || "") + " " + product.benefit).toLowerCase();
        const searchMatches = !searchText || searchWords.includes(searchText);

        if (categoryMatches && beginnerMatches && searchMatches) {
            matchingProducts.push(product);
        }
    }
    return sortProducts(matchingProducts);
}

// Filters and orders the literal Shop cards without rebuilding their markup.
function renderProducts() {
    const grid = document.getElementById("product-grid");
    if (!grid) return;

    const cards = new Map(
        Array.from(grid.querySelectorAll(".product-column"), function mapCard(card) {
            return [card.dataset.productId, card];
        })
    );
    const products = filterProducts();
    const visibleIds = new Set();
    for (const product of products) {
        const card = cards.get(product.id);
        if (!card) {
            throw new Error("Missing static Shop card for product: " + product.id);
        }
        card.hidden = false;
        grid.appendChild(card);
        visibleIds.add(product.id);
    }
    for (const [productId, card] of cards) {
        card.hidden = !visibleIds.has(productId);
    }

    const count = document.getElementById("product-count");
    if (count) {
        const noun = products.length === 1 ? " product" : " products";
        count.textContent = "Showing " + products.length + noun;
    }
    const noResults = document.getElementById("no-results");
    if (noResults) noResults.hidden = products.length !== 0;
}

// Marks the selected category button.
function updateCategoryButtons() {
    for (const button of document.querySelectorAll("[data-category]")) {
        const selected = button.dataset.category === shopState.category;
        button.classList.toggle("active", selected);
        button.setAttribute("aria-pressed", String(selected));
    }
}

// Resets search, category, beginner, and sort controls.
function clearFilters() {
    shopState = {
        category: "All",
        beginnerOnly: false,
        search: "",
        sort: "default"
    };

    const search = document.getElementById("shop-search");
    const beginner = document.getElementById("beginner-only");
    const sort = document.getElementById("sort-price");
    if (search) search.value = "";
    if (beginner) beginner.checked = false;
    if (sort) sort.value = "default";
    updateCategoryButtons();
    renderProducts();
}

// Connects the Shop controls and reads a category from the page link.
function initShop() {
    const grid = document.getElementById("product-grid");
    if (!grid) return;

    const query = new URLSearchParams(window.location.search);
    const requestedCategory = query.get("category");
    shopState.search = query.get("search") || "";
    if (CATEGORIES.includes(requestedCategory)) {
        shopState.category = requestedCategory;
    }

    const search = document.getElementById("shop-search");
    const beginner = document.getElementById("beginner-only");
    const sort = document.getElementById("sort-price");

    for (const button of document.querySelectorAll("[data-category]")) {
        button.addEventListener("click", selectCategory);
    }
    if (search) {
        search.value = shopState.search;
        search.addEventListener("input", updateSearch);
    }
    if (beginner) beginner.addEventListener("change", updateBeginnerPicks);
    if (sort) sort.addEventListener("change", updateSortOrder);

    updateCategoryButtons();
    renderProducts();
    if (window.location.hash === "#shop-search" && search) {
        search.focus({ preventScroll: true });
    }
}

// Saves the chosen category and redraws the grid.
function selectCategory(event) {
    shopState.category = event.currentTarget.dataset.category;
    updateCategoryButtons();
    renderProducts();
}

// Saves the search words and redraws the grid.
function updateSearch(event) {
    shopState.search = event.currentTarget.value;
    renderProducts();
}

// Saves the Beginner Picks setting and redraws the grid.
function updateBeginnerPicks(event) {
    shopState.beginnerOnly = event.currentTarget.checked;
    renderProducts();
}

// Saves the selected price order and redraws the grid.
function updateSortOrder(event) {
    shopState.sort = event.currentTarget.value;
    renderProducts();
}

// Fills and opens the product details popup.
function openQuickView(productId) {
    const product = getProduct(productId);
    const modal = document.getElementById("quick-view-modal");
    if (!product || !modal) return;

    document.getElementById("quick-view-title").textContent = product.name;
    const image = document.getElementById("quick-view-image");
    image.src = product.image;
    image.alt = product.alt;
    document.getElementById("quick-view-category").textContent = product.category;
    const ratingText = Number.isFinite(product.rating)
        ? "★★★★★ " + product.rating + " (" + product.reviews + " reviews)"
        : "New item";
    document.getElementById("quick-view-rating").textContent = ratingText;
    document.getElementById("quick-view-benefit").textContent = product.benefit;
    document.getElementById("quick-view-price").textContent = formatMoney(product.price);
    document.getElementById("quick-view-old-price").textContent =
        product.oldPrice ? formatMoney(product.oldPrice) : "";
    const saving = product.oldPrice ? product.oldPrice - product.price : 0;
    document.getElementById("quick-view-saving").textContent =
        saving ? "You save " + formatMoney(saving) + "." : "";

    const specs = document.getElementById("quick-view-specs");
    let specRows = "";
    for (const spec of product.specs) specRows += "<li>" + spec + "</li>";
    specs.innerHTML = specRows;

    const addButton = document.getElementById("quick-view-add");
    addButton.dataset.id = product.id;
    bootstrap.Modal.getOrCreateInstance(modal).show();
}

// Draws each kit using the shared product prices and kit math.
function renderKitCards() {
    const grid = document.getElementById("kit-grid");
    if (!grid) return;

    let cards = "";
    for (const kit of KITS) {
        let items = "";
        for (const kitLine of kit.products) {
            const product = getProduct(kitLine.id);
            if (!product) continue;
            const quantity = kitLine.quantity > 1
                ? " × " + kitLine.quantity
                : "";
            const each = kitLine.quantity > 1 ? " each" : "";
            items += `<li>${product.name}${quantity} · ${formatMoney(product.price)}${each}</li>`;
        }

        const summary = getKitSummary(kit);
        const math = getKitMath(kit);
        cards += `<div class="col-md-6 col-xl-4">
      <article class="kit-card card">
        <div class="card-header"><h3>${kit.name}</h3></div>
        <div class="card-body p-4">
          <p class="text-brown fw-bold">${kit.label}</p>
          <ul class="kit-list">${items}</ul>
          <p class="kit-math">${math}</p>
          <p class="kit-price">${formatMoney(summary.total)}</p>
          <button
            class="btn btn-amber w-100"
            type="button"
            data-action="add-kit"
            data-kit-id="${kit.id}"
          >Add Whole Kit to Cart</button>
        </div>
      </article>
    </div>`;
    }
    grid.innerHTML = cards;
}
// Builds the Home trip cards from the step list.
function renderTripSteps() {
    const grid = document.getElementById("trip-step-cards");
    if (!grid) return;

    let cards = "";
    for (let index = 0; index < TRIP_STEPS.length; index += 1) {
        const step = TRIP_STEPS[index];
        cards += `<div class="col-md-4">
      <article class="step-card card">
        <div class="image-frame">
          <img loading="lazy" src="${step.image}" alt="${step.alt}">
        </div>
        <div class="card-body">
          <span class="step-number">${index + 1}</span>
          <h3 class="mt-3">${step.title}</h3>
          <p>${step.description}</p>
        </div>
      </article>
    </div>`;
    }
    grid.innerHTML = cards;
}

// Fills the tent table from product names, specs, and prices.
function renderTentComparison() {
    const rows = document.getElementById("tent-comparison-rows");
    if (!rows) return;

    const lookout = getProduct("lookout-tent");
    const skyline = getProduct("skyline-tent");
    const rowLabels = [
        "Sleeps",
        "Weight",
        "Season",
        "Pack size",
        "Setup time",
        "Best for",
        "Price"
    ];
    const lookoutValues = [
        getSpecValue(lookout.id, 0, "Sleeps "),
        getSpec(lookout.id, 1),
        getSpec(lookout.id, 2),
        getSpecValue(lookout.id, 3, "Packs to "),
        getSpecValue(lookout.id, 4, "Sets up in "),
        "Two people and first trips",
        formatMoney(lookout.price)
    ];
    const skylineValues = [
        getSpecValue(skyline.id, 0, "Sleeps "),
        getSpec(skyline.id, 1),
        getSpec(skyline.id, 2),
        getSpecValue(skyline.id, 3, "Packs to "),
        getSpecValue(skyline.id, 4, "Sets up in "),
        "Families and small groups",
        formatMoney(skyline.price)
    ];

    let tableRows = "";
    for (let index = 0; index < rowLabels.length; index += 1) {
        tableRows += `<tr>
      <th scope="row">${rowLabels[index]}</th>
      <td>${lookoutValues[index]}</td>
      <td>${skylineValues[index]}</td>
    </tr>`;
    }
    rows.innerHTML = tableRows;

    for (const heading of document.querySelectorAll("[data-product-name]")) {
        const product = getProduct(heading.dataset.productName);
        if (product) heading.textContent = product.name;
    }
}

// Pairs the right tent with enough Nightowl bags and adds their current prices.
function getColdBundle(answers) {
    const tentId = answers[2] === "3 to 4 people"
        ? "skyline-tent"
        : "lookout-tent";
    const tent = getProduct(tentId);
    const sleepingBag = getProduct("nightowl-bag");
    const bagQuantity = answers[2] === "Just me"
        ? 1
        : answers[2] === "2 people"
            ? 2
            : 4;
    const products = [
        { id: tent.id, quantity: 1 },
        { id: sleepingBag.id, quantity: bagQuantity }
    ];
    const total = tent.price + sleepingBag.price * bagQuantity;
    return {
        id: "cold-bundle",
        name: "Cold Night Bundle",
        products: products,
        price: total,
        saving: 0,
        math: formatMoney(tent.price) + " + " +
            formatMoney(sleepingBag.price) + " × " + bagQuantity +
            " = " + formatMoney(total) + ".",
        why: "Includes " + bagQuantity + " sample cold-rated sleeping bag" +
            (bagQuantity === 1 ? "" : "s") +
            " to match the group size. Check the local forecast and site guidance."
    };
}

// Clears earlier answers and returns to the first question.
function startTripBuilder(shouldFocus) {
    builderState = {
        question: 0,
        answers: []
    };
    renderBuilderQuestion(shouldFocus);
}

// Shows the current question, answers, and progress.
function renderBuilderQuestion(shouldFocus) {
    const panel = document.getElementById("builder-content");
    if (!panel) return;

    const question = BUILDER_QUESTIONS[builderState.question];
    const questionNumber = builderState.question + 1;
    const percent = (builderState.question / BUILDER_QUESTIONS.length) * 100;
    let answers = "";

    for (const answer of question.options) {
        answers += `<button
      class="btn btn-outline-forest builder-answer"
      type="button"
      data-action="builder-answer"
      data-answer="${answer}"
    >${answer}</button>`;
    }

    panel.innerHTML = `<div class="d-flex justify-content-between fw-bold mb-2">
      <span>Question ${questionNumber} of ${BUILDER_QUESTIONS.length}</span>
      <span>${percent}% complete</span>
    </div>
    <div
      class="progress mb-4"
      role="progressbar"
      aria-label="Trip Builder progress"
      aria-valuenow="${percent}"
      aria-valuemin="0"
      aria-valuemax="100"
    >
      <div class="progress-bar progress-${percent}"></div>
    </div>
    <h3>${question.text}</h3>
    <div class="d-grid gap-2 mt-3">${answers}</div>`;
    if (shouldFocus) {
        const heading = panel.querySelector("h3");
        if (heading) {
            heading.tabIndex = -1;
            heading.focus({ preventScroll: true });
        }
    }
}

// Saves an answer and shows the next question or result.
function answerQuestion(answer) {
    builderState.answers.push(answer);
    builderState.question += 1;
    if (builderState.question === BUILDER_QUESTIONS.length) {
        showTripResult();
    } else {
        renderBuilderQuestion(true);
    }
}

// Selects a kit or cold bundle from the answers and displays it.
function showTripResult() {
    const panel = document.getElementById("builder-content");
    if (!panel) return;

    const answers = builderState.answers;
    let result = null;
    if (answers[3] === "Cold") {
        result = getColdBundle(answers);
    } else if (answers[2] === "3 to 4 people") {
        for (const kit of KITS) {
            if (kit.id === "family") result = kit;
        }
    } else if (
        answers[1] === "2 to 3 nights" ||
        answers[1] === "4 plus nights"
    ) {
        for (const kit of KITS) {
            if (kit.id === "weekend") result = kit;
        }
    } else {
        for (const kit of KITS) {
            if (kit.id === "first-night") result = kit;
        }
    }

    const summary = result.id === "cold-bundle"
        ? { total: result.price }
        : getKitSummary(result);
    let items = "";
    for (const kitLine of result.products) {
        const product = getProduct(kitLine.id);
        const quantity = kitLine.quantity > 1
            ? " × " + kitLine.quantity
            : "";
        items += `<li>${product.name}${quantity}</li>`;
    }

    let soloNote = "";
    if (
        answers[2] === "Just me" &&
        (result.id === "first-night" || result.id === "weekend")
    ) {
        soloNote =
            "<p>This kit uses a " +
            getSpecValue("lookout-tent", 0, "Sleeps ") +
            "-person tent, so you get extra room on a solo trip.</p>";
    }

    const tent = getProduct(result.products[0].id);
    let addButton = "";
    if (result.id === "cold-bundle") {
        addButton =
            '<button class="btn btn-amber" type="button" ' +
            'data-action="add-cold-bundle">Add Whole Kit to Cart</button>';
    } else {
        addButton = `<button
      class="btn btn-amber"
      type="button"
      data-action="add-kit"
      data-kit-id="${result.id}"
    >Add Whole Kit to Cart</button>`;
    }
    const math = result.id === "cold-bundle"
        ? result.math
        : getKitMath(result);
    const experienceNote = answers[0] === "Never"
        ? "<p>First time? Choose a familiar, permitted campsite and keep the plan simple.</p>"
        : answers[0] === "Once or twice"
            ? "<p>Build on what worked before and adjust for local conditions.</p>"
            : "<p>Adapt this sample kit to the forecast and site rules.</p>";

    panel.innerHTML = `<div class="builder-result">
      <div class="row g-4 align-items-center">
        <div class="col-md-5">
          <div class="image-frame">
            <img src="${tent.image}" alt="${tent.alt}" loading="lazy">
          </div>
        </div>
        <div class="col-md-7">
          <p class="section-kicker">Your simple first-trip plan</p>
          <h3>${result.name}, ${formatMoney(summary.total)}</h3>
          <p>${result.why}</p>
          <ul>${items}</ul>
          <p class="kit-math">${math}</p>
          ${experienceNote}
          ${soloNote}
          <div class="d-flex flex-wrap gap-2">
            ${addButton}
            <button
              class="btn btn-outline-forest"
              type="button"
              data-action="builder-reset"
            >Start Over</button>
          </div>
        </div>
      </div>
    </div>`;
    const heading = panel.querySelector(".builder-result h3");
    if (heading) {
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
    }
}

// Builds the kit price explanation from product prices.
function getKitMath(kit) {
    const summary = getKitSummary(kit);
    if (summary.saving > 0) {
        return formatMoney(summary.value) + " value, " +
            formatMoney(summary.saving) + " off, you pay " +
            formatMoney(summary.total) + ".";
    }

    const totals = [];
    for (const kitLine of kit.products) {
        const product = getProduct(kitLine.id);
        const lineTotal = product.price * kitLine.quantity;
        const lineMath = kitLine.quantity > 1
            ? formatMoney(product.price) + " × " + kitLine.quantity +
                " = " + formatMoney(lineTotal)
            : formatMoney(lineTotal);
        totals.push(lineMath);
    }
    return totals.join(" + ") + " = " + formatMoney(summary.total) + ". No discount.";
}

// Starts the Builder again.
function resetTripBuilder() {
    startTripBuilder(true);
}

// Writes one value into every matching page element.
function setTextForAll(selector, text) {
    for (const element of document.querySelectorAll(selector)) {
        element.textContent = text;
    }
}

// Fills counts, store details, product facts, and story labels.
function fillPageFacts() {
    setTextForAll("[data-product-count]", String(PRODUCTS.length));
    setTextForAll("[data-category-count]", String(CATEGORIES.length - 1));
    setTextForAll("[data-trip-step-count]", String(TRIP_STEPS.length));
    setTextForAll("[data-free-shipping]", String(STORE_FACTS.freeShipping));
    setTextForAll("[data-free-return-days]", String(STORE_FACTS.freeReturnDays));
    setTextForAll("[data-demo-shipping]", String(STORE_FACTS.demoShipping));
    setTextForAll("[data-team-number]", String(STORE_FACTS.teamNumber));
    setTextForAll("[data-school-term]", STORE_FACTS.schoolTerm);

    for (const element of document.querySelectorAll("[data-product-price]")) {
        const product = getProduct(element.dataset.productPrice);
        if (product) element.textContent = formatMoney(product.price);
    }
    for (const element of document.querySelectorAll("[data-product-name]")) {
        const product = getProduct(element.dataset.productName);
        if (product) element.textContent = product.name;
    }
    for (const element of document.querySelectorAll("[data-product-spec]")) {
        const spec = getSpec(
            element.dataset.productSpec,
            Number(element.dataset.specIndex)
        );
        element.textContent = spec;
    }
    for (const element of document.querySelectorAll("[data-product-spec-value]")) {
        const productId = element.dataset.productSpecValue;
        const specIndex = Number(element.dataset.specIndex);
        const spec = getSpec(productId, specIndex);
        element.textContent = spec.replace("Rated to ", "");
    }

    const setupTime = getSpecValue("lookout-tent", 4, "Sets up in ");
    setTextForAll("[data-faq-setup]", setupTime.replace(" min", " minutes"));
    setTextForAll("[data-story-setup]", setupTime.replace(" min", " minutes"));
    const tentCapacity = getSpecValue("lookout-tent", 0, "Sleeps ");
    setTextForAll("[data-story-sleeps]", tentCapacity);

    const storySteps = document.querySelectorAll(".tent-story-step");
    for (let index = 0; index < storySteps.length; index += 1) {
        const number = String(index + 1).padStart(2, "0");
        const label = storySteps[index].querySelector("[data-story-number]");
        if (label) label.textContent = number;
    }
}

// Starts the section fade effect when the visitor allows motion.
function initFadeIn() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const sections = document.querySelectorAll(".fade-in");
    if (sections.length === 0) return;
    document.body.classList.add("motion-ready");

    const observer = new IntersectionObserver(revealSections, {
        threshold: 0.12
    });
    for (const section of sections) observer.observe(section);
}

// Makes visible sections stay visible after they enter the screen.
function revealSections(entries, observer) {
    for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
    }
}

// Watches the tent story steps and Dawn to Dusk chapters.
function initStoryScrollEffects() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const tentSteps = document.querySelectorAll(".tent-story-step");
    const duskChapters = document.querySelectorAll(".dusk-chapter");

    if (tentSteps.length > 0) {
        const tentObserver = new IntersectionObserver(markTentStep, {
            rootMargin: "-35% 0px -45% 0px",
            threshold: 0
        });
        for (const step of tentSteps) tentObserver.observe(step);
    }
    if (duskChapters.length > 0) {
        const duskObserver = new IntersectionObserver(markDuskChapter, {
            rootMargin: "-30% 0px -50% 0px",
            threshold: 0
        });
        for (const chapter of duskChapters) duskObserver.observe(chapter);
    }
}

// Passes a visible tent step to the story update.
function markTentStep(entries) {
    for (const entry of entries) {
        if (entry.isIntersecting) updateTentStory(entry.target);
    }
}

// Marks the active tent step and starts its photo change.
function updateTentStory(step) {
    for (const storyStep of document.querySelectorAll(".tent-story-step")) {
        storyStep.classList.remove("is-active");
    }
    step.classList.add("is-active");

    const image = document.getElementById("tent-story-image");
    if (!image || !step.dataset.image) return;
    image.classList.add("is-changing");
    window.setTimeout(showTentPhoto, 120);
}

// Updates the tent photo and its alt text.
function showTentPhoto() {
    const activeStep = document.querySelector(".tent-story-step.is-active");
    const image = document.getElementById("tent-story-image");
    if (!activeStep || !image) return;
    image.src = activeStep.dataset.image;
    image.alt = activeStep.dataset.alt;
    image.classList.remove("is-changing");
}

// Passes a visible chapter to the phase update.
function markDuskChapter(entries) {
    for (const entry of entries) {
        if (entry.isIntersecting) updateDuskStory(entry.target);
    }
}

// Changes the Dawn to Dusk background phase.
function updateDuskStory(chapter) {
    const story = document.getElementById("dusk-story");
    if (story) story.dataset.phase = chapter.dataset.phase;
}

// Shows the demo signup message and clears the form.
function handleNewsletter(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const status = form.querySelector(".form-status");
    if (status) status.textContent = "Thanks. Check your inbox for your first trip idea.";
    form.reset();
}

// Shows the demo contact message and clears the form.
function handleContactForm(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const status = form.querySelector(".form-status");
    if (status) {
        status.textContent =
            "Thanks for reaching out. This demo form does not send or store your message.";
    }
    form.reset();
}

// Sends product, cart, filter, and Builder clicks to the right function.
function handleDocumentClick(event) {
    const control = event.target.closest(
        "[data-action], [data-cart-open], [data-cart-close]"
    );
    if (!control) return;

    if (control.hasAttribute("data-cart-open")) {
        openCart();
        return;
    }
    if (control.hasAttribute("data-cart-close")) {
        closeCart(true);
        return;
    }

    const action = control.dataset.action;
    if (action === "add") addToCart(control.dataset.id);
    if (action === "quick-view") openQuickView(control.dataset.id);
    if (action === "quantity") {
        changeQuantity(control.dataset.id, Number(control.dataset.change));
    }
    if (action === "remove") removeFromCart(control.dataset.id);
    if (action === "add-kit") addKitToCart(control.dataset.kitId);
    if (action === "add-cold-bundle") {
        addBundleToCart(getColdBundle(builderState.answers));
    }
    if (action === "builder-answer") answerQuestion(control.dataset.answer);
    if (action === "builder-reset") resetTripBuilder();
    if (action === "clear-filters") clearFilters();
    if (action === "checkout") openCheckout();
    if (action === "place-order") placeDemoOrder();
    if (action === "toast-cart") {
        openCart();
        hideToast();
    }
}

// Keeps the selected link pill behind its link.
function selectTab(button) {
    const nav = document.getElementById("main-navigation");
    const pill = document.querySelector("[data-nav-pill]");
    const links = Array.from(nav.querySelectorAll(".nav-link"));
    const index = links.indexOf(button);
    if (index < 0 || !pill) return;

    for (const link of links) {
        const isCurrent = link === button;
        link.classList.toggle("active", isCurrent);
        if (isCurrent) {
            const currentType = ["builder", "contact", "forestry"].includes(link.dataset.tab)
                ? "location"
                : "page";
            link.setAttribute("aria-current", currentType);
        } else {
            link.removeAttribute("aria-current");
        }
    }
    nav.dataset.active = button.dataset.tab;
    const vertical = window.matchMedia("(max-width: 991.98px)").matches;
    moveNavPill(button, vertical, pill);
}

// Moves the light pill to a link without changing the selected page.
function moveNavPill(button, vertical, pill) {
    const offset = vertical ? button.offsetTop : button.offsetLeft;
    pill.style.width = `${button.offsetWidth}px`;
    pill.style.height = `${button.offsetHeight}px`;
    pill.style.transform = vertical
        ? `translateY(${offset}px)`
        : `translateX(${offset}px)`;
}

// Opens or closes the phone menu and animates its three lines.
function toggleMenu() {
    const button = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".glass-navbar");
    if (!button || !nav) return;
    const isOpen = button.classList.toggle("open");
    nav.classList.toggle("menu-open", isOpen);
    button.setAttribute("aria-expanded", String(isOpen));
    button.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    if (isOpen) setActivePill();
}

// Finds the active link and places the light pill behind it.
// Previews a link while the pointer or keyboard focus is on it.
function previewNavLink(event) {
    const nav = document.getElementById("main-navigation");
    const pill = nav.querySelector("[data-nav-pill]");
    const isPhone = window.matchMedia("(max-width: 991.98px)").matches;
    moveNavPill(event.currentTarget, isPhone, pill);
}

function setActivePill() {
    const nav = document.getElementById("main-navigation");
    const active = nav && nav.querySelector(".nav-link.active");
    if (active) selectTab(active);
}

function getActiveTab() {
    const path = window.location.pathname.replace(/\/+$/, "");
    const filename = path.split("/").pop() || "index";
    const route = filename.replace(/\.html$/i, "").toLowerCase();
    const sectionTabs = {
        "#trip-builder": "builder",
        "#contact": "contact",
        "#forestry": "forestry"
    };
    const pageTabs = {
        shop: "shop",
        forestry: "forestry",
        about: "about",
        builder: "builder",
        contact: "contact"
    };
    return sectionTabs[window.location.hash] || pageTabs[route] || "home";
}

// Opens the search panel and focuses its input.
function toggleSearch() {
    const panel = document.getElementById("nav-search-panel");
    const button = document.getElementById("navbar-search");
    const input = document.getElementById("nav-search-input");
    if (!panel || !button || !input) return;
    panel.hidden = !panel.hidden;
    button.setAttribute("aria-expanded", String(!panel.hidden));
    if (!panel.hidden) input.focus();
}

// Sends search words to the existing Shop search.
function submitNavbarSearch(event) {
    event.preventDefault();
    const input = document.getElementById("nav-search-input");
    const words = input.value.trim();
    if (!words) return;
    const shopSearch = document.getElementById("shop-search");
    if (shopSearch) {
        shopSearch.value = words;
        shopSearch.dispatchEvent(new Event("input", { bubbles: true }));
        toggleSearch();
        return;
    }
    window.location.href = `shop.html?search=${encodeURIComponent(words)}`;
}

// Closes the cart or search panel when Escape is pressed.
function handleEscape(event) {
    const splash = document.getElementById("welcome-splash");
    if (splash && !splash.hidden) {
        if (event.key === "Escape") {
            hideSplash();
            return;
        }
        if (event.key === "Tab" && splashButton) {
            event.preventDefault();
            splashButton.focus();
            return;
        }
    }
    if (event.key !== "Escape") return;
    if (document.body.classList.contains("cart-open")) closeCart(true);
    const panel = document.getElementById("nav-search-panel");
    if (panel && !panel.hidden) toggleSearch();
    const menuButton = document.querySelector(".menu-toggle.open");
    if (menuButton) toggleMenu();
}

// Closes the cart when its dark background is clicked.
function handleBackdropClick() {
    closeCart(true);
}

// Adds the selected item and closes Quick View.
function handleQuickViewAdd() {
    const addButton = document.getElementById("quick-view-add");
    if (!addButton) return;
    addToCart(addButton.dataset.id);
    const modal = document.getElementById("quick-view-modal");
    bootstrap.Modal.getOrCreateInstance(modal).hide();
}

// Connects the glass navigation controls.
function initNavbar() {
    const menuButton = document.querySelector(".menu-toggle");
    const searchButton = document.getElementById("navbar-search");
    const searchForm = document.getElementById("nav-search-panel");
    initColorTheme();
    if (menuButton) menuButton.addEventListener("click", toggleMenu);
    if (searchButton) searchButton.addEventListener("click", toggleSearch);
    if (searchForm) searchForm.addEventListener("submit", submitNavbarSearch);

    const nav = document.getElementById("main-navigation");
    const glassNavbar = document.querySelector(".glass-navbar");
    if (!nav) return;
    const activeTab = getActiveTab();
    const current = nav.querySelector(`[data-tab="${activeTab}"]`);
    if (current) {
        current.classList.add("active");
        current.setAttribute(
            "aria-current",
            ["builder", "contact", "forestry"].includes(activeTab) ? "location" : "page"
        );
    }
    nav.dataset.active = activeTab;
    for (const link of nav.querySelectorAll(".nav-link")) {
        link.addEventListener("click", function () {
            selectTab(link);
            if (menuButton && menuButton.classList.contains("open")) toggleMenu();
        });
        link.addEventListener("pointerenter", previewNavLink);
        link.addEventListener("focus", previewNavLink);
    }
    if (glassNavbar) glassNavbar.addEventListener("pointerleave", setActivePill);
    setActivePill();
    window.addEventListener("resize", setActivePill);
}

function initColorTheme() {
    const button = document.getElementById("theme-toggle");
    let darkMode = false;
    try {
        darkMode = localStorage.getItem("openair-theme") === "dark";
    } catch (error) {
        console.warn("The saved color theme could not be read.", error);
    }

    const applyTheme = function (isDark) {
        document.documentElement.setAttribute("data-bs-theme", isDark ? "dark" : "light");
        if (!button) return;
        const label = isDark ? "Enable light mode" : "Enable dark mode";
        button.setAttribute("aria-label", label);
        button.setAttribute("title", label);
        button.setAttribute("aria-pressed", String(isDark));
    };

    applyTheme(darkMode);
    if (!button) return;
    button.addEventListener("click", function () {
        darkMode = document.documentElement.getAttribute("data-bs-theme") !== "dark";
        applyTheme(darkMode);
        try {
            localStorage.setItem("openair-theme", darkMode ? "dark" : "light");
        } catch (error) {
            console.warn("The color theme could not be saved.", error);
        }
    });
}

// Connects the newsletter and contact forms.
function initForms() {
    for (const form of document.querySelectorAll("[data-newsletter-form]")) {
        form.addEventListener("submit", handleNewsletter);
    }
    const contact = document.getElementById("contact-form");
    if (contact) contact.addEventListener("submit", handleContactForm);
}

// Connects the Add to Cart button inside Quick View.
function initQuickView() {
    const addButton = document.getElementById("quick-view-add");
    if (addButton) addButton.addEventListener("click", handleQuickViewAdd);
}

// Connects cart open, close, backdrop, and keyboard actions.
function initCartEvents() {
    const backdrop = document.getElementById("drawer-backdrop");
    if (backdrop) backdrop.addEventListener("click", handleBackdropClick);
    document.addEventListener("click", handleDocumentClick);
    document.addEventListener("keydown", handleEscape);
}

// Shows the welcome screen once and starts its five-second timer.
function initSplash() {
    const splash = document.getElementById("welcome-splash");
    const shouldShow = document.documentElement.classList.contains("show-welcome");
    if (!splash || !shouldShow) return;

    splash.classList.remove("splash-pending");
    document.documentElement.classList.add("show-welcome");
    splash.hidden = false;
    splashButton = splash.querySelector(".welcome-pill");
    if (splashButton) {
        splashButton.addEventListener("click", hideSplash);
        splashButton.focus();
    }

    const startedAt = Number(document.documentElement.dataset.welcomeStartedAt);
    const elapsed = startedAt ? Date.now() - startedAt : 0;
    const timeLeft = Math.max(0, SPLASH_DURATION_MS - elapsed);
    splashTimer = window.setTimeout(hideSplash, timeLeft);
}

// Starts the exit animation and frees the page for interaction.
function hideSplash() {
    const splash = document.getElementById("welcome-splash");
    if (!splash || splash.hidden || splash.classList.contains("is-hiding")) return;

    window.clearTimeout(splashTimer);
    splashTimer = null;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        removeSplash();
        return;
    }
    splash.classList.add("is-hiding");
    splashExitTimer = window.setTimeout(removeSplash, 700);
}

// Hides the welcome screen and cleans up its timers and event.
function removeSplash() {
    const splash = document.getElementById("welcome-splash");
    const shouldRestoreFocus = splash && splash.contains(document.activeElement);
    window.clearTimeout(splashTimer);
    window.clearTimeout(splashExitTimer);
    splashTimer = null;
    splashExitTimer = null;
    if (splashButton) splashButton.removeEventListener("click", hideSplash);
    splashButton = null;
    if (splash) splash.hidden = true;
    document.documentElement.classList.remove("show-welcome");
    if (shouldRestoreFocus) {
        const heading = document.getElementById("home-title");
        if (heading) heading.focus({ preventScroll: true });
    }
}

// Starts the splash screen and page features when the shared script loads.
function initSite() {
    initSplash();
    fillPageFacts();
    renderTripSteps();
    renderTentComparison();
    loadCart();
    updateCart();
    renderKitCards();
    initShop();
    if (document.getElementById("builder-content")) startTripBuilder();
    initForms();
    initNavbar();
    initQuickView();
    initCartEvents();
    initFadeIn();
    initStoryScrollEffects();
}

initSite();
// Remember the destination section
document.addEventListener("click", function (event) {
    const link = event.target.closest("a[data-scroll-target]");

    if (link) {
        localStorage.setItem("openair-next-section", link.dataset.scrollTarget);
    }
}, true);

// Scroll to the destination section
function restoreNavigationSection() {
    if (document.documentElement.classList.contains("show-welcome")) return;

    const sectionId = localStorage.getItem("openair-next-section");

    if (sectionId) {
        localStorage.removeItem("openair-next-section");

        const section = document.getElementById(sectionId);

        if (section) {
            section.scrollIntoView({ behavior: "smooth" });
        }
    }
}

window.addEventListener("load", restoreNavigationSection);
