let userIP = "";

window.onload = async () => {
  const response = await fetch(
    "https://api.ipify.org/?format=json"
  );

  const data = await response.json();

  userIP = data.ip;

  document.getElementById(
    "ip-address"
  ).innerText = ` ${userIP}`;
};

let postOffices = [];

async function getUserData() {
  const response = await fetch(
    `https://ipapi.co/${userIP}/json/`
  );

  const data = await response.json();

  renderUserInfo(data);
  renderMap(data.latitude, data.longitude);
  fetchPostOffices(data.postal);
}

function renderUserInfo(data) {
  const currentTime = new Date().toLocaleString("en-US", {
    timeZone: data.timezone,
  });

  document.getElementById("user-details").innerHTML = `
    <p>IP Address: ${data.ip}</p>
    <p>City: ${data.city}</p>
    <p>Region: ${data.region}</p>
    <p>Organisation: ${data.org}</p>
  `;

  document.getElementById("more-info").innerHTML = `
    <h2>More Information About You</h2>
    <p>Time Zone: ${data.timezone}</p>
    <p>Date And Time: ${currentTime}</p>
    <p>Pincode: ${data.postal}</p>
  `;
}

function renderMap(lat, lng) {
  const mapContainer = document.getElementById("map-container");

  console.log(mapContainer);

  if (!mapContainer) return;

  mapContainer.innerHTML = `
    <iframe
      src="https://maps.google.com/maps?q=${lat},${lng}&z=15&output=embed"
      width="100%"
      height="300"
      frameborder="0"
      style="border:0">
    </iframe>
  `;
}

async function fetchPostOffices(pincode) {
  const response = await fetch(
    `https://api.postalpincode.in/pincode/${pincode}`
  );

  const data = await response.json();

  postOffices = data[0].PostOffice;

  renderPostOffices(postOffices);
}

function renderPostOffices(offices) {
  const container = document.getElementById(
    "post-office-container"
  );

  container.innerHTML = "";

  offices.forEach((office) => {
    const card = document.createElement("div");

    card.className = "card";

    card.innerHTML = `
      <p><strong>Name:</strong> ${office.Name}</p>
      <p><strong>Branch Type:</strong> ${office.BranchType}</p>
      <p><strong>Delivery Status:</strong> ${office.DeliveryStatus}</p>
      <p><strong>District:</strong> ${office.District}</p>
      <p><strong>Division:</strong> ${office.Division}</p>
    `;

    container.appendChild(card);
  });
}

document
  .getElementById("search")
  .addEventListener("input", (e) => {
    const value = e.target.value.toLowerCase();

    const filtered = postOffices.filter(
      (office) =>
        office.Name.toLowerCase().includes(value) ||
        office.BranchType.toLowerCase().includes(value)
    );

    renderPostOffices(filtered);
  });

  document
  .getElementById("get-started-btn")
  .addEventListener("click", async () => {

    document.getElementById("landing-page").style.display = "none";
    document.getElementById("details-page").style.display = "block";

    await getUserData();
});