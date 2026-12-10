fetch("rides.json")
    .then(response => response.json())
    .then(rides => {
        const rideList = document.getElementById("ride-list");

        rideList.innerHTML = rides.map(ride => `
            <div class="ride-card ${ride.open ? "" : "closed"}">
                <h2>${ride.name}</h2>
                <p>Land: ${ride.land}</p>
                <p>Type: ${ride.type}</p>
                <p class="wait-time">Wait Time: ${ride.open ? `${ride.wait} minutes` : "Closed"}</p>
            </div>
        `).join("");
    });