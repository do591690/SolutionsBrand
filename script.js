function toggleMenu() {
  document.getElementById("navMenu").classList.toggle("show");
}

// Simple search
document.getElementById("searchInput")?.addEventListener("keyup", function () {
  let q = this.value.toLowerCase();
  if (q.includes("print")) window.location.href = "services.html";
});

