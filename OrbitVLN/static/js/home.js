const video = document.querySelector('video');
const choices = document.querySelectorAll('.choices button');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

function playDemo() {
  // Native controls remain available if the browser blocks playback.
  video.play().catch(() => {});
}

if (!reducedMotion.matches) playDemo();
choices.forEach(button => {
  button.addEventListener('click', () => {
    if (button.getAttribute('aria-pressed') === 'false') {
      choices.forEach(item => item.setAttribute('aria-pressed', item === button));
      video.src = 'static/videos/' + button.dataset.file;
      video.setAttribute('aria-label', 'Unitree ' + button.textContent);
    }
    playDemo();
  });
});

const links = [...document.querySelectorAll('.links a')];
const sections = links.map(link => document.querySelector(link.hash));
function highlightSection() {
  const bottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  let active = 0;
  sections.forEach((section, index) => {
    if (bottom || section.getBoundingClientRect().top <= 110) active = index;
  });
  links.forEach((link, index) => {
    if (index === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', highlightSection, { passive: true });
window.addEventListener('resize', highlightSection);
highlightSection();

const viewer = document.querySelector('dialog');
const enlarged = viewer.querySelector('img');
document.querySelectorAll('.zoom').forEach(button => {
  button.addEventListener('click', () => {
    const image = button.querySelector('img');
    enlarged.src = image.src;
    enlarged.alt = image.alt;
    enlarged.style.width = Math.max(image.naturalWidth, Math.min(innerWidth * .94, 1300)) + 'px';
    viewer.showModal();
    viewer.scrollTo(0, 0);
  });
});
viewer.addEventListener('click', event => {
  if (event.target !== enlarged) viewer.close();
});

const copy = document.querySelector('#copy');
const citation = document.querySelector('code');
let reset;
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(citation.textContent);
    copy.textContent = 'Copied!';
  } catch {
    const selection = getSelection();
    selection.selectAllChildren(citation);
    if (document.execCommand('copy')) {
      selection.removeAllRanges();
      copy.textContent = 'Copied!';
    } else {
      copy.textContent = 'Select & copy';
    }
  }
  clearTimeout(reset);
  reset = setTimeout(() => { copy.textContent = 'Copy'; }, 2500);
});
