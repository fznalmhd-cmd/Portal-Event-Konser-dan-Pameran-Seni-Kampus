 const listEl = document.getElementById('featured-events');

    function rupiah(val) {
      if (val === 0 || String(val).toLowerCase() === 'gratis') return 'Gratis';
      if (typeof val === 'number') return 'Rp ' + val.toLocaleString('id-ID');
      return val || '-';
    }

    function tampilkanFeatured() {
      if (!listEl || typeof dataEvent === 'undefined' || !Array.isArray(dataEvent)) return;

      const kategoriUtama = ['konser', 'pameran', 'talkshow'];
      const pilihan = [];

      kategoriUtama.forEach((kat) => {
        const ketemu = dataEvent.find(
          (item) =>
            !pilihan.includes(item) &&
            (item.kategori || '').toLowerCase().includes(kat)
        );
        if (ketemu) pilihan.push(ketemu);
      });

      for (const item of dataEvent) {
        if (pilihan.length === 3) break;
        if (!pilihan.includes(item)) pilihan.push(item);
      }
      
      const daftarLokasi = [...new Set(dataEvent.map((e) => e.lokasi).filter(Boolean))];
      if (daftarLokasi.length > 0) {
        document.getElementById('stat-lokasi').textContent = daftarLokasi.length + ' Lokasi';
        document.getElementById('stat-lokasi-desc').textContent = daftarLokasi.slice(0, 3).join(', ');
      }

      listEl.innerHTML = pilihan.map((ev, i) => {
        const id = ev.id ?? i + 1;
        const judul = ev.judul || ev.nama || 'Event Kampus';
        const kategori = ev.kategori || 'Event';
        const tanggal = ev.tanggal || ev.jadwal || '-';
        const lokasi = ev.lokasi || '-';
        const gambar = ev.gambar || ev.poster || '';
        const deskripsi = ev.deskripsi || '';

        return `
          <article class="rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 flex flex-col">
            <div class="relative aspect-[16/10] bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
              ${
                gambar
                  ? `<img src="${gambar}" alt="${judul}" class="w-full h-full object-cover">`
                  : `<div class="w-full h-full flex items-center justify-center text-xs font-bold uppercase text-zinc-500">${kategori}</div>`
              }
              <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold bg-zinc-950/80 text-lime-400">
                ${kategori}
              </span>
            </div>

            <div class="p-4 flex-1 flex flex-col">
              <p class="text-xs text-zinc-500 dark:text-zinc-400 mb-1.5">
                ${tanggal} · ${lokasi}
              </p>

              <h3 class="font-display font-bold text-base sm:text-lg leading-snug mb-2">
                <a href="detail.html?id=${id}" class="hover:text-lime-500 dark:hover:text-lime-400 transition">
                  ${judul}
                </a>
              </h3>

              <p class="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2 mb-4 flex-1">
                ${deskripsi}
              </p>

              <div class="pt-3 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
                <span class="text-sm font-bold">${rupiah(ev.harga)}</span>
                <a href="detail.html?id=${id}" class="px-3.5 py-1.5 rounded-full text-xs font-bold bg-zinc-950 text-white dark:bg-lime-400 dark:text-zinc-950 hover:opacity-90 transition">
                  Detail
                </a>
              </div>
            </div>
          </article>
        `;
      }).join('');
    }

    tampilkanFeatured();
