// LOGIN SYSTEM

function login(){

    let username =
    document.getElementById("username").value;

    let password =
    document.getElementById("password").value;

    if(
        username === "Admin" &&
        password === "Admin123"
    ){

        localStorage.setItem("role","Admin");

        window.location.href =
        "admin-dashboard.html";

    }

    else if(

        (username === "Staff1" &&
         password === "Staff123")

         ||

        (username === "Staff2" &&
         password === "Staff123")

         ||

        (username === "Staff3" &&
         password === "Staff123")

    ){

        localStorage.setItem("role","Staff");

        window.location.href =
        "staff-dashboard.html";

    }

    else{

        document.getElementById("error")
        .innerHTML =
        "Invalid username or password.";

    }

}

// ANNOUNCEMENTS

function addAnnouncement(){

    let announcement =
    document.getElementById("announcement").value;

    let announcements =
    JSON.parse(
        localStorage.getItem("announcements")
    ) || [];

    announcements.push(announcement);

    localStorage.setItem(
        "announcements",
        JSON.stringify(announcements)
    );

    alert("Announcement Added");

    location.reload();

}

function loadAnnouncements(){

    let container =
    document.getElementById(
        "announcementContainer"
    );

    if(!container) return;

    let announcements =
    JSON.parse(
        localStorage.getItem("announcements")
    ) || [];

    container.innerHTML = "";

    announcements.forEach(function(item){

        container.innerHTML +=
        `<div class="card">${item}</div>`;

    });

}

// EVENTS

function addEvent(){

    let eventTitle =
    document.getElementById("eventTitle").value;

    let eventDate =
    document.getElementById("eventDate").value;

    let events =
    JSON.parse(
        localStorage.getItem("events")
    ) || [];

    events.push({
        title:eventTitle,
        date:eventDate,
        status:"Scheduled"
    });

    localStorage.setItem(
        "events",
        JSON.stringify(events)
    );

    alert("Event Added");

    location.reload();

}

function loadEvents(){

    let container =
    document.getElementById(
        "eventContainer"
    );

    if(!container) return;

    let events =
    JSON.parse(
        localStorage.getItem("events")
    ) || [];

    container.innerHTML = "";

    events.forEach(function(event){

        container.innerHTML +=

        `<div class="card">

        <h3>${event.title}</h3>

        <p>Date: ${event.date}</p>

        <p>Status: ${event.status}</p>

        </div>`;

    });

}

// STAFF MESSAGES

function sendMessage(){

    let message =
    document.getElementById("message").value;

    let messages =
    JSON.parse(
        localStorage.getItem("messages")
    ) || [];

    messages.push(message);

    localStorage.setItem(
        "messages",
        JSON.stringify(messages)
    );

    alert("Message Sent");

    location.reload();

}

function loadMessages(){

    let container =
    document.getElementById(
        "messageContainer"
    );

    if(!container) return;

    let messages =
    JSON.parse(
        localStorage.getItem("messages")
    ) || [];

    container.innerHTML = "";

    messages.forEach(function(message){

        container.innerHTML +=
        `<div class="card">${message}</div>`;

    });

}

// STATISTICS

function loadStatistics(){

    let articleCount =
    document.getElementById("articleCount");

    let announcementCount =
    document.getElementById("announcementCount");

    let eventCount =
    document.getElementById("eventCount");

    let messageCount =
    document.getElementById("messageCount");

    if(!articleCount) return;

    let announcements =
    JSON.parse(
        localStorage.getItem("announcements")
    ) || [];

    let events =
    JSON.parse(
        localStorage.getItem("events")
    ) || [];

    let messages =
    JSON.parse(
        localStorage.getItem("messages")
    ) || [];

    articleCount.innerHTML = 0;
    announcementCount.innerHTML =
    announcements.length;

    eventCount.innerHTML =
    events.length;

    messageCount.innerHTML =
    messages.length;

}

// AUTO LOAD

window.onload = function(){

    loadAnnouncements();
    loadEvents();
    loadMessages();
    loadStatistics();

}