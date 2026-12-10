const mobileContents = document.querySelector(".mobile-contents details");
const links = [...document.querySelectorAll(".desktop-contents nav a")];
const headings = links.map((link) => document.getElementById(link.hash.slice(1)));

mobileContents.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link) return;

  mobileContents.open = false;
  document.getElementById(link.hash.slice(1)).focus({ preventScroll: true });
});

let current = -1;
let scheduled = false;

function markCurrentChapter() {
  scheduled = false;
  let chapter = 0;

  for (let index = 1; index < headings.length; index++) {
    if (headings[index].getBoundingClientRect().top > 64) break;
    chapter = index;
  }

  if (chapter === current) return;
  links[current]?.removeAttribute("aria-current");
  links[chapter].setAttribute("aria-current", "location");
  current = chapter;
}

window.addEventListener("scroll", () => {
  if (scheduled) return;
  scheduled = true;
  window.requestAnimationFrame(markCurrentChapter);
}, { passive: true });

markCurrentChapter();
