    const header = document.querySelector("header");
const navLinks = Array.from(document.querySelectorAll('nav a[href^="#"]'));
const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

const updateScrollState = () => {
    if (header) {
        header.classList.toggle("is-scrolled", window.scrollY > 10);
    }

    const headerOffset = header ? header.offsetHeight : 0;
    const scrollPosition = window.scrollY + headerOffset + 80;
    let currentSection = sections[0];

    sections.forEach((section) => {
        if (section.offsetTop <= scrollPosition) {
            currentSection = section;
        }
    });

    const isAtPageBottom =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    if (isAtPageBottom && sections.length > 0) {
        currentSection = sections[sections.length - 1];
    }

    navLinks.forEach((link) => {
        if (currentSection && link.getAttribute("href") === `#${currentSection.id}`) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }
    });
};

let scrollUpdatePending = false;

window.addEventListener(
    "scroll",
    () => {
        if (scrollUpdatePending) {
            return;
        }

        scrollUpdatePending = true;
        window.requestAnimationFrame(() => {
            updateScrollState();
            scrollUpdatePending = false;
        });
    },
    { passive: true }
);

window.addEventListener("resize", updateScrollState);
updateScrollState();

const revealTargets = document.querySelectorAll(
    ".welcome, .hmecontainer, #profile, #education > label, #education > article, #skills > label, #skills > ol, #projects > label, #projects > article, #about > label, #about > p, #contact > .contact, #contact > .endLabel, #contact > .end"
);
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !prefersReducedMotion) {
    revealTargets.forEach((element) => element.classList.add("reveal"));

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15 }
    );

    revealTargets.forEach((element) => {
        const siblings = Array.from(element.parentElement.children).filter((sibling) =>
            sibling.classList.contains("reveal")
        );
        element.style.setProperty("--reveal-delay", `${siblings.indexOf(element) * 80}ms`);
        revealObserver.observe(element);
    });
}
