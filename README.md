# ozdmrysn.github.io

Yasin Özdemir'in kişisel sitesi: https://ozdmrysn.github.io

Tek sayfa, çerçeve yok: HTML, CSS ve JavaScript. Derleme adımı ya da bağımlılık yok; GitHub Pages `main` dalını olduğu gibi yayınlar.

## Bölümler

- **Çentik:** Sayfanın gezinmesi, islo. uygulamasının fikrinden. Menü, müzik, dil (TR/EN) ve tema burada.
- **Hakkımda:** Web, backend, macOS ve yapay zekâ başlıkları.
- **Seçili işler:** islo., Leadra, Talendra, Firmadra, Ferah, Bellek ve Guard Management. Leadra, Talendra ve Firmadra tek bölümde üç açılır panel hâlinde, gerçek ekran görüntüleriyle durur; öbürlerinin sayfa içinde çalışan bir önizlemesi var.
- **Şu sıralar:** GitHub'dan canlı okunan son beş haftalık takvim, en son çalışılan depolar ve islo.'nun son sürümleri.
- **İletişim**

## Dosyalar

| Dosya | Ne yapar |
|---|---|
| `index.html` | Sayfanın tamamı. Türkçe metinler burada durur. |
| `assets/site.css` | Bütün stiller; açık ve koyu tema değişkenleri en üstte. |
| `assets/islo-notch.css` | islo. önizlemesindeki çentik; ölçüler islo. deposundaki `docs/styles.css` dosyasından. |
| `assets/site.js` | Bölüm modülleri ve İngilizce metinler (`EN` sözlüğü). |
| `assets/music.js` | "Sabah Vapuru": Web Audio ile tarayıcıda üretilen fon müziği, ses dosyası yok. |
| `favicon.ico`, `assets/favicon.svg`, `assets/apple-touch-icon.png` | Site simgeleri. |
| `assets/img/` | Fotoğraf, uygulama simgeleri; Leadra, Talendra ve Firmadra logoları ile ekran görüntüleri (`-tel` ile bitenler telefon). |
| `Trello_Clone.html`, `script.js`, `style.css` | Eski bir deneme; sitede bağlantısı yok. |

## GitHub verisi

Sayfa, GitHub'ın açık API'sinden üç istek atar: islo. sürümleri, kullanıcının açık etkinlikleri ve depoları. Yanıtlar tarayıcı oturumunda yarım saat saklanır (`sessionStorage`), çünkü GitHub kimliksiz istekleri saatte 60 ile sınırlıyor.

Yanıt gelmezse sayfa yedek değerlerle çalışır: islo. sürüm bilgisi `index.html` içindeki `data-islo-latest` ve `data-islo-count` öğelerinden okunur. Yeni bir islo. sürümünde yalnızca bu iki değeri güncellemek yeterli.

## Yerelde çalıştırma

```bash
python3 -m http.server 4173
```

Sonra http://localhost:4173 adresini açın. Sayfayı dosyadan (`file://`) açmak yerine bir sunucuyla açın; GitHub istekleri ve yazı tipleri öyle düzgün çalışır.
