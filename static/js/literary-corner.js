(() => {
  const els = {
    card: document.querySelector("#lc-card"),
    status: document.querySelector("#lc-status"),
    title: document.querySelector("#lc-book-title"),
    author: document.querySelector("#lc-book-author"),
    year: document.querySelector("#lc-book-year"),
    call: document.querySelector("#lc-book-call"),
    location: document.querySelector("#lc-book-location"),
    catalog: document.querySelector("#lc-catalog"),
    random: document.querySelector("#lc-random"),
    note: document.querySelector("#lc-note"),
  };

  let books = [];
  let currentIndex = -1;

  const pickRandom = () => {
    if (!books.length) return;
    let nextIndex = Math.floor(Math.random() * books.length);
    if (books.length > 1) {
      while (nextIndex === currentIndex) {
        nextIndex = Math.floor(Math.random() * books.length);
      }
    }
    currentIndex = nextIndex;
    render(books[currentIndex]);
  };

  const render = (book) => {
    els.card.classList.remove("is-changing");
    // Restart the small entrance animation on every pick.
    void els.card.offsetWidth;
    els.card.classList.add("is-changing");
    els.status.textContent = "Tersedia saat data dicek";
    els.title.textContent = book.title;
    els.author.textContent = `oleh ${book.author}`;
    els.year.textContent = book.year || "—";
    els.call.textContent = book.callNumber || "Lihat di katalog";
    els.location.textContent =
      book.location || "Cek lokasi eksemplar tersedia di halaman katalog.";
    els.catalog.href = book.catalogUrl;
    els.random.textContent = "Acak lagi";
  };

  const fail = () => {
    els.status.textContent = "Data belum bisa dimuat";
    els.title.textContent = "Rak digitalnya lagi terkunci.";
    els.author.textContent = "Coba buka katalog perpustakaan langsung ya, FINters.";
    els.random.disabled = true;
  };

  fetch("/data/literary-corner/novels.json", { cache: "no-cache" })
    .then((response) => {
      if (!response.ok) throw new Error("Data rekomendasi tidak ditemukan");
      return response.json();
    })
    .then((data) => {
      books = (data.books || []).filter((book) => book.available);
      if (!books.length) throw new Error("Belum ada novel tersedia");
      if (data.checkedAt) {
        els.note.textContent = `Data dicek pada ${data.checkedAt}. Status ketersediaan dapat berubah, jadi cek lagi halaman katalog sebelum datang ke perpustakaan.`;
      }
      pickRandom();
    })
    .catch(fail);

  els.random.addEventListener("click", pickRandom);
})();
