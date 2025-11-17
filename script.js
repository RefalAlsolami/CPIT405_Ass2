document.getElementById("searchBtn").addEventListener("click", searchCountry);

function searchCountry() {
    const query = document.getElementById("searchInput").value.trim().toLowerCase();

    if (query === "") {
        alert("Please enter a country name!");
        return;
    }

    fetch(`https://restcountries.com/v3.1/name/${query}`)
        .then(response => {
            if (!response.ok) {
                throw new Error("Country not found");
            }
            return response.json();
        })
        .then(data => displayResults(data))
        .catch(error => {
            document.getElementById("results").innerHTML = "<p>No results found.</p>";
        });
}

function displayResults(countries) {
    const results = document.getElementById("results");
    results.innerHTML = "";

    countries.forEach(country => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <img src="${country.flags.png}" alt="Flag">
            <h3>${country.name.common}</h3>
            <p><strong>Capital:</strong> ${country.capital ? country.capital[0] : 'N/A'}</p>
            <p><strong>Region:</strong> ${country.region}</p>
            <p><strong>Population:</strong> ${country.population.toLocaleString()}</p>
            <p><strong>Map:</strong> <a href="${country.maps.googleMaps}" target="_blank">View on Google Maps</a></p>
        `;

        results.appendChild(card);
    });
}
