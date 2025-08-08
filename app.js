function showMenu() {
  var hamburger = document.querySelector(".hamburger");
  var mobile_menu = document.querySelector(".mobile-menu");

  hamburger.style.display = "none";
  mobile_menu.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeMenu() {
  var mobile_menu = document.querySelector(".mobile-menu");
  var hamburger = document.querySelector(".hamburger");
 

  mobile_menu.classList.add("hidden");
  hamburger.style.display = "block";
  document.body.style.overflow = "auto";
  
}

function handleResize() {
  var width = window.innerWidth;
  var mobile_menu = document.querySelector(".mobile-menu");
  var hamburger = document.querySelector(".hamburger");


  if (width > 768) {
    hamburger.style.display = "none";
    mobile_menu.classList.add("hidden");
    document.body.style.overflow = "auto";
  }else{
    hamburger.style.display = "block"
  }
}
window.onload = function(){
  handleResize()
}
window.onresize = function(){
  handleResize()
}

function scrollToHome() {
  var home = document.getElementById("home");

  if (home) {
    home.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
function scrollToAbout() {
  var about = document.getElementById("about");

  if (about) {
    about.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
function scrollToEducation() {
  var education = document.getElementById("education");

  if (education) {
    education.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
function scrollToProjects() {
  var projects = document.getElementById("projects");

  if (projects) {
    projects.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
function scrollToContact() {
  var contact = document.getElementById("contact");

  if (contact) {
    contact.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function toggleSkills(id){
  const skillBox = document.getElementById(id)
  console.log(skillBox);
  skillBox.classList.toggle("hidden-skills")
}
