# APIs Lab — Rick and Morty Character Directory

## Lab requirements

The “Integrate an API” slide on page 8 asks for a simple example using one of the listed APIs, including at least one API call. This project uses the listed Rick and Morty API to load and display a character list.

The later Interactive Display slides describe a different project; those physical display requirements are not part of this API example. The PDF does not specify a lab submission format or require deployment.

## Online version

https://bradybarboza.github.io/api-lab/

## Run

Extract the ZIP, keep all three website files together, and open `index.html` in a browser. An internet connection is needed for live API data and character images. If your browser restricts local-file requests, serve the folder:

```sh
python3 -m http.server 8080
```

Then open http://localhost:8080.

## Files

- `index.html`: page layout and search controls.
- `style.css`: responsive character-card grid and styling.
- `script.js`: API requests, character display, search, loading and error messages.

## How the API is used

1. `loadCharacters("")` runs when the page opens.
2. `fetch()` makes a GET request to `https://rickandmortyapi.com/api/character?name=`.
3. `response.json()` converts the API response into a JavaScript object.
4. `data.results.forEach()` loops through the returned characters.
5. `displayCharacter()` creates elements for each character's image, name, species, status and location.
6. Search makes another request using the entered name; `encodeURIComponent()` encodes it for the URL.
7. A 404 response shows a “no characters found” message. Network or server errors show a retry button.

The API returns up to 20 characters per page. This simple lab displays the first page and labels the results accordingly. Reset returns to the initial list. No API key, framework, package installation, email service or backend is needed.

## Verification

- Initial request loaded 20 characters from the live API.
- Searching for Summer returned 12 matching characters.
- A nonexistent name displayed the no-results message.
- Reset cleared the search and restored the first 20 characters.
- Desktop and 390px phone layouts were inspected; no horizontal overflow was found.
- JavaScript syntax check passed.

## References

- [Rick and Morty API documentation](https://rickandmortyapi.com/documentation/#get-all-characters): endpoint, response fields, pagination and name filtering. Character data and images are supplied by this API.
- [MDN: Using Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch): JavaScript request and JSON-response reference.
