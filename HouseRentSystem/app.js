const USERS_KEY = "hrs_users";
const SESSION_KEY = "hrs_session";
const WISHLIST_KEY = "hrs_wishlist";
const BOOKINGS_KEY = "hrs_bookings";
const PAYMENTS_KEY = "hrs_payments";

// These sample homes are used by the listings and details pages.
const houses = [
    {
        id: "priya",
        name: "Priya House",
        location: "Chennai",
        price: 1000000,
        bedrooms: 3,
        bathrooms: 2,
        type: "Villa",
        image: "house01.jpg",
        added: "2020",
        amenities: ["Garden", "Parking", "Furnished"],
        description: "A welcoming family home with bright living spaces, a private garden, and convenient access to Chennai's shops and transport."
    },
    {
        id: "sara",
        name: "Sara House",
        location: "Erode",
        price: 1500000,
        bedrooms: 3,
        bathrooms: 2,
        type: "Independent House",
        image: "house02.jpg",
        added: "2021",
        amenities: ["Parking", "Balcony", "Water supply"],
        description: "A comfortable independent home in a peaceful Erode neighborhood, with generous bedrooms and a sunny balcony."
    },
    {
        id: "raja",
        name: "Raja House",
        location: "Chennai",
        price: 1300000,
        bedrooms: 2,
        bathrooms: 2,
        type: "Apartment",
        image: "house03.jpg",
        added: "2022",
        amenities: ["Lift", "Security", "Parking"],
        description: "A well-planned city apartment offering practical living spaces and easy access to local amenities."
    },
    {
        id: "mahatma",
        name: "Mahatma House",
        location: "Theni",
        price: 1500000,
        bedrooms: 4,
        bathrooms: 3,
        type: "Villa",
        image: "house01.jpg",
        added: "2023",
        amenities: ["Garden", "Parking", "Terrace"],
        description: "A spacious Theni villa with a private outdoor area, ideal for relaxed family living."
    },
    {
        id: "queen-mary",
        name: "Queen Mary House",
        location: "Theni",
        price: 1500000,
        bedrooms: 3,
        bathrooms: 2,
        type: "Independent House",
        image: "house02.jpg",
        added: "2024",
        amenities: ["Balcony", "Garden", "Water supply"],
        description: "A light-filled independent home in Theni with a welcoming layout and room to make your own."
    },
    {
        id: "raman",
        name: "Raman House",
        location: "Chennai",
        price: 2000000,
        bedrooms: 4,
        bathrooms: 3,
        type: "Villa",
        image: "house03.jpg",
        added: "2022",
        amenities: ["Garden", "Security", "Parking"],
        description: "A larger Chennai home with flexible living areas, a garden, and convenient city connections."
    },
    {
        id: "hari",
        name: "Hari House",
        location: "Erode",
        price: 1500000,
        bedrooms: 2,
        bathrooms: 2,
        type: "Apartment",
        image: "house01.jpg",
        added: "2023",
        amenities: ["Lift", "Balcony", "Security"],
        description: "A practical, easy-to-maintain apartment with a private balcony in a friendly Erode community."
    },
    {
        id: "kumari",
        name: "Kumari House",
        location: "Theni",
        price: 1500000,
        bedrooms: 3,
        bathrooms: 2,
        type: "Independent House",
        image: "house02.jpg",
        added: "2024",
        amenities: ["Garden", "Parking", "Terrace"],
        description: "A comfortable Theni home with a generous terrace and garden space for everyday living."
    }
];

function read(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        if (value === null) {
            return fallback;
        }
        return JSON.parse(value);
    } catch (error) {
        console.error("Could not read saved house rental data.", error);
        return fallback;
    }
}

function write(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (error) {
        console.error("Could not save house rental data.", error);
        return false;
    }
}

function setSession(email) {
    try {
        localStorage.setItem(SESSION_KEY, email);
        return true;
    } catch (error) {
        console.error("Could not save the demo login session.", error);
        return false;
    }
}

function currentUser() {
    const email = localStorage.getItem(SESSION_KEY);
    const users = read(USERS_KEY, []);

    for (let i = 0; i < users.length; i++) {
        if (users[i].email === email) {
            return users[i];
        }
    }
    return null;
}

function wishlistStorageKey() {
    const user = currentUser();
    if (user) {
        return WISHLIST_KEY + ":" + user.email;
    }
    return WISHLIST_KEY + ":guest";
}

function houseById(id) {
    for (let i = 0; i < houses.length; i++) {
        if (houses[i].id === id) {
            return houses[i];
        }
    }
    return null;
}

function getQueryValue(name) {
    const query = window.location.search.substring(1);
    const pairs = query.split("&");

    for (let i = 0; i < pairs.length; i++) {
        const parts = pairs[i].split("=");
        const key = decodeURIComponent(parts[0].replace(/\+/g, " "));
        if (key === name) {
            let value = parts[1] || "";
            for (let j = 2; j < parts.length; j++) {
                value += "=" + parts[j];
            }
            return decodeURIComponent(value.replace(/\+/g, " "));
        }
    }
    return "";
}

function money(amount) {
    return "Rs. " + Number(amount).toLocaleString("en-IN");
}

function escapeHTML(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function setMessage(element, message, kind) {
    if (!element) {
        return;
    }
    element.textContent = message;
    element.className = "form-message";
    if (kind) {
        element.className += " " + kind;
    }
    element.hidden = !message;
}

function logOut() {
    localStorage.removeItem(SESSION_KEY);
    window.location.href = "index.html";
}

function wireNavigation() {
    const navList = document.querySelector(".menu .wrapper ul");
    if (!navList) {
        return;
    }

    const user = currentUser();
    if (user) {
        const loginLink = navList.querySelector('a[href="Login.html"]');
        if (loginLink) {
            const loginItem = loginLink.parentElement;
            if (loginItem.tagName === "LI") {
                loginItem.remove();
            } else {
                loginLink.remove();
            }
        }

        if (!navList.querySelector(".nav-logout")) {
            navList.insertAdjacentHTML("beforeend",
                '<li><a href="profile.html">My Profile</a></li>' +
                '<li><a href="bookings.html">My Bookings</a></li>' +
                '<li><a href="wishlist.html">Wishlist</a></li>' +
                '<li><button class="nav-logout" type="button">Log Out</button></li>');
            navList.querySelector(".nav-logout").onclick = logOut;
        }
    } else if (!navList.querySelector('a[href="Login.html"]')) {
        navList.insertAdjacentHTML("beforeend", '<li><a href="Login.html">Log In</a></li>');
    }

    const currentPage = window.location.pathname.split("/").pop();
    const links = navList.querySelectorAll("a");
    for (let i = 0; i < links.length; i++) {
        const linkPage = links[i].getAttribute("href").split("?")[0].split("/").pop();
        if (linkPage === currentPage) {
            links[i].setAttribute("aria-current", "page");
        }
    }
}

function houseCard(house, saved) {
    let favoriteClass = "";
    let favoriteLabel = "Add to";
    let favoriteSymbol = "♡";
    if (saved) {
        favoriteClass = " is-favorite";
        favoriteLabel = "Remove from";
        favoriteSymbol = "♥";
    }

    return '<article class="property-card">' +
        '<a class="property-image-link" href="details.html?id=' + encodeURIComponent(house.id) + '" aria-label="View ' + escapeHTML(house.name) + '">' +
        '<img class="property-image" src="images/' + escapeHTML(house.image) + '" alt="' + escapeHTML(house.name) + '"></a>' +
        '<div class="property-content"><div class="property-heading"><h3>' + escapeHTML(house.name) + '</h3>' +
        '<button class="favorite-button' + favoriteClass + '" type="button" data-favorite="' + escapeHTML(house.id) + '" aria-label="' + favoriteLabel + ' wishlist">' + favoriteSymbol + '</button></div>' +
        '<p class="property-location">' + escapeHTML(house.location) + ', India</p>' +
        '<p class="property-price">' + money(house.price) + '</p>' +
        '<p class="property-meta">Added 01-03-' + escapeHTML(house.added) + '</p>' +
        '<p class="property-meta">' + house.bedrooms + ' bedrooms <span>·</span> ' + house.bathrooms + ' bathrooms <span>·</span> ' + escapeHTML(house.type) + '</p>' +
        '<a class="button button-primary" href="details.html?id=' + encodeURIComponent(house.id) + '">View Details</a></div></article>';
}

function arrayHasValue(list, value) {
    for (let i = 0; i < list.length; i++) {
        if (list[i] === value) {
            return true;
        }
    }
    return false;
}

function toggleFavorite(event) {
    const button = event.currentTarget;
    const id = button.getAttribute("data-favorite");

    if (!currentUser()) {
        window.location.href = "Login.html?redirect=" + encodeURIComponent(window.location.href);
        return;
    }

    const wishlist = read(wishlistStorageKey(), []);
    const nextWishlist = [];
    let alreadySaved = false;

    for (let i = 0; i < wishlist.length; i++) {
        if (wishlist[i] === id) {
            alreadySaved = true;
        } else {
            nextWishlist.push(wishlist[i]);
        }
    }
    if (!alreadySaved) {
        nextWishlist.push(id);
    }

    if (!write(wishlistStorageKey(), nextWishlist)) {
        window.alert("Your wishlist could not be saved. Please check your browser storage settings.");
        return;
    }

    if (document.body.getAttribute("data-page") === "wishlist") {
        renderWishlist();
    } else {
        if (alreadySaved) {
            button.classList.remove("is-favorite");
            button.textContent = "♡";
            button.setAttribute("aria-label", "Add to wishlist");
        } else {
            button.classList.add("is-favorite");
            button.textContent = "♥";
            button.setAttribute("aria-label", "Remove from wishlist");
        }
    }
}

function wireFavorites(container) {
    const buttons = container.querySelectorAll("[data-favorite]");
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].onclick = toggleFavorite;
    }
}

function updateListings() {
    const grid = document.getElementById("property-grid");
    if (!grid) {
        return;
    }

    const search = document.getElementById("house-search");
    const location = document.getElementById("location-filter");
    const type = document.getElementById("type-filter");
    const price = document.getElementById("price-filter");
    const results = document.getElementById("listing-results");
    const searchText = search.value.trim().toLowerCase();
    let maxPrice = Number(price.value);
    if (!price.value) {
        maxPrice = Infinity;
    }

    const saved = read(wishlistStorageKey(), []);
    let matchingHouses = [];
    for (let i = 0; i < houses.length; i++) {
        const house = houses[i];
        const houseText = (house.name + " " + house.location + " " + house.type).toLowerCase();
        const matchesSearch = !searchText || houseText.indexOf(searchText) !== -1;
        const matchesLocation = !location.value || house.location === location.value;
        const matchesType = !type.value || house.type === type.value;
        const matchesPrice = house.price <= maxPrice;

        if (matchesSearch && matchesLocation && matchesType && matchesPrice) {
            matchingHouses.push(house);
        }
    }

    let html = "";
    for (let i = 0; i < matchingHouses.length; i++) {
        html += houseCard(matchingHouses[i], arrayHasValue(saved, matchingHouses[i].id));
    }
    if (matchingHouses.length === 0) {
        html = '<p class="empty-state">No homes match these filters. Try changing your search.</p>';
    }
    grid.innerHTML = html;

    if (matchingHouses.length === 1) {
        results.textContent = "1 home found";
    } else {
        results.textContent = matchingHouses.length + " homes found";
    }
    wireFavorites(grid);
}

function clearListingFilters() {
    document.getElementById("house-search").value = "";
    document.getElementById("location-filter").value = "";
    document.getElementById("type-filter").value = "";
    document.getElementById("price-filter").value = "";
    updateListings();
}

function renderListings() {
    const grid = document.getElementById("property-grid");
    if (!grid) {
        return;
    }

    document.getElementById("house-search").oninput = updateListings;
    document.getElementById("location-filter").onchange = updateListings;
    document.getElementById("type-filter").onchange = updateListings;
    document.getElementById("price-filter").onchange = updateListings;
    document.getElementById("clear-filters").onclick = clearListingFilters;
    updateListings();
}

function buySelectedHouse() {
    const houseId = getQueryValue("id");
    const destination = "book.html?house=" + encodeURIComponent(houseId);
    if (currentUser()) {
        window.location.href = destination;
    } else {
        window.location.href = "Login.html?redirect=" + encodeURIComponent(destination);
    }
}

function updateDetailsFavorite() {
    const houseId = getQueryValue("id");
    const favorite = document.getElementById("detail-favorite");
    const wishlist = read(wishlistStorageKey(), []);

    if (arrayHasValue(wishlist, houseId)) {
        favorite.textContent = "♥ Saved to Wishlist";
    } else {
        favorite.textContent = "♡ Add to Wishlist";
    }
}

function toggleDetailsFavorite() {
    const houseId = getQueryValue("id");
    if (!currentUser()) {
        window.location.href = "Login.html?redirect=" + encodeURIComponent("details.html?id=" + houseId);
        return;
    }

    const wishlist = read(wishlistStorageKey(), []);
    let nextWishlist = [];
    let alreadySaved = false;
    for (let i = 0; i < wishlist.length; i++) {
        if (wishlist[i] === houseId) {
            alreadySaved = true;
        } else {
            nextWishlist.push(wishlist[i]);
        }
    }
    if (!alreadySaved) {
        nextWishlist.push(houseId);
    }

    if (!write(wishlistStorageKey(), nextWishlist)) {
        window.alert("Your wishlist could not be saved. Please check your browser storage settings.");
        return;
    }
    updateDetailsFavorite();
}

function renderDetails() {
    const target = document.getElementById("property-details");
    if (!target) {
        return;
    }

    const house = houseById(getQueryValue("id"));
    if (!house) {
        target.innerHTML = '<div class="empty-state"><h2>Home not found</h2><p>Please choose a home from the listings.</p><a class="button button-primary" href="house.html">Browse homes</a></div>';
        return;
    }
    let amenityList = "";
    for (let i = 0; i < house.amenities.length; i++) {
        amenityList += "<li>" + escapeHTML(house.amenities[i]) + "</li>";
    }
    target.innerHTML = '<div class="detail-gallery">' +
        '<img class="detail-main-image" src="images/' + escapeHTML(house.image) + '" alt="' + escapeHTML(house.name) + '">' +
        '<div class="detail-side-images"><img src="images/house04.jpg" alt="Living space"><img src="images/house05.jpg" alt="Property exterior"></div></div>' +
        '<div class="detail-summary"><div><p class="eyebrow">' + escapeHTML(house.type) + ' · ' + escapeHTML(house.location) + '</p><h1>' + escapeHTML(house.name) + '</h1><p class="property-location">' + escapeHTML(house.location) + ', India</p></div><p class="detail-price">' + money(house.price) + '</p></div>' +
        '<div class="detail-facts"><span><strong>' + house.bedrooms + '</strong> Bedrooms</span><span><strong>' + house.bathrooms + '</strong> Bathrooms</span><span><strong>' + escapeHTML(house.type) + '</strong> Property type</span></div>' +
        '<section class="detail-section"><h2>About this home</h2><p>' + escapeHTML(house.description) + '</p></section>' +
        '<section class="detail-section"><h2>Amenities</h2><ul class="amenity-list">' + amenityList + '</ul></section>' +
        '<div class="detail-actions"><button class="button button-primary" id="buy-house" type="button">Buy Now</button><button class="button button-secondary" id="detail-favorite" type="button"></button></div>' +
        '<p class="demo-note">Demo listing only. No real estate purchase or money transfer takes place.</p>';
    document.getElementById("buy-house").onclick = buySelectedHouse;
    document.getElementById("detail-favorite").onclick = toggleDetailsFavorite;
    updateDetailsFavorite();
}

function renderWishlist() {
    const grid = document.getElementById("wishlist-grid");
    if (!grid) {
        return;
    }
    if (!currentUser()) {
        grid.innerHTML = '<p class="empty-state">Log in to see your saved homes. <a href="Login.html">Log in</a></p>';
        return;
    }

    const saved = read(wishlistStorageKey(), []);
    let html = "";
    for (let i = 0; i < houses.length; i++) {
        if (arrayHasValue(saved, houses[i].id)) {
            html += houseCard(houses[i], true);
        }
    }
    if (html === "") {
        html = '<p class="empty-state">Your wishlist is empty. Browse homes and tap the heart to save one.</p>';
    }
    grid.innerHTML = html;
    wireFavorites(grid);
}

function requireUser(target) {
    if (currentUser()) return true;
    window.location.href = "Login.html?redirect=" + encodeURIComponent(target || window.location.href);
    return false;
}

function renderProfile() {
    const form = document.getElementById("profile-form");
    if (!form) {
        return;
    }
    if (!requireUser("profile.html")) {
        form.hidden = true;
        return;
    }
    const user = currentUser();
    form.elements.fullName.value = user.fullName;
    form.elements.email.value = user.email;
    form.elements.phone.value = user.phone;
    form.onsubmit = saveProfile;
    document.getElementById("profile-name").textContent = user.fullName;
}

function saveProfile(event) {
    event.preventDefault();
    const form = document.getElementById("profile-form");
    const message = document.getElementById("profile-message");
    const fullName = form.elements.fullName.value.trim();
    const phone = form.elements.phone.value.trim();
    const user = currentUser();

    if (fullName.length < 2 || !/^\d{10}$/.test(phone)) {
        setMessage(message, "Enter a name of at least 2 characters and a 10-digit phone number.", "error");
        return;
    }
    if (!user) {
        setMessage(message, "Your account could not be found. Please log in again.", "error");
        return;
    }

    const users = read(USERS_KEY, []);
    let userIndex = -1;
    for (let i = 0; i < users.length; i++) {
        if (users[i].email === user.email) {
            userIndex = i;
            break;
        }
    }
    if (userIndex === -1) {
        setMessage(message, "Your account could not be found. Please log in again.", "error");
        return;
    }

    users[userIndex].fullName = fullName;
    users[userIndex].phone = phone;
    if (!write(USERS_KEY, users)) {
        setMessage(message, "Your profile could not be saved. Please check browser storage settings.", "error");
        return;
    }
    setMessage(message, "Profile updated.", "success");
    document.getElementById("profile-name").textContent = fullName;
}

function renderBookings() {
    const bookingsTarget = document.getElementById("bookings-list");
    const paymentsTarget = document.getElementById("payments-list");
    if (!bookingsTarget || !paymentsTarget) {
        return;
    }
    if (!requireUser("bookings.html")) {
        return;
    }

    const email = currentUser().email;
    const allBookings = read(BOOKINGS_KEY, []);
    const allPayments = read(PAYMENTS_KEY, []);
    let bookings = [];
    let payments = [];

    for (let i = 0; i < allBookings.length; i++) {
        if (allBookings[i].email === email) {
            bookings.push(allBookings[i]);
        }
    }
    for (let i = 0; i < allPayments.length; i++) {
        if (allPayments[i].email === email) {
            payments.push(allPayments[i]);
        }
    }

    let bookingHTML = "";
    for (let i = 0; i < bookings.length; i++) {
        const item = bookings[i];
        const house = houseById(item.houseId);
        let houseName = item.houseName;
        let location = "";
        if (house) {
            houseName = house.name;
            location = house.location;
        }
        bookingHTML += '<article class="history-card"><div><h3>' + escapeHTML(houseName) + '</h3><p>' + escapeHTML(item.date) + ' · ' + escapeHTML(location) + '</p></div><strong>' + money(item.amount) + '</strong></article>';
    }
    if (bookingHTML === "") {
        bookingHTML = '<p class="empty-state">Your purchased homes will appear here after a successful demo payment.</p>';
    }
    bookingsTarget.innerHTML = bookingHTML;

    let paymentHTML = "";
    for (let i = payments.length - 1; i >= 0; i--) {
        const item = payments[i];
        let statusClass = "status-failure";
        let transactionId = item.transactionId;
        if (item.status === "success") {
            statusClass = "status-success";
        }
        if (!transactionId) {
            transactionId = "No transaction ID";
        }

        paymentHTML += '<article class="history-card"><div><h3>' + escapeHTML(item.houseName) + ' <span class="status-badge ' + statusClass + '">' + escapeHTML(item.status) + '</span></h3><p>' + escapeHTML(item.date) + ' · ' + escapeHTML(transactionId) + '</p>';
        if (item.reason) {
            paymentHTML += '<p>' + escapeHTML(item.reason) + '</p>';
        }
        paymentHTML += '</div><strong>' + money(item.amount) + '</strong></article>';
    }
    if (paymentHTML === "") {
        paymentHTML = '<p class="empty-state">No payment activity yet.</p>';
    }
    paymentsTarget.innerHTML = paymentHTML;
}

function paymentDetails(method) {
    const target = document.getElementById("payment-method-fields");
    if (!target) {
        return;
    }

    let fields = "";
    if (method === "UPI") {
        fields = '<label for="upi-id">UPI ID</label>' +
            '<input id="upi-id" name="upiId" type="text" placeholder="name@bank" required pattern="[A-Za-z0-9._\\-]+@[A-Za-z0-9.\\-]+" autocomplete="off">';
    } else if (method === "Credit Card" || method === "Debit Card") {
        fields = '<label for="card-number">Card number</label>' +
            '<input id="card-number" name="cardNumber" inputmode="numeric" autocomplete="cc-number" placeholder="16-digit demo number" required pattern="[0-9 ]{12,23}">' +
            '<div class="form-row">' +
            '<div><label for="card-name">Name on card</label><input id="card-name" name="cardName" autocomplete="cc-name" required></div>' +
            '<div><label for="card-expiry">Expiry (MM/YY)</label><input id="card-expiry" name="cardExpiry" placeholder="MM/YY" required pattern="(0[1-9]|1[0-2])/[0-9]{2}"></div>' +
            '<div><label for="card-cvv">CVV</label><input id="card-cvv" name="cardCvv" type="password" inputmode="numeric" autocomplete="off" required pattern="[0-9]{3,4}" maxlength="4"></div>' +
            '</div>';
    } else if (method === "Net Banking") {
        fields = '<label for="bank-name">Select bank</label>' +
            '<select id="bank-name" name="bankName" required>' +
            '<option value="">Choose your bank</option>' +
            '<option>State Bank of India</option>' +
            '<option>HDFC Bank</option>' +
            '<option>ICICI Bank</option>' +
            '<option>Axis Bank</option>' +
            '</select>';
    }
    target.innerHTML = fields;
}

function clearPaymentError(event) {
    if (event.target.setCustomValidity) {
        event.target.setCustomValidity("");
    }
}

function updatePaymentMethod() {
    const method = document.getElementById("payment-method");
    paymentDetails(method.value);
}

function renderPayment() {
    const form = document.getElementById("payment-form");
    if (!form) {
        return;
    }
    const houseId = getQueryValue("house");
    const house = houseById(houseId);
    if (!house) {
        document.getElementById("payment-summary").innerHTML = '<p class="empty-state">No home was selected. <a href="house.html">Browse homes</a></p>';
        form.hidden = true;
        return;
    }
    if (!currentUser()) {
        window.location.replace("Login.html?redirect=" + encodeURIComponent("book.html?house=" + house.id));
        return;
    }
    document.getElementById("payment-summary").innerHTML =
        '<img src="images/' + escapeHTML(house.image) + '" alt="' + escapeHTML(house.name) + '">' +
        '<div><h2>' + escapeHTML(house.name) + '</h2><p>' + escapeHTML(house.location) + ', India · ' + house.bedrooms + ' bedrooms</p><strong>' + money(house.price) + '</strong></div>';
    document.getElementById("payment-total").textContent = money(house.price);
    const methodFields = document.getElementById("payment-method-fields");
    methodFields.oninput = clearPaymentError;
    document.getElementById("payment-method").onchange = updatePaymentMethod;
    paymentDetails(document.getElementById("payment-method").value);
    form.onsubmit = processPayment;
}

function processPayment(event) {
    event.preventDefault();
    const form = document.getElementById("payment-form");
    const message = document.getElementById("payment-message");
    const submit = document.getElementById("pay-now");
    const house = houseById(getQueryValue("house"));
    const user = currentUser();

    setMessage(message, "", "");
    const expiryField = form.elements.cardExpiry;
    if (expiryField) {
        const expiryParts = expiryField.value.split("/");
        const month = Number(expiryParts[0]);
        const year = Number(expiryParts[1]);
        const now = new Date();
        const expired = expiryParts.length !== 2 || year < now.getFullYear() % 100 ||
            (year === now.getFullYear() % 100 && month <= now.getMonth() + 1);
        if (expired) {
            expiryField.setCustomValidity("Enter a card expiry date in the future.");
        } else {
            expiryField.setCustomValidity("");
        }
    }

    const cardNumberField = form.elements.cardNumber;
    if (cardNumberField) {
        const digits = cardNumberField.value.replace(/\s/g, "");
        if (digits.length < 12 || digits.length > 19) {
            cardNumberField.setCustomValidity("Enter a card number with 12 to 19 digits.");
        } else {
            cardNumberField.setCustomValidity("");
        }

        const cardNameField = form.elements.cardName;
        if (cardNameField.value.trim()) {
            cardNameField.setCustomValidity("");
        } else {
            cardNameField.setCustomValidity("Enter the name on the card.");
        }
    }

    if (!form.reportValidity()) {
        return;
    }
    if (!house || !user) {
        setMessage(message, "Your session or selected home could not be found. Please start again.", "error");
        return;
    }

    submit.disabled = true;
    submit.textContent = "Processing demo payment...";
    setTimeout(function () {
        const succeeded = document.getElementById("demo-outcome").value === "success";
        finishPayment(succeeded, house, user.email, document.getElementById("payment-method").value, submit, message);
    }, 700);
}

function finishPayment(succeeded, house, email, method, submit, message) {
    const now = new Date();
    let transactionId = "";
    let paymentStatus = "failed";
    let paymentReason = "Demo payment was declined. No money was transferred.";
    let resultPage = "failure.html";
    let transactionReference = now.toLocaleString("en-IN");

    if (succeeded) {
        transactionId = "HRS-" + now.getTime() + "-" + Math.floor(Math.random() * 10000);
        paymentStatus = "success";
        paymentReason = "";
        resultPage = "Success.html";
        transactionReference = transactionId;
    }

    const record = {
        transactionId: transactionId,
        houseId: house.id,
        houseName: house.name,
        amount: house.price,
        date: now.toLocaleString("en-IN"),
        status: paymentStatus,
        reason: paymentReason,
        method: method,
        email: email
    };

    const payments = read(PAYMENTS_KEY, []);
    payments.push(record);
    if (!write(PAYMENTS_KEY, payments)) {
        setMessage(message, "Payment could not be recorded in browser storage. Please check your settings and try again.", "error");
        submit.disabled = false;
        submit.textContent = "Pay Now";
        return;
    }

    if (succeeded) {
        const bookings = read(BOOKINGS_KEY, []);
        bookings.push(record);
        if (!write(BOOKINGS_KEY, bookings)) {
            setMessage(message, "Payment was recorded, but the booking could not be saved. Check browser storage and review your payment history.", "error");
            submit.disabled = false;
            submit.textContent = "Pay Now";
            return;
        }
    }

    window.location.href = resultPage + "?transaction=" + encodeURIComponent(transactionReference);
}

function findTransaction() {
    const id = getQueryValue("transaction");
    const records = read(PAYMENTS_KEY, []);
    for (let i = records.length - 1; i >= 0; i--) {
        if (records[i].transactionId === id || records[i].date === id) {
            return records[i];
        }
    }
    return null;
}

function renderResult() {
    const target = document.getElementById("result-details");
    if (!target) return;
    const record = findTransaction();
    if (!record) {
        target.innerHTML = '<p>No recent payment details were found in this browser.</p>';
        return;
    }
    const retry = document.getElementById("retry-payment");
    if (retry && record.houseId) {
        retry.href = "book.html?house=" + encodeURIComponent(record.houseId);
    }
    target.innerHTML = '<dl class="receipt-details"><div><dt>Property</dt><dd>' + escapeHTML(record.houseName) + '</dd></div><div><dt>Amount</dt><dd>' + money(record.amount) + '</dd></div><div><dt>Date</dt><dd>' + escapeHTML(record.date) + '</dd></div><div><dt>Transaction ID</dt><dd>' + escapeHTML(record.transactionId || "Not issued") + '</dd></div><div><dt>Payment method</dt><dd>' + escapeHTML(record.method) + '</dd></div></dl>';
    if (record.status === "failed") {
        const reason = document.getElementById("failure-reason");
        if (reason) reason.textContent = record.reason;
    }
    const download = document.getElementById("download-receipt");
    if (download && record.status === "success") {
        download.onclick = downloadReceipt;
    }
}

function downloadReceipt() {
    const record = findTransaction();
    if (!record) {
        return;
    }

    const contents = "HOUSE RENTAL SYSTEM - DEMO RECEIPT\n" +
        "Transaction ID: " + record.transactionId + "\n" +
        "Property: " + record.houseName + "\n" +
        "Amount: " + money(record.amount) + "\n" +
        "Payment date: " + record.date + "\n" +
        "Payment method: " + record.method + "\n\n" +
        "Demo only. No real money was transferred.";
    const file = new Blob([contents], { type: "text/plain" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = "house-rental-receipt-" + record.transactionId + ".txt";
    link.click();
    URL.revokeObjectURL(url);
}

function registerAccount(event) {
    event.preventDefault();
    const form = document.getElementById("signup-form");
    if (!form.reportValidity()) {
        return;
    }

    const fullName = form.elements.fullName.value.trim();
    const email = form.elements.email.value.trim().toLowerCase();
    const phone = form.elements.phone.value.trim();
    const password = form.elements.password.value;
    const message = document.getElementById("auth-message");

    if (fullName.length < 2 || !/^\d{10}$/.test(phone) || password.length < 8) {
        setMessage(message, "Check your name, 10-digit phone number, and password (at least 8 characters).", "error");
        return;
    }
    if (password !== form.elements.confirmPassword.value) {
        setMessage(message, "Passwords do not match.", "error");
        return;
    }

    const users = read(USERS_KEY, []);
    for (let i = 0; i < users.length; i++) {
        if (users[i].email === email) {
            setMessage(message, "An account with this email already exists. Please log in.", "error");
            return;
        }
    }

    users.push({ fullName: fullName, email: email, phone: phone, password: password });
    if (!write(USERS_KEY, users)) {
        setMessage(message, "Your account could not be saved. Please check browser storage settings.", "error");
        return;
    }
    if (!setSession(email)) {
        setMessage(message, "Your account was created, but this browser could not save the login session. Please try logging in.", "error");
        return;
    }
    window.location.href = "house.html";
}

function loginAccount(event) {
    event.preventDefault();
    const form = document.getElementById("login-form");
    if (!form.reportValidity()) {
        return;
    }

    const email = form.elements.email.value.trim().toLowerCase();
    const password = form.elements.password.value;
    const users = read(USERS_KEY, []);
    let foundUser = false;

    for (let i = 0; i < users.length; i++) {
        if (users[i].email === email && users[i].password === password) {
            foundUser = true;
            break;
        }
    }
    if (!foundUser) {
        setMessage(document.getElementById("auth-message"), "Email or password is incorrect. Check your details or create an account.", "error");
        return;
    }
    if (!setSession(email)) {
        setMessage(document.getElementById("auth-message"), "This browser could not save your login session. Please check browser storage settings.", "error");
        return;
    }

    const requested = getQueryValue("redirect");
    let destination = "house.html";
    const simplePages = ["house.html", "profile.html", "bookings.html", "wishlist.html"];
    for (let i = 0; i < simplePages.length; i++) {
        if (requested === simplePages[i]) {
            destination = requested;
        }
    }
    for (let i = 0; i < houses.length; i++) {
        if (requested === "details.html?id=" + houses[i].id || requested === "book.html?house=" + houses[i].id) {
            destination = requested;
        }
    }
    window.location.href = destination;
}

function initAuth() {
    const signup = document.getElementById("signup-form");
    if (signup) {
        signup.onsubmit = registerAccount;
    }

    const login = document.getElementById("login-form");
    if (login) {
        login.onsubmit = loginAccount;
    }
}

function showCarouselSlide(index) {
    const slides = document.querySelectorAll("#home-carousel .carousel-slide");
    const indicators = document.querySelectorAll("#home-carousel [data-carousel-to]");
    const carousel = document.getElementById("home-carousel");
    if (!carousel || slides.length === 0) {
        return;
    }

    let activeIndex = index;
    if (activeIndex < 0) {
        activeIndex = slides.length - 1;
    }
    if (activeIndex >= slides.length) {
        activeIndex = 0;
    }
    carousel.setAttribute("data-active-slide", activeIndex);

    for (let i = 0; i < slides.length; i++) {
        slides[i].hidden = i !== activeIndex;
    }
    for (let i = 0; i < indicators.length; i++) {
        if (i === activeIndex) {
            indicators[i].setAttribute("aria-current", "true");
        } else {
            indicators[i].setAttribute("aria-current", "false");
        }
    }
}

function showPreviousSlide() {
    const carousel = document.getElementById("home-carousel");
    const currentIndex = Number(carousel.getAttribute("data-active-slide"));
    showCarouselSlide(currentIndex - 1);
}

function showNextSlide() {
    const carousel = document.getElementById("home-carousel");
    const currentIndex = Number(carousel.getAttribute("data-active-slide"));
    showCarouselSlide(currentIndex + 1);
}

function chooseCarouselSlide(event) {
    const index = Number(event.currentTarget.getAttribute("data-carousel-to"));
    showCarouselSlide(index);
}

function initCarousel() {
    const carousel = document.getElementById("home-carousel");
    if (!carousel) {
        return;
    }

    carousel.querySelector("[data-carousel-prev]").onclick = showPreviousSlide;
    carousel.querySelector("[data-carousel-next]").onclick = showNextSlide;

    const indicators = carousel.querySelectorAll("[data-carousel-to]");
    for (let i = 0; i < indicators.length; i++) {
        indicators[i].onclick = chooseCarouselSlide;
    }
    showCarouselSlide(0);
}

function submitContactForm(event) {
    event.preventDefault();
    const form = document.getElementById("contactForm");
    if (!form.reportValidity()) {
        return;
    }
    setMessage(document.getElementById("contact-message"), "Thanks for getting in touch. Your demo message has been received.", "success");
    form.reset();
}

function initContactForm() {
    const form = document.getElementById("contactForm");
    if (form) {
        form.onsubmit = submitContactForm;
    }
}

function startApp() {
    wireNavigation();
    initAuth();
    initCarousel();
    initContactForm();
    renderListings();
    renderDetails();
    renderWishlist();
    renderProfile();
    renderBookings();
    renderPayment();
    renderResult();
}

document.addEventListener("DOMContentLoaded", startApp);
