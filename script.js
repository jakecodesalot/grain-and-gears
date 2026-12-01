// Grain & Gears - javascript

// 1. phone menu toggle
var menuBtn = document.getElementById("menu-btn");
var links = document.getElementById("links");
menuBtn.addEventListener("click", function () {
  links.classList.toggle("open");
});

// 2. blog filter buttons (only runs on blog page)
var filterBtns = document.querySelectorAll(".filters button");
var posts = document.querySelectorAll(".post");

filterBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    var topic = btn.getAttribute("data-topic");
    filterBtns.forEach(function (b) { b.classList.remove("active"); });
    btn.classList.add("active");

    posts.forEach(function (post) {
      if (topic === "all" || post.getAttribute("data-topic") === topic) {
        post.style.display = "block";
      } else {
        post.style.display = "none";
      }
    });
  });
});

// 3. contact form check (only runs on contact page)
var form = document.getElementById("contact-form");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var message = document.getElementById("message").value.trim();
    var msg = document.getElementById("form-msg");

    if (name === "" || email === "" || message === "") {
      msg.textContent = "Please fill out every box.";
      msg.style.color = "red";
    } else if (email.indexOf("@") === -1) {
      msg.textContent = "That email doesn't look right.";
      msg.style.color = "red";
    } else {
      msg.textContent = "Thanks " + name + "! Message sent (demo only, nothing actually gets sent).";
      msg.style.color = "green";
      form.reset();
    }
  });
}
