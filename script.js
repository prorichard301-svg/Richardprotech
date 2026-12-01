// TODO: put your WhatsApp number here, digits only with country code (e.g. 2348012345678)
var WHATSAPP = "234XXXXXXXXXX";

var yr = document.getElementById("yr");
if (yr) yr.textContent = new Date().getFullYear();

var nav = document.getElementById("nav"), menu = document.getElementById("menu");
menu.addEventListener("click", function () {
  var open = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", open);
});

var form = document.getElementById("form");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = function (id) { return document.getElementById(id).value.trim(); };
    var msg = document.getElementById("msg");
    if (!v("name") || !/^\S+@\S+\.\S+$/.test(v("email")) || !v("details")) {
      msg.textContent = "Please enter your name, a valid email and your project details.";
      return;
    }
    var text = "Hello Richard ProTech,\n\nName: " + v("name") + "\nEmail: " + v("email") +
      "\nService: " + v("service") + "\nBudget: " + v("budget") + "\n\nDetails: " + v("details");
    msg.textContent = "Opening WhatsApp...";
    window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(text), "_blank", "noopener");
  });
}
