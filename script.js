const eventList = document.getElementById("eventList");

function addEvent() {
  const title = document.getElementById("title").value;
  const date = document.getElementById("date").value;
  const category = document.getElementById("category").value;
  const desc = document.getElementById("desc").value;


  if (title === "" || date === "") {
    alert("Event title");
    return;
  }

  renderEvent(title, date, category, desc);


  document.getElementById("title").value = "";
  document.getElementById("date").value = "";
  document.getElementById("desc").value = "";
}


function renderEvent(title, date, category, desc) {

  const emptyMsg = document.querySelector(".empty");
  if (emptyMsg) {
    emptyMsg.remove();
  }

  const li = document.createElement("li");

  li.innerHTML = `
    event title : ${title}<br>
    event date: ${date}<br>
    category: ${category}<br>
    description: ${desc}
  `;

  eventList.appendChild(li);
}


function clearEvent() {
  eventList.innerHTML = `
    <p class="empty">No events yet. Add your first event!</p>
  `;
}


function addSampleEvent() {
  renderEvent(
    "Sample Meeting",
    "2026-02-15",
    "Meeting",
    "This is a sample event for demo"
  );
}