var users = [
    {
        name: "john doe",
        gender: "male",
        image: "john.png"
    },
    {
        name: "jane doe",
        gender: "female",
        image: "jane.png"
    }
];

var currentUserIndex = 0;

function displayUser(name, gender, image) {
    var userImage = document.getElementById("user-image");
    if (image) {
        userImage.src = image;
    } else {
        userImage.removeAttribute("src");
    }
    userImage.alt = name;
    document.getElementById("user-name").textContent = name;
    document.getElementById("user-gender").textContent = gender;
}

function toggleUser() {
    currentUserIndex = (currentUserIndex + 1) % users.length;
    var user = users[currentUserIndex];
    displayUser(user.name, user.gender, user.image);
    document.getElementById("status").textContent = "";
}

async function randomUser() {
    var status = document.getElementById("status");
    var button = document.getElementById("button2");

    button.disabled = true;
    status.textContent = "Loading a random user...";

    try {
        var response = await fetch("https://randomuser.me/api/");
        if (!response.ok) {
            throw new Error("The random user service returned an error.");
        }

        var data = await response.json();
        var result = data.results && data.results[0];
        if (!result || !result.name || !result.name.first || !result.name.last ||
            !result.picture || !result.picture.large || !result.gender) {
            throw new Error("The random user service returned incomplete data.");
        }

        displayUser(result.name.first + " " + result.name.last, result.gender, result.picture.large);
        status.textContent = "";
    } catch (error) {
        status.textContent = "Could not load a random user. Please try again.";
        console.error(error);
    } finally {
        button.disabled = false;
    }
}
async function myrandomuser() {
    var status = document.getElementById("status");
    var button = document.getElementById("button3");

    button.disabled = true;
    status.textContent = "Loading a random user...";

    try {
        var response = await fetch("/api/users/randomuser");
        if (!response.ok) {
            throw new Error("The users API returned an error.");
        }

        var user = await response.json();
        if (!user || !user.name || !user.gender) {
            throw new Error("The users API returned incomplete data.");
        }

        displayUser(user.name, user.gender, user.image);
        status.textContent = "";
    } catch (error) {
        status.textContent = "Could not load a random user. Please try again.";
        console.error(error);
    } finally {
        button.disabled = false;
    }
}
