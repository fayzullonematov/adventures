const API_URL = "https://json-api.uz/api/project/tours/tours";

// API'dan ma'lumot olish
async function getTravels() {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("API dan ma'lumot olishda xatolik");
    return await res.json();
  } catch (err) {
    console.error(err);
    return { data: [] };
  }
}

// UI yangilash
async function updateUI() {
  const response = await getTravels();
  const travels = Array.isArray(response.data) ? response.data : [];

  const container = document.querySelector("#travel-container");
  container.innerHTML = "";

  travels.forEach((place) => {
    const imgSrc =
      place.img && place.img.trim() !== "" ? place.img : "./no-image.jpg";
    container.innerHTML += `
      <div class="card">
        <img src="${imgSrc}" alt="${place.title}">
        <h3>${place.title}</h3>
        <p>${place.desc}</p>
        <button class="delete-btn" data-id="${place.id}">O‘chirish</button>
      </div>
    `;
  });

  console.log("UI yangilandi. Jami kartalar:", travels.length);

  document.querySelectorAll(".delete-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      if (confirm("Haqiqatan ham o‘chirmoqchimisiz?")) {
        deleteTravel(id);
      }
    });
  });
}

// Yangi joy qo‘shish
document.querySelector("#travel-form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const img = document.querySelector("#img").value.trim();
  const title = document.querySelector("#title").value.trim();
  const desc = document.querySelector("#desc").value.trim();

  if (!title || !desc) {
    alert("Barcha maydonlarni to‘ldiring!");
    return;
  }

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ img, title, desc }),
    });

    if (!res.ok) throw new Error("Yangi joy qo‘shishda xatolik");

    console.log("Yangi joy qo‘shildi:", title);
    e.target.reset();
    updateUI();
  } catch (err) {
    console.error(err);
  }
});

// Joyni o‘chirish
async function deleteTravel(id) {
  try {
    const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("O‘chirishda xatolik");
    console.log(`ID ${id} bo‘lgan joy o‘chirildi`);
    updateUI();
  } catch (err) {
    console.error(err);
  }
}

updateUI();
