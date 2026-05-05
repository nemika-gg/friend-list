let friends = [];

function renderList() {
    const list = document.getElementById("friendList");
    list.innerHTML = "";

    for (let i = 0; i < friends.length; i++) {
        let li = document.createElement("li");
        li.textContent = friends[i];
        list.appendChild(li);
    }
}

function addFriend() {
    const input = document.getElementById("nameInput");
    const name = input.value.trim();

    if (name !== "") {
        friends.push(name);
        input.value = "";
        renderList();
    }
}

function removeFriend() {
    if (friends.length > 0) {
        friends.pop();
        renderList();
    }
}

function sortFriends() {
    friends.sort();
    renderList();
}