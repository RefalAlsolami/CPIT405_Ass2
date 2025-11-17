document.getElementById("searchBtn").addEventListener("click", searchUniversity);

function searchUniversity() {
    const query = document.getElementById("searchInput").value.trim();

    if (query === "") {
        alert("Please enter a university name first!");
        return;
    }

    fetch(`http://universities.hipolabs.com/search?name=${query}`)
        .then(response => response.json())
        .then(data => displayResults(data))
        .catch(error => console.log("Error:", error));
}

function displayResults(universities) {
    const resultsDiv = document.getElementById("results");
    resultsDiv.innerHTML = ""; // clear old results

    if (universities.length === 0) {
        resultsDiv.innerHTML = "<p>No results found.</p>";
        return;
    }

    universities.forEach(uni => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <h3>${uni.name}</h3>
            <p><strong>Country:</strong> ${uni.country}</p>
            <p><strong>Website:</strong> <a href="${uni.web_pages[0]}" target="_blank">${uni.web_pages[0]}</a></p>
        `;

        resultsDiv.appendChild(card);
    });
}

