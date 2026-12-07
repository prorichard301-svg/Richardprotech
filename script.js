var WHATSAPP = "2348168398356";

var yr = document.getElementById("yr");
if (yr) yr.textContent = new Date().getFullYear();

var nav = document.getElementById("nav"), menu = document.getElementById("menu");
menu.addEventListener("click", function () {
  var open = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", open);
});

// Builds the same WhatsApp message from the Contact page form and the chat widget
function bindForm(formId, prefix, msgId) {
  var form = document.getElementById(formId);
  if (!form) return;
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = function (id) { return document.getElementById(prefix + id).value.trim(); };
    var msg = document.getElementById(msgId);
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
bindForm("form", "", "msg");
bindForm("waForm", "wc-", "wc-msg");

// Chat widget open/close
var waBtn = document.getElementById("waBtn"), waPanel = document.getElementById("waPanel");
function waToggle(show) {
  waPanel.hidden = !show;
  waBtn.setAttribute("aria-expanded", show);
  if (show) document.getElementById("wc-name").focus(); else waBtn.focus();
}
waBtn.addEventListener("click", function () { waToggle(waPanel.hidden); });
document.getElementById("waClose").addEventListener("click", function () { waToggle(false); });
document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !waPanel.hidden) waToggle(false); });

// Services dropdown (touch and keyboard)
var sub = document.querySelector(".has-sub"), subBtn = document.querySelector(".sub-toggle");
if (sub && subBtn) {
  var closeSub = function () { sub.classList.remove("open"); subBtn.setAttribute("aria-expanded", "false"); };
  subBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    var o = sub.classList.toggle("open");
    subBtn.setAttribute("aria-expanded", o);
  });
  document.addEventListener("click", function (e) { if (!sub.contains(e.target)) closeSub(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeSub(); });
}
