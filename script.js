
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
    const message = document.getElementById("booking-message");

    if (!serviceSelect) return;

    form.setAttribute("novalidate", "");

    try {

        // Load supplied Task 02 CSV data
        const response = await fetch("./practice-data.csv");

        if (!response.ok) {
            throw new Error("CSV file could not be loaded.");
        }

        const csvText = await response.text();
        const rows = csvText.trim().split(/\r?\n/);

        const headers = rows[0].split(",").map(h => h.trim());

        const services = rows.slice(1).map(row => {
            const values = row.split(",");

            const service = {};

            headers.forEach((header, index) => {
                service[header] = values[index]?.trim();
            });

            return service;
        });

        // Validate CSV data
        if (!services.length || services.some(service =>
            !service.service_id ||
            !service.name ||
            !Number.isFinite(Number(service.duration_min)) ||
            !Number.isFinite(Number(service.price)) ||
            !service.available_slot
        )) {
            throw new Error("Invalid or incomplete service data.");
        }

        // Populate service dropdown
        serviceSelect.innerHTML =
            '<option value="">Select a service</option>';

        services.forEach(service => {

            const option = document.createElement("option");

            option.value = service.service_id;
            option.textContent =
                service.name + " - " + service.service_id;

            serviceSelect.appendChild(option);

        });

        // Read selected service from URL
        const params = new URLSearchParams(window.location.search);
        const selectedId = params.get("service");

        if (services.some(s => s.service_id === selectedId)) {
            serviceSelect.value = selectedId;
        }

        // Update service details and slot
        function updateService() {

            const selected = services.find(
                s => s.service_id === serviceSelect.value
            );

            details.textContent = "";
            message.textContent = "";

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

        // Booking form validation
        form.addEventListener("submit", function(event) {

            event.preventDefault();

            message.textContent = "";
            message.style.color = "red";

            const name =
                document.getElementById("customer-name").value.trim();

            const email =
                document.getElementById("customer-email").value.trim();

            const selected = services.find(
                s => s.service_id === serviceSelect.value
            );

            // Check service
            if (!selected) {
                message.textContent = "Please select a valid service.";
                serviceSelect.focus();
                return;
            }

            // Check name
            if (!/^[A-Za-z][A-Za-z\s'-]{1,59}$/.test(name)) {
                message.textContent =
                    "Enter a valid name containing 2–60 letters.";
                document.getElementById("customer-name").focus();
                return;
            }

            // Check email
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                message.textContent =
                    "Please enter a valid email address.";
                document.getElementById("customer-email").focus();
                return;
            }

            // Check time slot
            if (slotSelect.value !== selected.available_slot) {
                message.textContent =
                    "Please select the available time slot for this service.";
                slotSelect.focus();
                return;
            }

            // Save booking
            const booking = {

                customerName: name,
                customerEmail: email,
                serviceName: selected.name,
                serviceId: selected.service_id,
                duration: selected.duration_min,
                price: selected.price,
                timeSlot: slotSelect.value,
                bookingDate: new Date().toLocaleString()

            };

            let bookings = JSON.parse(
                localStorage.getItem("bookings") || "[]"
            );

            bookings.push(booking);

            localStorage.setItem(
                "bookings",
                JSON.stringify(bookings)
            );

            message.style.color = "green";
            message.textContent =
                "Booking saved successfully for " + name + "!";

            form.reset();
            details.textContent = "";

            slotSelect.innerHTML =
                '<option value="">Select a time slot</option>';

        });

    } catch (error) {

        message.textContent =
            "Unable to load services. Please check the CSV file.";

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
