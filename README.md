# Lumina Park Wait Times

An interactive wait-time board for a fictional theme park, built with HTML, CSS, and JavaScript.

**Live site:** https://sburbo42.github.io/theme-park-wait-times/

![Screenshot of the Lumina Park Wait Times board](screenshot.png)

## Features

- Ride cards loaded from a JSON data file, showing land, ride type, and wait time
- Filter rides by land, with the selected filter highlighted
- Sort by shortest or longest wait, with closed rides always listed last
- Plan My Day: add rides to a personal plan and see the total wait time
- Remove rides from the plan, with a message when the plan is empty
- Plan is saved in the browser, so it's still there after a refresh
- Responsive grid layout that adjusts to any screen size

## Built With

- HTML
- CSS (Grid, Flexbox, custom properties, transitions)
- JavaScript (fetch, array methods, event delegation, localStorage)

## How It Works

Ride data is loaded from `rides.json` with `fetch`. The current land filter and sort choice are stored in variables, and a single `updateDisplay` function applies both every time either one changes: it filters by land, splits open and closed rides, sorts the open rides, and renders the result. The plan stores ride ids in localStorage and rebuilds the full ride list from the data when the page loads.

## What I Learned

- Loading data from a JSON file with `fetch` and rendering it with `map` and template literals
- Using `filter`, `find`, `sort`, and `reduce` to work with arrays of objects
- Keeping filtering and sorting in sync by storing the current state and using one render function
- Saving and loading data with localStorage, `JSON.stringify`, and `JSON.parse`
- Organizing colors with CSS custom properties and using `:focus-visible` for keyboard accessibility

## Future Improvements

- Wait times that update automatically every few minutes
- Filter by ride type and by height requirement
- Suggested ride order based on the shortest total wait