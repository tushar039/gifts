const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");

// NO button bhaagta rahega
function moveNo() {
  const card = document.querySelector(".card");
  const maxX = card.clientWidth - noBtn.clientWidth;
  const maxY = card.clientHeight - noBtn.clientHeight;

  noBtn.style.left = Math.random() * maxX + "px";
  noBtn.style.top = Math.random() * maxY + "px";
}

// Laptop + Phone support
noBtn.addEventListener("mouseover", moveNo);
noBtn.addEventListener("touchstart", moveNo);

// YES click → next page
yesBtn.onclick = () => {
  window.location.href = "/yes.html";
};