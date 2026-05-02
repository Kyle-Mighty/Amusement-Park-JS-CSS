function rideInfo(rideID) {
    alert(rideID);
}

// Kyle Mighty, 5/2/26
function showRides() {
    var rideNames = [
        "Peach State Plunge",
        "Southern SkyWheel",
        "Savannah Swing Carousel",
        "Southern Splash River",
        "Dash Car Racers"
    ];

    var rideDescriptions = [
        "This fast roller coaster twists, loops, and dives through sharp turns. It is the perfect ride for guests who want a high-energy thrill experience.",
        "This giant wheel lifts guests high above the park so they can enjoy a wide view of Georgia Southern Studios from the sky.",
        "This colorful swing ride spins riders through the air while bright lights and music create a classic carnival feeling.",
        "This splash-filled river adventure sends guests through rapids and surprise bursts of water for a refreshing ride on warm Georgia days.",
        "This go-kart attraction lets friends and families race around curves and straightaways in a fun competition for first place."
    ];

    var rideImages = [
        "Images/roller-coaster.jpg",
        "Images/skywheel.jpg",
        "Images/carousel.jpg",
        "Images/rafting.jpg",
        "Images/karts.jpg"
    ];

    var output = "";

    for (var i = 0; i < rideNames.length; i++) {
        output += "<div class='ride'>";
        output += "<img src='" + rideImages[i] + "' alt='" + rideNames[i] + "'>";
        output += "<h3 onclick='rideInfo(\"" + rideNames[i] + "\")'>" + rideNames[i] + "</h3>";
        output += "<p>" + rideDescriptions[i] + "</p>";
        output += "</div>";
    }

    document.getElementById("ridesOutput").innerHTML = output;
}

function orderTics() {
    alert("Your total price is: $35");
}