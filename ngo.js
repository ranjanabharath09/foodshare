
const ngoDonationList = document.getElementById("ngoDonationList");

const searchFood = document.getElementById("searchFood");
const categoryFilter = document.getElementById("categoryFilter");
const statusFilter = document.getElementById("statusFilter");

let donations = JSON.parse(localStorage.getItem("donations")) || [];


// UPDATE DASHBOARD STATISTICS
function updateStatistics() {

    const available = donations.filter(
        donation => donation.status === "Available"
    ).length;

    const claimed = donations.filter(
        donation => donation.status === "Claimed"
    ).length;

    const delivered = donations.filter(
        donation => donation.status === "Delivered"
    ).length;

    document.getElementById("availableCount").textContent = available;
    document.getElementById("claimedCount").textContent = claimed;
    document.getElementById("deliveredCount").textContent = delivered;
}


// DISPLAY DONATIONS
function displayNGODonations() {

    ngoDonationList.innerHTML = "";

    const searchText = searchFood.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value.toLowerCase();
    const selectedStatus = statusFilter.value.toLowerCase();

    const filteredDonations = donations.filter(function(donation) {

        const foodName = (donation.foodName || "").toLowerCase();
        const category = (donation.category || "").toLowerCase();
        const status = (donation.status || "").toLowerCase();

        const matchesSearch = foodName.includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            category === selectedCategory;

        const matchesStatus =
            selectedStatus === "all" ||
            status === selectedStatus;

        return matchesSearch && matchesCategory && matchesStatus;
    });


    if (filteredDonations.length === 0) {

        ngoDonationList.innerHTML =
            "<p>No matching food donations found.</p>";

        updateStatistics();
        return;
    }


    filteredDonations.forEach(function(donation) {

        const card = document.createElement("div");
        card.className = "donation-card";

        // FOOD IMAGE
        const image = document.createElement("img");
        image.src = donation.image || "";
        image.alt = donation.foodName || "Food donation";
        image.className = "food-photo";

        // FOOD NAME
        const name = document.createElement("h3");
        name.textContent = donation.foodName;

        // QUANTITY
        const quantity = document.createElement("p");
        quantity.textContent = "Quantity: " + donation.quantity;

        // CATEGORY
        const category = document.createElement("p");
        category.textContent = "Category: " + donation.category;

        // LOCATION
        const location = document.createElement("p");
        location.textContent = "Location: " + donation.location;

        // STATUS
        const status = document.createElement("p");
        status.textContent = "Status: " + donation.status;

        card.append(image, name, quantity, category, location, status);


        // CLAIM DONATION
        if (donation.status === "Available") {

            const button = document.createElement("button");
            button.textContent = "Claim Donation";

            button.onclick = function() {

                donation.status = "Claimed";

                localStorage.setItem(
                    "donations",
                    JSON.stringify(donations)
                );

                displayNGODonations();

                alert("Donation claimed successfully!");
            };

            card.appendChild(button);
        }


        // MARK AS DELIVERED
        else if (donation.status === "Claimed") {

            const button = document.createElement("button");
            button.textContent = "Mark as Delivered";

            button.onclick = function() {

                donation.status = "Delivered";

                localStorage.setItem(
                    "donations",
                    JSON.stringify(donations)
                );

                displayNGODonations();

                alert("Food marked as delivered!");
            };

            card.appendChild(button);
        }

        ngoDonationList.appendChild(card);

    });

    updateStatistics();
}


// SEARCH FOOD
searchFood.addEventListener("input", displayNGODonations);


// FILTER BY CATEGORY
categoryFilter.addEventListener("change", displayNGODonations);


// FILTER BY STATUS
statusFilter.addEventListener("change", displayNGODonations);


// START DASHBOARD
displayNGODonations();
