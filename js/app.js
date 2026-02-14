let userName = "";

// Page navigation
function goToPage(page) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById("page" + page).classList.add("active");
}

// Save name
function saveName() {
  const input = document.getElementById("nameInput").value.trim();
  if (!input) return alert("Please enter your name!");
  userName = input;
  document.getElementById("questionText").innerText = `${userName}, will you be my Valentine?🧸❤️`;
  goToPage(3);
}

// YES button
function yesClicked() {
  goToPage(4);
}

// Love letter modal
function openLoveLetter() {
  document.getElementById("loveModal").style.display = "flex";
}
function closeLoveLetter() {
  document.getElementById("loveModal").style.display = "none";
}

// Photo modal
function openPhotos() {
  document.getElementById("photoModal").style.display = "flex";
}
function closePhotos() {
  document.getElementById("photoModal").style.display = "none";
}

// DOM event listeners
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("continue1Btn").addEventListener("click", () => goToPage(2));
  document.getElementById("saveBtn").addEventListener("click", saveName);
  document.getElementById("yesBtn").addEventListener("click", yesClicked);
  document.getElementById("openGiftsBtn").addEventListener("click", () => goToPage(5));
  document.getElementById("loveBtn").addEventListener("click", openLoveLetter);
  document.getElementById("closeLoveBtn").addEventListener("click", closeLoveLetter);
  document.getElementById("photoBtn").addEventListener("click", openPhotos);
  document.getElementById("closePhotoBtn").addEventListener("click", closePhotos);

  // NO button moves randomly
  const noBtn = document.getElementById("noBtn");
  noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 200 - 100;
    noBtn.style.transform = `translate(${x}px, ${y}px)`;
  });
});
