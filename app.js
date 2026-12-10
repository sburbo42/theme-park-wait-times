let allRides = [];

const filters = document.getElementById("filters");

filters.addEventListener("click", (event) => {
    const button = event.target.closest(".filter-button");
    if (!button) return;

    const land = button.dataset.land;

    if (land === "All") {
        renderRides(allRides);
    }
    else {
        const filteredRides = allRides.filter((ride) => ride.land === land);
        renderRides(filteredRides);
    }
});

fetch("rides.json")
  .then((response) => response.json())
  .then((rides) => {
    allRides = rides;
    renderRides(rides);
  });

function renderRides(rides) {
  const rideList = document.getElementById("ride-list");
  rideList.innerHTML = rides
    .map(
      (ride) => `
            <div class="ride-card ${ride.open ? "" : "closed"}">
                <h2>${ride.name}</h2>
                <p>Land: ${ride.land}</p>
                <p>Type: ${ride.type}</p>
                <p class="wait-time">Wait Time: ${ride.open ? `${ride.wait} minutes` : "Closed"}</p>
            </div>
        `,
    )
    .join("");
}
