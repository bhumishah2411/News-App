function getNews() {
  const apiKey = "pub_9a11faccce784fc7b9b671d761cba273";
  const countryInput = document.getElementById("country").value
    .toLowerCase()
    .trim();

  const ans = document.getElementById("ans");
  ans.innerHTML = `<p class="message">Loading news...</p>`;

  if (countryInput === "") {
    ans.innerHTML = `<p class="message">Please enter a country code.</p>`;
    return;
  }

  const url = `https://newsdata.io/api/1/latest?apikey=${apiKey}`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      ans.innerHTML = "";
      let found = false;

      data.results.forEach(article => {
        if (article.country && article.country.includes(countryInput)) {
          found = true;

          ans.innerHTML += `
            <div class="card">
              <h3>${article.title}</h3>
              <p>${article.description || "No description available."}</p>
              <a href="${article.link}" target="_blank">Read More →</a>
            </div>
          `;
        }
      });

      if (!found) {
        ans.innerHTML = `<p class="message">No news found for this country.</p>`;
      }
    })
    .catch(error => {
      ans.innerHTML = `<p class="message">Error fetching news. Please try again.</p>`;
      console.error(error);
    });
}
