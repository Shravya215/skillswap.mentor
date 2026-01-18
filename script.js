function selectSkill(skill) {
  localStorage.setItem("skill", skill);
  window.location.href = "mentors.html";
}
function loadMentors() {
  const skill = localStorage.getItem("skill");
  document.getElementById("skillTitle").innerText = skill + " Mentors";

  const list = document.getElementById("mentorList");
  list.innerHTML = "";

  mentors
    .filter(m => m.skill === skill)
    .forEach(m => {
      list.innerHTML += `
        <div class="card">
          <h3>${m.name}</h3>
          <p>Experience: ${m.experience}</p>
          <p>Price: ${m.price}</p>
          <button onclick="bookMentor('${m.name}')">Book Mentor</button>
        </div>
      `;
    });
}



function bookMentor(name) {
  const mentor = mentors.find(m => m.name === name);

  localStorage.setItem("selectedMentor", JSON.stringify(mentor));
  window.location.href = "register.html";
}


function confirmBooking(event) {
  event.preventDefault();

  const userName = document.getElementById("name").value;
  const gmail = document.getElementById("gmail").value;
  const mentor = JSON.parse(localStorage.getItem("selectedMentor"));

  const booking = {
    user: userName,
    gmail: gmail,
    mentor: mentor.name,
    mentorContact: mentor.contact,
    payment: "Cash"
  };

  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
  bookings.push(booking);
  localStorage.setItem("bookings", JSON.stringify(bookings));

  alert(
    `Booking Confirmed!\n\n` +
    `Mentor: ${mentor.name}\n` +
    `Contact Number: ${mentor.contact}\n\n` +
    `Booking details have been sent to ${gmail}.`
  );

  window.location.href = "index.html";
  let price = parseInt(mentor.price.replace(/\D/g, ""));

// Discount logic (Q6)
if (price > 1000) {
  price = price - (price * 0.10);
  alert("Woohoo! 🎉 10% discount added.");
}

alert("Final Price to Pay: Rs. " + price);

}


function submitFeedback(event) {
  event.preventDefault();

  const email = document.getElementById("email").value;
  const contact = document.getElementById("contact").value;

  // Email validation
  if (!email.includes("@") || !email.includes(".")) {
    alert("Please enter a valid email address");
    return;
  }

  // Mobile number validation
  if (contact.length !== 10 || isNaN(contact)) {
    alert("Please enter a valid 10-digit mobile number");
    return;
  }

  const feedback = {
    name: document.getElementById("fname").value,
    email: email,
    contact: contact,
    message: document.getElementById("message").value,
    date: new Date().toLocaleString()
  };

  let feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];
  feedbacks.push(feedback);
  localStorage.setItem("feedbacks", JSON.stringify(feedbacks));

  alert("Thank you for your feedback!");
  event.target.reset();
}


function loadFeedbackWall() {
  const feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];
  const wall = document.getElementById("feedbackWall");

  if (feedbacks.length === 0) {
    wall.innerHTML = "<p>No feedback available.</p>";
    return;
  }

  wall.innerHTML = "";

  feedbacks.forEach((f, index) => {
    wall.innerHTML += `
      <div class="card">
        <h3>${f.name}</h3>
        <p><strong>Email:</strong> ${f.email}</p>
        <p><strong>Contact:</strong> ${f.contact}</p>
        <p>"${f.message}"</p>
        <small>${f.date}</small><br><br>
        <button onclick="deleteFeedback(${index})">Delete</button>
      </div>
    `;
  });
}

function deleteFeedback(index) {
  let feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];

  if (confirm("Are you sure you want to delete this feedback?")) {
    feedbacks.splice(index, 1); // remove selected feedback
    localStorage.setItem("feedbacks", JSON.stringify(feedbacks));
    loadFeedbackWall(); // refresh wall
  }
}
function clearAllFeedback() {
  if (confirm("This will delete ALL feedback. Continue?")) {
    localStorage.removeItem("feedbacks");
    loadFeedbackWall();
  }
  
}


function clearFeedbackForm() {
  document.getElementById("fname").value = "";
  document.getElementById("email").value = "";
  document.getElementById("contact").value = "";
  document.getElementById("message").value = "";

  alert("Thank you! The form has been cleared.");
}



// Q5: About Us
function toggleAboutUs() {
  const about = document.getElementById("aboutUsSection");
  about.hidden = !about.hidden;
}


// Q8: Offer
function showOffer() {
  document.getElementById("offerSection").hidden = false;
}

function hideOffer() {
  document.getElementById("offerSection").hidden = true;
}
