document.addEventListener("DOMContentLoaded", function () {
    const searchButton = document.getElementById("Search-button");
    const userInput = document.getElementById("userinput");
    const statsConatiner = document.querySelector(".stats-container");
    const easyProgressCircle = document.querySelector(".eassy-progress");
    const mediumProgressCircle = document.querySelector(".medium-progress");
    const hardProgressCircle = document.querySelector(".hard-progress");
    const eassyLabel = document.getElementById("eassy-label");
    const mediumLabel = document.getElementById("medium-label");
    const hardLabel = document.getElementById("hard-label");
    const cardStatsContainer = document.querySelector(".stats-cards");

    //return true or false for based on a regex
    //validtaion of the username
    function validateUsername(username) {
        if (username.trim() === "") {
            alert("Username cannot be empty");
            return false;
        }
        const regex = /^[a-zA-Z0-9_]{3,16}$/;
        const isMatcing = regex.test(username);
        if (!isMatcing) {
            alert("Invalid Username;")
        }
        return isMatcing;
    }

    async function fetchUserDetails(username) {
        const query = {
            query: `
    query getUserProfile($username: String!) {
      matchedUser(username: $username) {
        submitStats: submitStatsGlobal {
          acSubmissionNum {
            difficulty
            count
          }
        }
      }
    }`,
            variables: { username: username }
        };

        try {
            const response = await fetch("https://leetcode.com/graphql", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(query)
            });

            const data = await response.json();

            const stats = data.data.matchedUser.submitStats.acSubmissionNum;

            let easy = stats.find(s => s.difficulty === "Easy").count;
            let medium = stats.find(s => s.difficulty === "Medium").count;
            let hard = stats.find(s => s.difficulty === "Hard").count;

            let total = easy + medium + hard;

            let easyPercent = (easy / total) * 100;
            let mediumPercent = (medium / total) * 100;
            let hardPercent = (hard / total) * 100;

            updateCircle(".easy", easyPercent, "#00ff88");
            updateCircle(".medium", mediumPercent, "#ffaa00");
            updateCircle(".hard", hardPercent, "#ff4444");

        } catch (error) {
            alert("Error fetching data");
            console.error(error);
        }
    }

    function updateCircle(selector, percent, color) {
        const element = document.querySelector(selector);

        element.style.background = `conic-gradient(
    ${color} 0% ${percent}%,
    #444 ${percent}% 100%
  )`;

    }

    searchButton.addEventListener("click", function () {
        const username = userInput.value;
        console.log("loggin username:", username);
        if (validateUsername(username)) {
            fetchUserDetails(username)
        }
    })
})