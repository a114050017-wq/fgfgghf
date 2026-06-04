const budgetNotes = {
  vfx: "視覺特效是本片靈魂。高維空間的動態流形模擬決定市場競爭力，必須投入最高成本。",
  shoot: "拍攝成本聚焦實拍、動態捕捉與綠幕拍攝，讓演員表演能與後期空間效果精準銜接。",
  art: "美術與道具重點投入零號倉庫的物理實景，避免高概念科幻只停留在純綠幕質感。",
  marketing: "營銷與宣發可主打空間摺疊視覺奇觀、硬科幻理論核心與心理恐怖話題性。"
};

const note = document.querySelector("#budget-note");
const budgetButtons = document.querySelectorAll(".budget-item");

budgetButtons.forEach((button) => {
  button.addEventListener("click", () => {
    budgetButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    note.textContent = budgetNotes[button.dataset.budget];
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  { threshold: 0.16 }
);

document
  .querySelectorAll(".section, .director-section")
  .forEach((section) => observer.observe(section));
