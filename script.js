
// =====================================
// 1. LOAD SERVICES PAGE
// =====================================

async function loadServices() {

    const serviceList = document.getElementById("service-list");

    if (!serviceList) return;

    try {

        const response = await fetch("./mock-input.json");

        if (!response.ok) {
            throw new Error("JSON file not found");
        }

        const services = await response.json();

        if (!Array.isArray(services)) {
            throw new Error("Invalid JSON format");
        }

        serviceList.innerHTML = "";

        services.forEach(service => {

            const card = document.createElement("div");
            card.className = "service-card";

            card.innerHTML = `
                <h3>${service.name}</h3>
                <p>Service ID: ${service.service_id}</p>
                <p>Duration: ${service.duration_min} minutes</p>
                <p>Price: ${service.price}</p>
                <p>Available Slot: ${service.available_slot}</p>
                <a href="booking.html?service=${encodeURIComponent(service.service_id)}"
                   class="btn">Book Now</a>
            `;

            serviceList.appendChild(card);

        });

    } catch (error) {

        serviceList.textContent = "Unable to load services.";
        console.error(error);

    }
}


// =====================================
// 2. BOOKING PAGE
// =====================================

async function setupBooking() {

    const serviceSelect = document.getElementById("service");
    const slotSelect = document.getElementById("slot");
    const details = document.getElementById("service-details");
    const form = document.getElementById("booking-form");

    if (!serviceSelect) return;

    try {

        // Fetch JSON data
        const response = await fetch("./mock-input.json");

        if (!response.ok) {
            throw new Error("Unable to load JSON");
        }

        const services = await response.json();

        // Clear loading option
        serviceSelect.innerHTML =
            '<option value="">Select a service</option>';

        // Add all services
        services.forEach(service => {

            const option = document.createElement("option");

            option.value = service.service_id;
            option.textContent =
                service.name + " - " + service.service_id;

            serviceSelect.appendChild(option);

        });

        // Get service ID from URL
        const params = new URLSearchParams(window.location.search);
        const selectedId = params.get("service");

        if (selectedId) {
            serviceSelect.value = selectedId;
        }

        // Update service details and time slot
        function updateService() {

            const selected = services.find(
                service =>
                    service.service_id === serviceSelect.value
            );

            details.textContent = "";

            slotSelect.innerHTML =
                '<option value="">Select a time slot</option>';

            if (!selected) return;

            details.textContent =
                "Duration: " + selected.duration_min +
                " minutes | Price: " + selected.price;

            const option = document.createElement("option");

            option.value = selected.available_slot;
            option.textContent = selected.available_slot;

            slotSelect.appendChild(option);
        }

        serviceSelect.addEventListener("change", updateService);

        updateService();


        // =====================================
        // 3. SAVE BOOKING
        // =====================================

        form.addEventListener("submit", function(event) {

            event.preventDefault();

            const selected = services.find(
                service =>
                    service.service_id === serviceSelect.value
            );

            if (!selected || !slotSelect.value) {
                alert("Please select a service and time slot.");
                return;
            }

            const booking = {

                customerName:
                    document.getElementById("customer-name").value,

                customerEmail:
                    document.getElementById("customer-email").value,

                serviceName: selected.name,

                serviceId: selected.service_id,

                price: selected.price,

                timeSlot: slotSelect.value,

                bookingDate: new Date().toLocaleString()

            };

            // Get existing bookings
            let bookings = JSON.parse(
                localStorage.getItem("bookings") || "[]"
            );

            // Save new booking
            bookings.push(booking);

            localStorage.setItem(
                "bookings",
                JSON.stringify(bookings)
            );

            // Display confirmation
            document.getElementById("booking-message").textContent =
                "Booking saved successfully for " +
                booking.customerName + "!";

            form.reset();

            details.textContent = "";

            slotSelect.innerHTML =
                '<option value="">Select a time slot</option>';

        });

    } catch (error) {

        details.textContent =
            "Unable to load booking information.";

        console.error("Booking Error:", error);

    }
}


// =====================================
// 4. RUN FUNCTIONS
// =====================================

loadServices();
setupBooking();

// =====================================
// 5. MY BOOKINGS PAGE
// =====================================

function displayBookings() {

    const bookingList = document.getElementById("booking-list");

    if (!bookingList) return;

    const bookings = JSON.parse(
        localStorage.getItem("bookings") || "[]"
    );

    bookingList.innerHTML = "";

    if (bookings.length === 0) {
        bookingList.textContent = "No bookings found.";
        return;
    }

    bookings.forEach((booking, index) => {

        const card = document.createElement("div");
        card.className = "booking-card";

        const heading = document.createElement("h3");
        heading.textContent = booking.serviceName;

        const name = document.createElement("p");
        name.textContent = "Customer: " + booking.customerName;

        const email = document.createElement("p");
        email.textContent = "Email: " + booking.customerEmail;

        const id = document.createElement("p");
        id.textContent = "Service ID: " + booking.serviceId;

        const price = document.createElement("p");
        price.textContent = "Price: " + booking.price;

        const slot = document.createElement("p");
        slot.textContent = "Time Slot: " + booking.timeSlot;

        const date = document.createElement("p");
        date.textContent = "Booking Date: " + booking.bookingDate;

        const cancelButton = document.createElement("button");
        cancelButton.textContent = "Cancel Booking";
        cancelButton.className = "cancel-btn";

        cancelButton.addEventListener("click", function() {

            let savedBookings = JSON.parse(
                localStorage.getItem("bookings") || "[]"
            );

            savedBookings.splice(index, 1);

            localStorage.setItem(
                "bookings",
                JSON.stringify(savedBookings)
            );

            displayBookings();

        });

        card.appendChild(heading);
        card.appendChild(name);
        card.appendChild(email);
        card.appendChild(id);
        card.appendChild(price);
        card.appendChild(slot);
        card.appendChild(date);
        card.appendChild(cancelButton);

        bookingList.appendChild(card);

    });

}

displayBookings();
