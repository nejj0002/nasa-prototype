# NASA Astronomy Picture of the Day - Capstone Part 4

## Objective
A fully functional web application that allows users to explore NASA's Astronomy Picture of the Day (APOD) API. Users can search for specific dates, view high-quality images or videos, and save their favorite dates to a persistent list.

## Steps Taken
* **Branch Management:** Developed the final version on the required `part-4` branch.
* **Modern JavaScript:** Refactored code to strictly use `const` and `let` for variable declarations, removing all instances of `var`.
* **Event Handling:** Implemented all DOM events using `addEventListener` to ensure separation of concerns, avoiding inline HTML events.
* **Asynchronous Operations:** Integrated the NASA APOD API using the modern `fetch` API with `async/await` for better error handling and readability.
* **Media Handling:** Added logic to detect `media_type` from the API response to correctly render both `<img>` and `<iframe>` (for videos).
* **Persistence:** Utilized `localStorage` to save and retrieve a user's favorite dates so they persist across page refreshes.
* **Responsive Design:** Used Flexbox and Media Queries to ensure a seamless experience on both desktop and mobile devices.

## Resources Used
* [NASA Planetary API](https://api.nasa.gov/) - Data source for astronomical content.
* [MDN Web Docs: Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API) - Guidance on network requests.
* [MDN Web Docs: LocalStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage) - Methods for data persistence.
* [W3C HTML Validator](https://validator.w3.org/) - Ensuring semantic correctness.

## Challenges Faced
* **Handling Mixed Media:** Initially, video content appeared as broken images. I solved this by implementing a conditional check for the `media_type` property.
* **Dynamic Event Listeners:** Ensuring that list items generated dynamically in the "Favorites" panel remained clickable required re-attaching event listeners within the UI update function.

## Submission
* **Branch:** `part-4`
* **Commit Message:** "Completes the assignment"