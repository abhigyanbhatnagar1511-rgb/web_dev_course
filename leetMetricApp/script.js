document.addEventListener("DOMContentLoaded", function () {

  const searchButton = document.getElementById("searchBtn");
  const usernameInput = document.getElementById("username");

  searchButton.addEventListener("click", function () {
    const username = usernameInput.value.trim();
    if (username !== "") {
      fetchUserDetails(username);
    }
  });

  async function fetchUserDetails(username) {

    searchButton.textContent = "Searching...";
    searchButton.disabled = true;

    const proxyUrl = 'https://cors-anywhere.herokuapp.com/'
    const targetUrl = "https://leetcode.com/graphql/";
    const myHeaders = new Headers();
    myHeaders.append("content-type", "application/json");

    const graphql = JSON.stringify({
      query: `
        query userSessionProgress($username: String!) {
          allQuestionsCount {
            difficulty
            count
          }
          matchedUser(username: $username) {
            submitStats {
              acSubmissionNum {
                difficulty
                count
              }
            }
          }
        }
      `,
      variables: { "username": `${username}` }
    });

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: graphql,
      redirect: "follow"
    };

    try {
      const response = await fetch(targetUrl+proxyUrl, requestOptions);

      if (!response.ok) {
        throw new Error("Unable to fetch user details");
      }

      const result = await response.json();
      console.log("loggin data",result)

      // const stats = result.data.matchedUser.submitStats.acSubmissionNum;

      // const easy = stats.find(s => s.difficulty === "Easy").count;
      // const medium = stats.find(s => s.difficulty === "Medium").count;
      // const hard = stats.find(s => s.difficulty === "Hard").count;

      // const total = easy + medium + hard;

      // updateCircle(".easy", (easy / total) * 100, "#00ff88");
      // updateCircle(".medium", (medium / total) * 100, "#ffaa00");
      // updateCircle(".hard", (hard / total) * 100, "#ff4444");

    } catch (error) {
      alert("Error fetching data");
      console.error(error);
    }

    searchButton.textContent = "Search";
    searchButton.disabled = false;
  }

  function updateCircle(selector, percent, color) {
    const element = document.querySelector(selector);

    element.style.background = `conic-gradient(
      ${color} 0% ${percent}%,
      #1f1f1f ${percent}% 100%
    )`;
  }

});