
const searchForm = document.getElementById("searchForm");
const trainSection = document.getElementById("trainSection");
const trainResults = document.getElementById("trainResults");

const bookingSection = document.getElementById("bookingSection");
const bookingForm = document.getElementById("bookingForm");

const confirmation = document.getElementById("confirmation");
const message = document.getElementById("message");

let selectedTrain = null;
let journeyDate = "";

// Set minimum journey date
document.getElementById("journeyDate").min =
    new Date().toISOString().split("T")[0];


// Search trains
searchForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    message.textContent = "";
    bookingSection.hidden = true;
    confirmation.hidden = true;

    const from = document.getElementById("from").value.trim();
    const to = document.getElementById("to").value.trim();

    journeyDate = document.getElementById("journeyDate").value;

    if (from.toLowerCase() === to.toLowerCase()) {
        message.textContent =
            "Source and destination cannot be the same.";
        return;
    }

    try {

        const response = await fetch(
            `/api/trains?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`
        );

        if (!response.ok) {
            throw new Error("Unable to search trains.");
        }

        const trains = await response.json();

        displayTrains(trains);

    } catch(error) {

        message.textContent = error.message;

    }

});


// Display trains
function displayTrains(trains) {

    trainResults.innerHTML = "";

    trainSection.hidden = false;

    if (trains.length === 0) {

        trainResults.textContent =
            "No trains found for this route.";

        return;
    }

    trains.forEach(function(train) {

        const card = document.createElement("div");
        card.className = "train-card";

        const details = document.createElement("div");

        const name = document.createElement("h3");
        name.textContent =
            train.name + " (" + train.number + ")";

        const route = document.createElement("p");
        route.textContent =
            train.from + " → " + train.to;

        const duration = document.createElement("p");
        duration.textContent =
            "Duration: " + train.duration;

        details.append(name, route, duration);

        const timing = document.createElement("div");

        const departure = document.createElement("p");
        departure.textContent =
            "Departure: " + train.departure;

        const arrival = document.createElement("p");
        arrival.textContent =
            "Arrival: " + train.arrival;

        timing.append(departure, arrival);

        const action = document.createElement("div");

        const fare = document.createElement("p");
        fare.className = "fare";
        fare.textContent = "₹" + train.fare;

        const button = document.createElement("button");
        button.textContent = "Book Ticket";

        button.addEventListener("click", function() {
            selectTrain(train);
        });

        action.append(fare, button);

        card.append(details, timing, action);

        trainResults.appendChild(card);

    });

}


// Select train
function selectTrain(train) {

    selectedTrain = train;

    document.getElementById("selectedTrain").textContent =
        train.name + " | " +
        train.number + " | " +
        train.from + " to " +
        train.to;

    bookingSection.hidden = false;

    bookingSection.scrollIntoView({
        behavior: "smooth"
    });

}


// Confirm booking
bookingForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    message.textContent = "";

    const passengerName =
        document.getElementById("passengerName").value.trim();

    if (!selectedTrain || !passengerName) {
        message.textContent = "Please select a train and enter your name.";
        return;
    }

    try {

        const response = await fetch("/api/bookings", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                passengerName: passengerName,

                trainNumber: selectedTrain.number,

                journeyDate: journeyDate

            })

        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Booking failed.");
        }

        showConfirmation(data);

    } catch(error) {

        message.textContent = error.message;

    }

});


// Display booking confirmation
function showConfirmation(data) {

    confirmation.innerHTML = "";

    const heading = document.createElement("h2");
    heading.textContent = "Booking Successful!";

    const bookingId = document.createElement("p");
    bookingId.textContent =
        "Booking ID: " + data.bookingId;

    const passenger = document.createElement("p");
    passenger.textContent =
        "Passenger: " + data.passengerName;

    const train = document.createElement("p");
    train.textContent =
        "Train Number: " + data.trainNumber;

    const date = document.createElement("p");
    date.textContent =
        "Journey Date: " + data.journeyDate;

    const status = document.createElement("p");
    status.textContent =
        "Status: " + data.status;

    confirmation.append(
        heading,
        bookingId,
        passenger,
        train,
        date,
        status
    );

    confirmation.hidden = false;

    bookingSection.hidden = true;

    confirmation.scrollIntoView({
        behavior: "smooth"
    });

}
