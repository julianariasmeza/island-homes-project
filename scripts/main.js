console.log("Island Homes Project Loaded");

document.addEventListener("DOMContentLoaded", () => {
  loadGallery();
});

async function loadGallery() {
  const grid = document.getElementById("gallery-grid");
  if (!grid) return;

  try {
    const response = await fetch("content/data/gallery.json");
    if (!response.ok) {
      throw new Error("Cannot load gallery.json");
    }

    const data = await response.json();
    const items = data.gallery || [];

    items.forEach(item => {
      const card = document.createElement("article");
      card.className = "gallery-card";

      const img = document.createElement("img");
      img.src = item.image;
      img.alt = item.title || "Island home";

      const title = document.createElement("h4");
      title.textContent = item.title || "Island Home";

      const desc = document.createElement("p");
      desc.textContent = item.description || "";

      card.appendChild(img);
      card.appendChild(title);
      card.appendChild(desc);

      grid.appendChild(card);
    });
  } catch (error) {
    console.error("Error loading gallery:", error);
    grid.innerHTML = "<p>Sorry, the gallery could not be loaded.</p>";
  }
}
