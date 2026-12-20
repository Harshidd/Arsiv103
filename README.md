# Arşiv 103 | Cumhuriyet Arşivi

**Bursa Borsa İstanbul Anadolu Lisesi – Tarih ve Kültürel Miras Kulübü** çalışması.

1920–2026 dönemini konu alan etkileşimli Cumhuriyet sergisi; 105 arşiv kaydı, 48 dün/bugün karşılaştırması ve 7 dk 51 sn kalkınma odaklı belgesel. Fotoğrafların ayrıntılı kaynak ve lisans bilgileri arşiv kayıtlarının içindeki açılır bölümde bulunur. Görseller ve belgesel yerel dosyalardan sunulur.

## Vercel

1. Vercel'de Add New → Project → bu GitHub deposunu seç.
2. Root Directory: depo kökü; Framework Preset: Other.
3. Build Command ve Install Command boş; Output Directory: public (vercel.json içinde hazır).
4. Deploy.

## Yerel çalıştırma

`python -m http.server 8000 --directory public`

Tarayıcıda http://localhost:8000 adresinden aç. Belgesel, parçalara ayrılmış Full HD filmden oynatılır; dosyaları doğrudan açmak yerine HTTP sunucusu kullan.

## Dosyalar

- `public/index.html`: gezinilebilir sergi
- `public/belgesel.html`: salon gösterimi
- `public/archive-data.js`: arşiv verileri, kaynaklar ve lisanslar
- `public/archive-summaries.js`: kısa sergi açıklamaları
- `public/media/`: tarihi ve güncel görseller, arşiv ses/video kayıtları
- `public/film-v2/`: belgeselin segmentleri ve çalma listesi
- `public/Kronoloji_ve_Kaynaklar_2026.pdf`: tarihsel kaynakça

Üçüncü taraf arşiv görselleri ve videoları için ilgili kayıtlardaki kaynak ve lisans koşulları geçerlidir; bütün medyaya tek bir genel lisans verilmez.


Belgeselin müzikleri: [Inbound](https://www.scottbuckley.com.au/library/inbound/) ve [Bring Me The Sky](https://www.scottbuckley.com.au/library/bring-me-the-sky/), Scott Buckley, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Ses düzeyi ve geçişler kurguda düzenlenmiştir.
