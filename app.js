fetch("rides.json")
    .then(response => response.json())
    .then(rides => {
        console.log(rides);
    });