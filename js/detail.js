// js/detail.js

(function () {
  const FALLBACK_EVENTS = [
    {
      id: 1,
      judul: "Gema Kampus Night Festival",
      kategori: "Konser Musik",
      tanggal: "18 Juli 2026",
      lokasi: "Lapangan Utama Kampus",
      hargaRegular: 45000,
      hargaVip: 95000,
      poster: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=900&q=80",
      deskripsi:
        "Festival musik tahunan mahasiswa yang mempertemukan band indie kampus, musisi alternatif, dan instalasi cahaya panggung terbuka.",
      jadwal: [
        { waktu: "15:30 WIB", sesi: "Open Gate & Booth Komunitas", keterangan: "Penukaran tiket dan eksplorasi tenant kreatif mahasiswa." },
        { waktu: "16:30 WIB", sesi: "Pembukaan Resmi", keterangan: "Sambutan panitia dan penampilan pembuka UKM Seni." },
        { waktu: "18:15 WIB", sesi: "Sesi Band Kampus & Indie Showcase", keterangan: "Penampilan deretan band terpilih dari fakultas." },
        { waktu: "20:30 WIB", sesi: "Penampilan Guest Star", keterangan: "Pertunjukan utama di panggung utama." },
        { waktu: "22:00 WIB", sesi: "Penutupan Acara", keterangan: "Closing statement dan pengumuman agenda kampus berikutnya." }
      ],
      lineup: [
        {
          nama: "Nara & The Senja",
          peran: "Guest Star • Indie Pop / Alternative",
          jadwalTampil: "20:30 WIB",
          bio: "Grup musik asal kota pelajar dengan nuansa synth hangat dan lirik reflektif."
        },
        {
          nama: "Raka Pradipta",
          peran: "Pembicara Tamu • Musik & Industri Kreatif",
          jadwalTampil: "17:15 WIB",
          bio: "Produser independen yang berbagi cerita rilis mandiri dan produksi panggung."
        },
        {
          nama: "Sinta Wijaya",
          peran: "Kurator Seni Visual • Visual Stage & Lighting",
          jadwalTampil: "16:30 – 22:00 WIB",
          bio: "Merancang visual panggung dan tata cahaya adaptif sepanjang festival."
        }
      ]
    },
    {
      id: 2,
      judul: "Ruang Rupa: Pameran Seni Kontemporer",
      kategori: "Pameran Seni",
      tanggal: "25 Juli 2026",
      lokasi: "Galeri Seni Fakultas",
      hargaRegular: 25000,
      hargaVip: 60000,
      poster: "https://images.unsplash.com/photo-1536924940846-227afb31e2a5?auto=format&fit=crop&w=900&q=80",
      deskripsi:
        "Pameran karya lukis, patung, media baru, dan zine mahasiswa yang mengangkat isu ruang kota, memori, dan ekologi.",
      jadwal: [
        { waktu: "09:00 WIB", sesi: "Pembukaan Pameran", keterangan: "Seremoni pembukaan dan tur awal bersama kurator." },
        { waktu: "10:30 WIB", sesi: "Curatorial Walkthrough", keterangan: "Bedah gagasan karya utama di ruang pamer." },
        { waktu: "13:30 WIB", sesi: "Artist Talk & Diskusi Terbuka", keterangan: "Sesi tanya jawab bersama seniman muda dan pembicara." },
        { waktu: "16:30 WIB", sesi: "Penutupan Hari Pertama", keterangan: "Penutupan galeri dan dokumentasi pengunjung." }
      ],
      lineup: [
        {
          nama: "Dimas Baskoro",
          peran: "Kurator Seni • Seni Rupa Kontemporer",
          jadwalTampil: "10:30 WIB",
          bio: "Mengkurasi 34 karya mahasiswa dengan pendekatan naratif ruang publik."
        },
        {
          nama: "Aulia Rahma",
          peran: "Pembicara • Instalasi & Media Baru",
          jadwalTampil: "13:30 WIB",
          bio: "Seniman media interaktif yang meneliti hubungan suara dan ruang galeri."
        }
      ]
    }
  ];

  function formatRupiahSafe(amount) {
    if (typeof window.formatRupiah === "function") {
      return window.formatRupiah(amount);
    }
    const num = Number(amount) || 0;
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0
    }).format(num);
  }

  function getEventsList() {
    if (Array.isArray(window.EVENTS) && window.EVENTS.length > 0) {
      return window.EVENTS;
    }
    if (Array.isArray(window.events) && window.events.length > 0) {
      return window.events;
    }
    if (window.DATA_EVENT && Array.isArray(window.DATA_EVENT.events) && window.DATA_EVENT.events.length > 0) {
      return window.DATA_EVENT.events;
    }
    return FALLBACK_EVENTS;
  }

  function escapeHtml(text) {
    return String(text ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function normalizeEvent(raw, index) {
    const regular = Number(raw.hargaRegular ?? raw.harga_regular ?? raw.harga ?? 0);
    const vip = Number(raw.hargaVip ?? raw.harga_vip ?? (regular ? regular * 2 : 0));

    const jadwalRaw = Array.isArray(raw.jadwal)
      ? raw.jadwal
      : Array.isArray(raw.schedule)
      ? raw.schedule
      : Array.isArray(raw.rundown)
      ? raw.rundown
      : [];

    const jadwal = jadwalRaw.map((item, idx) => ({
      waktu: item.waktu ?? item.jam ?? item.time ?? `Sesi ${idx + 1}`,
      sesi: item.sesi ?? item.kegiatan ?? item.judul ?? item.title ?? "Rangkaian Acara",
      keterangan: item.keterangan ?? item.deskripsi ?? item.desc ?? ""
    }));

    const lineupRaw = Array.isArray(raw.lineup)
      ? raw.lineup
      : Array.isArray(raw.pembicara)
      ? raw.pembicara
      : Array.isArray(raw.penampil)
      ? raw.penampil
      : [];

    const lineup = lineupRaw.map((person, idx) => ({
      nama: person.nama ?? person.name ?? `Penampil ${idx + 1}`,
      peran: person.peran ?? person.role ?? person.genre ?? person.kategori ?? "Guest Star",
      jadwalTampil: person.jadwalTampil ?? person.jadwal_tampil ?? person.waktu ?? person.jam ?? "Sesuai Rundown",
      bio: person.bio ?? person.deskripsi ?? ""
    }));

    return {
      id: raw.id ?? index + 1,
      judul: raw.judul ?? raw.nama ?? raw.title ?? `Event #${index + 1}`,
      kategori: raw.kategori ?? raw.category ?? "Event Kampus",
      tanggal: raw.tanggal ?? raw.date ?? "Jadwal Menyusul",
      lokasi: raw.lokasi ?? raw.location ?? raw.tempat ?? "Kampus",
      hargaRegular: regular,
      hargaVip: vip,
      poster:
        raw.poster ??
        raw.gambar ??
        raw.image ??
        "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=900&q=80",
      deskripsi:
        raw.deskripsi ??
        raw.description ??
        "Detail lengkap acara tersedia pada rundown dan daftar penampil di bawah ini.",
      jadwal,
      lineup
    };
  }

  function resolveSelectedEvent(events) {
    const params = new URLSearchParams(window.location.search);
    const idParam = params.get("id");

    if (!idParam) {
      return { event: events[0], usedFallbackFirst: true, requestedId: null };
    }

    const found = events.find((ev) => String(ev.id) === String(idParam));
    if (found) {
      return { event: found, usedFallbackFirst: false, requestedId: idParam };
    }

    return { event: events[0], usedFallbackFirst: true, requestedId: idParam };
  }

  function renderSwitcher(events, activeId) {
    const switcherEl = document.getElementById("event-switcher");
    if (!switcherEl) return;

    switcherEl.innerHTML = events
      .map((ev) => {
        const isActive = String(ev.id) === String(activeId);
        const activeClasses = isActive
          ? "bg-lime-400 text-zinc-950 border-lime-400 font-bold"
          : "bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-lime-400";

        return `
          <a
            href="detail.html?id=${encodeURIComponent(ev.id)}"
            class="px-3 py-1.5 rounded-full text-xs border transition ${activeClasses}"
          >
            ${escapeHtml(ev.judul)}
          </a>
        `;
      })
      .join("");
  }

  function renderHero(event, meta) {
    document.title = `${event.judul} — PENTASKAMPUS`;

    const posterEl = document.getElementById("event-poster");
    const kategoriEl = document.getElementById("event-kategori");
    const tanggalEl = document.getElementById("event-tanggal");
    const lokasiEl = document.getElementById("event-lokasi");
    const judulEl = document.getElementById("event-judul");
    const deskripsiEl = document.getElementById("event-deskripsi");
    const hargaMulaiEl = document.getElementById("event-harga-mulai");
    const hargaDetailEl = document.getElementById("event-harga-detail");
    const btnPesanEl = document.getElementById("btn-pesan-tiket");

    if (posterEl) {
      posterEl.src = event.poster;
      posterEl.alt = `Poster ${event.judul}`;
      posterEl.onerror = function () {
        this.src = "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=900&q=80";
      };
    }

    if (kategoriEl) kategoriEl.textContent = event.kategori;
    if (tanggalEl) tanggalEl.textContent = `📅 ${event.tanggal}`;
    if (lokasiEl) lokasiEl.textContent = `📍 ${event.lokasi}`;
    if (judulEl) judulEl.textContent = event.judul;

    if (deskripsiEl) {
      let descText = event.deskripsi;
      if (meta.requestedId && meta.usedFallbackFirst) {
        descText += ` (ID "${meta.requestedId}" tidak ditemukan, menampilkan event pertama sebagai gantinya.)`;
      }
      deskripsiEl.textContent = descText;
    }

    const lowestPrice =
      event.hargaRegular > 0 && event.hargaVip > 0
        ? Math.min(event.hargaRegular, event.hargaVip)
        : Math.max(event.hargaRegular, event.hargaVip);

    if (hargaMulaiEl) {
      hargaMulaiEl.textContent = lowestPrice > 0 ? formatRupiahSafe(lowestPrice) : "Gratis / Info Panitia";
    }

    if (hargaDetailEl) {
      const parts = [];
      if (event.hargaRegular > 0) parts.push(`Regular: ${formatRupiahSafe(event.hargaRegular)}`);
      if (event.hargaVip > 0) parts.push(`VIP: ${formatRupiahSafe(event.hargaVip)}`);
      hargaDetailEl.textContent = parts.length > 0 ? parts.join(" • ") : "Tiket tersedia di halaman pemesanan";
    }

    if (btnPesanEl) {
      const ticketUrl = new URL("tiket.html", window.location.href);
      ticketUrl.searchParams.set("eventId", event.id);
      btnPesanEl.href = `tiket.html?eventId=${encodeURIComponent(event.id)}`;
    }
  }

  function renderTimeline(jadwal) {
    const timelineEl = document.getElementById("timeline-jadwal");
    if (!timelineEl) return;

    if (!Array.isArray(jadwal) || jadwal.length === 0) {
      timelineEl.innerHTML = `
        <li class="ms-6">
          <span class="absolute -start-2.5 flex h-5 w-5 items-center justify-center rounded-full bg-zinc-300 dark:bg-zinc-700 ring-4 ring-white dark:ring-zinc-900"></span>
          <p class="text-sm font-semibold">Jadwal acara sedang diperbarui</p>
          <p class="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Pantau terus informasi terbaru dari panitia.</p>
        </li>
      `;
      return;
    }

    timelineEl.innerHTML = jadwal
      .map((item, idx) => {
        const isFirstOrLast = idx === 0 || idx === jadwal.length - 1;
        const dotClass = isFirstOrLast
          ? "bg-lime-400 ring-4 ring-lime-400/20"
          : "bg-white dark:bg-zinc-900 border-2 border-lime-400";

        return `
          <li class="ms-6">
            <span class="absolute -start-[9px] mt-1.5 h-4 w-4 rounded-full ${dotClass}"></span>
            <time class="inline-block px-2.5 py-0.5 rounded-md text-xs font-bold bg-lime-400/15 text-lime-700 dark:text-lime-300">
              ${escapeHtml(item.waktu)}
            </time>
            <h3 class="font-bold text-base text-zinc-900 dark:text-zinc-100 mt-1.5">
              ${escapeHtml(item.sesi)}
            </h3>
            ${
              item.keterangan
                ? `<p class="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">${escapeHtml(item.keterangan)}</p>`
                : ""
            }
          </li>
        `;
      })
      .join("");
  }

  function renderLineup(lineup) {
    const lineupEl = document.getElementById("lineup-container");
    if (!lineupEl) return;

    if (!Array.isArray(lineup) || lineup.length === 0) {
      lineupEl.innerHTML = `
        <div class="sm:col-span-2 rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-700 p-6 text-center">
          <p class="text-sm font-semibold text-zinc-700 dark:text-zinc-300">Daftar penampil / pembicara segera diumumkan</p>
          <p class="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Nantikan pengumuman lineup resmi pada kanal PentasKampus.</p>
        </div>
      `;
      return;
    }

    lineupEl.innerHTML = lineup
      .map((person) => {
        const initial = escapeHtml(person.nama.trim().charAt(0).toUpperCase() || "P");

        return `
          <article class="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60 p-5 flex flex-col justify-between gap-4 hover:border-lime-400/70 transition">
            <div class="space-y-3">
              <div class="flex items-start justify-between gap-3">
                <div class="h-11 w-11 rounded-2xl bg-lime-400 text-zinc-950 font-display font-extrabold text-lg flex items-center justify-center shrink-0">
                  ${initial}
                </div>
                <span class="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-zinc-200/80 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                  🕒 ${escapeHtml(person.jadwalTampil)}
                </span>
              </div>

              <div>
                <h3 class="font-bold text-base text-zinc-900 dark:text-zinc-100">
                  ${escapeHtml(person.nama)}
                </h3>
                <p class="text-xs font-semibold text-lime-600 dark:text-lime-400 mt-0.5">
                  ${escapeHtml(person.peran)}
                </p>
              </div>

              ${
                person.bio
                  ? `<p class="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">${escapeHtml(person.bio)}</p>`
                  : ""
              }
            </div>
          </article>
        `;
      })
      .join("");
  }

  function initDetailPage() {
    const rawEvents = getEventsList();
    const events = rawEvents.map((ev, idx) => normalizeEvent(ev, idx));
    const { event, usedFallbackFirst, requestedId } = resolveSelectedEvent(events);

    renderSwitcher(events, event.id);
    renderHero(event, { usedFallbackFirst, requestedId });
    renderTimeline(event.jadwal);
    renderLineup(event.lineup);
  }

  document.addEventListener("DOMContentLoaded", initDetailPage);
})();
