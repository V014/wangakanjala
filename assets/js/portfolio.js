const filterButtons = document.querySelectorAll("[data-filter]");
const projectCards = document.querySelectorAll(".project-card");
const resultsCount = document.querySelector(".results-count");

if (filterButtons.length && projectCards.length && resultsCount) {
    const filterProjects = (category) => {
        let visibleCount = 0;

        projectCards.forEach((card) => {
            const isVisible = category === "all" || card.dataset.category === category;
            card.hidden = !isVisible;
            visibleCount += Number(isVisible);
        });

        filterButtons.forEach((button) => {
            const isActive = button.dataset.filter === category;
            button.classList.toggle("is-active", isActive);
            button.setAttribute("aria-pressed", String(isActive));
        });

        resultsCount.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? "project" : "projects"}`;
    };

    const requestedCategory = new URLSearchParams(window.location.search).get("category");
    const initialButton = Array.from(filterButtons).find((button) => button.dataset.filter === requestedCategory);
    filterProjects(initialButton ? initialButton.dataset.filter : "all");

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => filterProjects(button.dataset.filter));
    });
}

document.querySelectorAll("#year").forEach((year) => {
    year.textContent = new Date().getFullYear();
});
