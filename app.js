let allRides = [];
let plan = [];
let currentLand = "All";
let currentSort = "default";

const filters = document.getElementById("filters");
const sortSelect = document.getElementById("sort");
const rideList = document.getElementById("ride-list");

filters.addEventListener("click", (event) => {
  const button = event.target.closest(".filter-button");
  if (!button) return;

  document.querySelector(".filter-button.active")?.classList.remove("active");
  button.classList.add("active");

  const land = button.dataset.land;

  currentLand = land;
  updateDisplay();
});

sortSelect.addEventListener("change", (event) => {
  const sortValue = event.target.value;
  currentSort = sortValue;
  updateDisplay();
});

rideList.addEventListener("click", (event) => {
  const button = event.target.closest(".add-button");
  if (!button) return;

  const id = Number(button.dataset.id);
  
  const ride = allRides.find((ride) => ride.id === id);

  if (ride && !plan.includes(ride)) {
    plan.push(ride);
    console.log(`Added ${ride.name} to your plan.`);
  }
});

fetch("rides.json")
  .then((response) => response.json())
  .then((rides) => {
    allRides = rides;
    updateDisplay();
  });

function renderRides(rides) {
  rideList.innerHTML = rides
    .map(
      (ride) => `
            <div class="ride-card ${ride.open ? "" : "closed"}">
                <h2>${ride.name}</h2>
                <p>Land: ${ride.land}</p>
                <p>Type: ${ride.type}</p>
                <p class="wait-time">Wait Time: ${ride.open ? `${ride.wait} minutes` : "Closed"}</p>
                ${ride.open ? `<button class="add-button" data-id="${ride.id}">Add to Plan</button>` : ""}
            </div>
        `,
    )
    .join("");
}

function updateDisplay() {
  let rides = [...allRides];

  if (currentLand !== "All") {
    rides = rides.filter((ride) => ride.land === currentLand);
  }

  const openRides = rides.filter((ride) => ride.open);
  const closedRides = rides.filter((ride) => !ride.open);

  if (currentSort === "shortest") {
    openRides.sort((a, b) => a.wait - b.wait);
  } else if (currentSort === "longest") {
    openRides.sort((a, b) => b.wait - a.wait);
  }

  rides = [...openRides, ...closedRides];

  renderRides(rides);
}
