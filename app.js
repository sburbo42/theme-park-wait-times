let allRides = [];
let plan = [];
let currentLand = "All";
let currentSort = "default";

const filters = document.getElementById("filters");
const sortSelect = document.getElementById("sort");
const rideList = document.getElementById("ride-list");
const planList = document.getElementById("plan-list");
const planTotal = document.getElementById("plan-total");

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
    savePlan();
    renderPlan();
  }
});

planList.addEventListener("click", (event) => {
  const button = event.target.closest(".remove-button");
  if (!button) return;

  const id = Number(button.dataset.id);
  plan = plan.filter((ride) => ride.id !== id);
  savePlan();
  renderPlan();
});

fetch("rides.json")
  .then((response) => response.json())
  .then((rides) => {
    allRides = rides;

    const savedIds = JSON.parse(localStorage.getItem("luminaPlan")) || [];
    plan = savedIds.map((id) => allRides.find((ride) => ride.id === id)).filter(Boolean);
    
    updateDisplay();
    renderPlan();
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

function renderPlan() {
  if (plan.length === 0) {
    planList.innerHTML = "<li class='plan-empty'>No rides yet. Click Add to Plan to start your day!</li>";
    planTotal.textContent = 0;
    return;
  }

  planList.innerHTML = plan
    .map(
      (ride) => `
        <li class="plan-item">
            <h3>${ride.name}</h3>
            <div class="plan-actions">
                <p class="wait-time">${ride.wait} min</p>
                <button class="remove-button" data-id="${ride.id}">Remove</button>
            </div>
        </li>
            `,
    )
    .join("");

  const total = plan.reduce((sum, ride) => sum + ride.wait, 0);
  planTotal.textContent = total;
}

function savePlan() {
    const ids = plan.map(ride => ride.id);
    localStorage.setItem("luminaPlan", JSON.stringify(ids));
}
