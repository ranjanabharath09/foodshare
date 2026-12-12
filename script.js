
// =================================
// FOODSHARE - JAVASCRIPT
// =================================


// JOIN US BUTTON

document.querySelector(".nav-btn").addEventListener("click", function () {
    alert("Welcome to FoodShare! Let's fight hunger together.");
});


// GET HTML ELEMENTS

const form = document.getElementById("donationForm");

const donationList = document.getElementById("donationList");

const formMessage = document.getElementById("formMessage");


// LOAD SAVED DONATIONS

let donations = [];

try {
    donations = JSON.parse(localStorage.getItem("donations")) || [];
} catch (error) {
    donations = [];
}


// DISPLAY DONATIONS

function displayDonations() {

    donationList.innerHTML = "";

    if (donations.length === 0) {

        donationList.innerHTML =
            '<div class="empty-message">No donations available yet. Be the first to donate!</div>';

        return;
    }


    donations.forEach(function (donation, index) {

        // CREATE CARD

        const card = document.createElement("div");

        card.className = "donation-card";


        // FOOD PHOTO

        const foodPhoto = document.createElement("img");

        foodPhoto.src = donation.image ||
            "https://placehold.co/300x180?text=Food+Photo";

        foodPhoto.alt = donation.foodName;

        foodPhoto.className = "food-photo";

        card.appendChild(foodPhoto);


        // FOOD NAME

        const heading = document.createElement("h3");

        heading.textContent = "🍲 " + donation.foodName;

        card.appendChild(heading);


        // DONOR NAME

        const donor = document.createElement("p");

        donor.textContent = "Donor: " + donation.donorName;

        card.appendChild(donor);


        // QUANTITY

        const quantity = document.createElement("p");

        quantity.textContent =
            "Quantity: " + donation.quantity + " servings";

        card.appendChild(quantity);


        // CATEGORY

        const category = document.createElement("p");

        category.textContent = "Category: " + donation.category;

        card.appendChild(category);


        // LOCATION

        const location = document.createElement("p");

        location.textContent = "Location: " + donation.location;

        card.appendChild(location);


        // EXPIRY

        const expiry = document.createElement("p");

        expiry.textContent =
            "Best Before: " +
            new Date(donation.expiry).toLocaleString();

        card.appendChild(expiry);


        // STATUS

        const status = document.createElement("p");

        status.textContent = "Status: " + donation.status;

        status.className =
            donation.status === "Available"
                ? "status-available"
                : "status-claimed";

        card.appendChild(status);


        // CLAIM BUTTON

        if (donation.status === "Available") {

            const claimButton = document.createElement("button");

            claimButton.textContent = "Claim Donation";

            claimButton.addEventListener("click", function () {

                donations[index].status = "Claimed";

                localStorage.setItem(
                    "donations",
                    JSON.stringify(donations)
                );

                alert("Donation successfully claimed!");

                displayDonations();

            });

            card.appendChild(claimButton);

        }


        // ADD CARD TO PAGE

        donationList.appendChild(card);

    });

}


// SUBMIT DONATION FORM

form.addEventListener("submit", function (event) {

    event.preventDefault();


    // GET UPLOADED PHOTO

    const file = document.getElementById("foodImage").files[0];


    if (!file) {

        alert("Please upload a food photo!");

        return;

    }


    // CHECK IMAGE TYPE

    if (!file.type.startsWith("image/")) {

        alert("Please select a valid image!");

        return;

    }


    // CHECK IMAGE SIZE

    if (file.size > 1.5 * 1024 * 1024) {

        alert("Please upload an image smaller than 1.5 MB.");

        return;

    }


    // CHECK PICKUP DEADLINE

    const expiryValue = document.getElementById("expiry").value;

    if (new Date(expiryValue) <= new Date()) {

        alert("Please select a future pickup deadline.");

        return;

    }


    // READ IMAGE

    const reader = new FileReader();


    reader.onload = function () {

        // CREATE DONATION OBJECT

        const donation = {

            donorName: document.getElementById("donorName").value,

            foodName: document.getElementById("foodName").value,

            quantity: document.getElementById("quantity").value,

            category: document.getElementById("category").value,

            location: document.getElementById("location").value,

            contact: document.getElementById("contact").value,

            expiry: expiryValue,

            image: reader.result,

            status: "Available"

        };


        // SAVE DONATION

        donations.push(donation);


        try {

            localStorage.setItem(
                "donations",
                JSON.stringify(donations)
            );

        } catch (error) {

            donations.pop();

            alert("Storage is full. Please use a smaller food photo or clear old test donations.");

            return;

        }


        // RESET FORM

        form.reset();


        // SUCCESS MESSAGE

        formMessage.textContent =
            "Your food donation has been submitted successfully!";


        alert("Food donation submitted successfully!");


        // UPDATE AVAILABLE FOOD

        displayDonations();


        // SCROLL TO DONATIONS

        document.getElementById("available").scrollIntoView({
            behavior: "smooth"
        });

    };


    reader.onerror = function () {

        alert("Unable to read the uploaded photo. Please try again.");

    };


    reader.readAsDataURL(file);

});


// DISPLAY SAVED DONATIONS WHEN WEBSITE OPENS

displayDonations();
