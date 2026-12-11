SEMA VOICE CASTING - NETLIFY PACKAGE

Isi folder:
- index.html
- netlify.toml
- netlify/functions/submit.js
- APPS_SCRIPT_PATCH.txt

LANGKAH:
1. Tambahkan fungsi doPost dari APPS_SCRIPT_PATCH.txt ke bagian PALING BAWAH Code.gs yang lama. Jangan hapus fungsi setup() atau submitTalent().
2. Save dan deploy Apps Script sebagai New version. Akses harus Anyone, Execute as Me.
3. Di Netlify, drop/upload folder sema-netlify (atau ZIP package ini) ke area "Drop file to deploy". Upload folder yang di dalamnya langsung ada index.html dan netlify.toml, bukan folder induk lain.
4. Setelah deploy selesai, buka URL Netlify yang diberikan.
5. Tes isi form, pilih bahasa, buka kategori, rekam pendek, Stop, Play, lalu Submit.

PENTING:
- Browser akan meminta izin mikrofon saat tombol Record ditekan. Pilih Allow.
- Rekaman dibatasi 3.5 MB per kategori agar upload melalui Netlify Function tidak melewati batas request.
- Maksimal tiga kategori; masing-masing dikirim satu per satu ke Apps Script.
- File audio dan biodata disimpan melalui fungsi submitTalent() yang sudah ada di Apps Script.
- Jangan bagikan link admin atau ubah akses folder Drive menjadi publik.
