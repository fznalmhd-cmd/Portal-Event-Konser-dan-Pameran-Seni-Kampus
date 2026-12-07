// 1. Data Sumber Event
const dataEvent = [
    {
        id: "EVT001",
        kategori: "Konser",
        judul: "Senandung Malam Nusantara",
        tanggal: "15 Januari 2027",
        lokasi: "Istora Senayan, Jakarta",
        hargaMulai: 350000,
        sisaKuota: 45
    },
    {
        id: "EVT002",
        kategori: "Pameran Seni",
        judul: "Ruang & Waktu: Instalasi Kontemporer",
        tanggal: "20 Januari 2027",
        lokasi: "Galeri Nasional, Jakarta",
        hargaMulai: 75000,
        sisaKuota: 120
    },
    {
        id: "EVT003",
        kategori: "Talkshow",
        judul: "Masa Depan AI & Industri Kreatif",
        tanggal: "25 Januari 2027",
        lokasi: "Auditorium Universitas Indonesia, Depok",
        hargaMulai: 0,
        sisaKuota: 8
    },
    {
        id: "EVT004",
        kategori: "Konser",
        judul: "Indie Fest Vol. 4",
        tanggal: "02 Februari 2027",
        lokasi: "Lapangan PPI Pussenif, Bandung",
        hargaMulai: 150000,
        sisaKuota: 210
    },
    {
        id: "EVT005",
        kategori: "Pameran Seni",
        judul: "Jejak Warna Lampung",
        tanggal: "10 Februari 2027",
        lokasi: "Taman Budaya Lampung, Bandar Lampung",
        hargaMulai: 25000,
        sisaKuota: 60
    },
    {
        id: "EVT006",
        kategori: "Talkshow",
        judul: "Bincang Startup & Ekonomi Digital",
        tanggal: "14 Februari 2027",
        lokasi: "Co-Working Space Sudirman, Jakarta",
        hargaMulai: 50000,
        sisaKuota: 5
    }
];

// State aplikasi
let activeCategory = "Semua";
let searchQuery = "";

// Elemen DOM
const eventGrid = document.getElementById("event-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("search-input");

// Helper Format Rupiah
function formatRupiah(angka) {
    if (angka === 0) return "Gratis";
    return "Rp " + angka.toLocaleString("id-ID");
}

// 2. Fungsi Render Kartu ke Grid
function renderEvents() {
    // Filter berdasarkan kategori dan kata kunci pencarian
    const filteredEvents = dataEvent.filter(event => {
        const matchCategory = activeCategory === "Semua" || event.kategori === activeCategory;
        const matchSearch = event.judul.toLowerCase().includes(searchQuery.toLowerCase());
        return matchCategory && matchSearch;
    });

    // Kosongkan grid sebelum merender ulang
    eventGrid.innerHTML = "";

    // Tampilkan pesan jika tidak ada hasil
    if (filteredEvents.length === 0) {
        eventGrid.innerHTML = `
            <div class="empty-state">
                <h3>Acara tidak ditemukan</h3>
                <p>Coba ubah kata kunci pencarian atau pilih kategori lain.</p>
            </div>
        `;
        return;
    }

    // Buat elemen kartu untuk setiap event
    filteredEvents.forEach(event => {
        const isLowQuota = event.sisaKuota <= 10;
        
        const card = document.createElement("article");
        card.className = "event-card";
        card.innerHTML = `
            <div>
                <div class="card-header">
                    <span class="badge-category">${event.kategori}</span>
                    <span class="quota-badge ${isLowQuota ? 'low' : ''}">
                        Sisa kuota: ${event.sisaKuota}
                    </span>
                </div>
                <h2 class="event-title">${event.judul}</h2>
                <div class="event-meta">
                    <div>📅 <span>${event.tanggal}</span></div>
                    <div>📍 <span>${event.lokasi}</span></div>
                </div>
            </div>
            <div class="card-footer">
                <div class="price-info">
                    <span class="price-label">Harga mulai</span>
                    <span class="price-value">${formatRupiah(event.hargaMulai)}</span>
                </div>
                <a href="detail.html?id=${event.id}" class="btn-detail">
                    Lihat Jadwal & Detail
                </a>
            </div>
        `;
        eventGrid.appendChild(card);
    });
}

// 3. Event Listener Tombol Filter Kategori
filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        // Hapus kelas active dari semua tombol
        filterButtons.forEach(btn => btn.classList.remove("active"));
        // Tambahkan kelas active ke tombol yang diklik
        button.classList.add("active");
        
        // Perbarui state kategori & render ulang
        activeCategory = button.getAttribute("data-category");
        renderEvents();
    });
});

// 4. Event Listener Pencarian Real-Time
searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value.trim();
    renderEvents();
});

// Render pertama kali saat halaman dimuat
renderEvents();
