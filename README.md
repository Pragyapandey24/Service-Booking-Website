# Service Booking Website

## Project Overview
The Service Booking Website is a responsive web application that allows users to explore available services, book a service by selecting an available time slot, and manage their bookings.

## Features
- Responsive home page.
- Display of 24 services using JSON data.
- Service details including duration, price, and available time slot.
- Booking form with name and email validation.
- Automatic service selection from the Services page.
- Booking confirmation.
- My Bookings page to view saved bookings.
- Cancel booking functionality.
- Local Storage for saving booking details.

## Technologies Used
- HTML5 – Website structure.
- CSS3 – Styling and responsive design.
- JavaScript – Functionality and form validation.
- JSON – Mock service data.
- Local Storage – Saving booking details in the browser.
- Visual Studio Code – Code editor.
- Live Server – Local development and testing.

## Project Structure
```text
Service-Booking-Website/
├── screenshots/
├── index.html
├── services.html
├── booking.html
├── my-bookings.html
├── style.css
├── script.js
├── mock-input.json
└── README.md
```

## How to Run the Project
1. Download or clone the project repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension if it is not already installed.
4. Right-click `index.html`.
5. Select **Open with Live Server**.
6. Explore the website and test the booking features.

## Testing Performed
| Test Case | Expected Result |
|---|---|
| Open Services page | All 24 services are displayed |
| Select a service | Service details are displayed |
| Submit empty booking form | Validation message appears |
| Enter invalid email | Invalid email is rejected |
| Confirm valid booking | Booking confirmation appears |
| Open My Bookings | Saved booking is displayed |
| Cancel a booking | Booking is removed |
| Open on mobile screen | Layout adjusts to screen size |

## Assumptions and Limitations
- The project uses mock service data provided in a JSON file.
- Booking details are stored in browser Local Storage.
- Bookings are saved only in the current browser and device.
- The project does not use a backend server or a real database.
- Time slot availability is based on the supplied mock data and is not updated across different users.

## Conclusion
This project demonstrates the basic implementation of a service booking system using HTML, CSS, and JavaScript. It provides service browsing, booking, validation, and booking management through a responsive user interface.



## Task 02 – Implement Booking Form

### Objective
To implement a service booking form with proper input validation and actionable error messages.

### Tools Used
- HTML
- CSS
- JavaScript
- CSV
- Visual Studio Code
- Google Chrome

### Input Dataset
Used the supplied practice-data.csv containing 24 records and 5 fields:
- service_id
- name
- duration_min
- price
- available_slot

### Implementation
1. Loaded service information from the supplied CSV file.
2. Displayed available services in the booking form.
3. Displayed service duration and price.
4. Implemented customer name and email validation.
5. Validated service and available time slot.
6. Saved successful bookings using browser localStorage.
7. Displayed success and error messages.

### Validation Testing

| Test | Description | Result |
|---|---|---|
| T01 | Normal booking input | PASS |
| T02 | Empty name | PASS |
| T03 | Invalid email | PASS |

### Evidence
Validation screenshots are available in the screenshots folder:
- T01.png
- T02.png
- T03.png

### Assumptions and Limitations
- Practice data is synthetic.
- Bookings are stored locally in the browser.
- No real payment or backend booking system is connected.
- Available slots are taken from the supplied dataset.
