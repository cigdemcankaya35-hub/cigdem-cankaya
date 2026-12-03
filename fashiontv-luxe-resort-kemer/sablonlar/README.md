# Instagram Görsel Şablonları: FashionTV Luxe Resort Kemer

`onizleme.png` tüm şablonları tek sayfada gösterir. Hazır PNG'ler `png/` klasöründe.

| # | Dosya | Boyut | Kullanım (içerik planındaki karşılığı) |
|---|---|---|---|
| 01 | carousel-kapak-48-hours | 1080×1350 | "48 Hours in Kemer" carousel kapağı |
| 02 | carousel-ic-sayfa-zaman | 1080×1350 | Carousel iç sayfası (saat + yer + kısa metin) |
| 03 | carousel-cta | 1080×1350 | Carousel son sayfası: kaydet / etiketle / link in bio |
| 04 | editoryal-tek-gorsel | 1080×1350 | "Dress code: confidence." tek görsel |
| 05 | faces-of-ftv | 1080×1350 | "Meet the Chef" ve diğer ekip tanıtımları |
| 06 | 2027-collection-kapak | 1080×1350 | Erken rezervasyon carousel kapağı |
| 07 | 2027-collection-look | 1080×1350 | Oda tipi "Look 01, 02…" sayfaları |
| 08 | liste-kisin-neden-kemer | 1080×1350 | Tipografik liste carousel'i |
| 09 | reel-kapak-off-season | 1080×1920 | Reel kapağı (yazı, profil ızgarasında görünen orta alanda) |
| 10 | story-anket | 1080×1920 | "Deniz mi, havuz mu?" anket story'si |
| 11 | story-yilbasi-geri-sayim | 1080×1920 | Yılbaşı galası geri sayım story'si |
| 12 | story-ugc-repost | 1080×1920 | #MyFTVRunway misafir paylaşımı çerçevesi |
| 14 | reel-kapak-spa-asmr | 1080×1920 | "Reset, in style." spa reel kapağı |
| 15 | reel-kapak-ftv-gold | 1080×1920 | FTV Gold kokteyl reel kapağı (açık zemin) |
| 16 | reel-kapak-robe-to-runway | 1080×1920 | Yılbaşı "From robe to runway" reel kapağı |
| 13 | highlight-01…08 | 1080×1920 | Öne çıkanlar kapakları: Rooms, Taste, Spa, Night, Kemer, Runway, Offers, Reviews |

## Profil ızgarası taslağı (Aralık 2026)
`izgara-taslak.png` profilin nasıl görüneceğini, `izgara-plan.png` ise her karenin sıra numarası, tarihi ve içerik türüyle aynı görünümü gösterir.
Kaynak: `izgara.html` (sıra ve tarihler dosyanın içindeki `posts` listesinde; `izgara.html#plan` ile açınca notlar görünür).

| Sıra | Tarih | Paylaşım | Zemin |
|---|---|---|---|
| 1 | 1 Ara Sal | The Off-Season Edit (reel) | Yeşil, fotoğraf |
| 2 | 3 Ara Per | 48 Hours in Kemer (carousel) | Gün batımı, fotoğraf |
| 3 | 5 Ara Cmt | Black & Gold (tek görsel) | Siyah |
| 4 | 8 Ara Sal | Meet the Chef (reel) | Altın |
| 5 | 10 Ara Per | Spa ASMR (reel) | Yeşil |
| 6 | 14 Ara Pzt | Kışın neden Kemer? (carousel) | Mavi, tipografik |
| 7 | 18 Ara Cum | FTV Gold (reel) | Fildişi (açık) |
| 8 | 22 Ara Sal | From robe to runway (reel) | Siyah, gece |
| 9 | 28 Ara Pzt | The 2027 Collection (carousel) | Siyah + altın |

**Izgara kuralları:**
- Yan yana iki aynı tonda kare yok. Koyu, fotoğraflı ve açık kareler sırayla dizilir.
- Her satırda en az bir fotoğraflı kare ve bir tipografik kare bulunur.
- Instagram profil ızgarası kareleri **3:4** gösterir. 4:5 gönderilerin kenarlarından biraz, 9:16 reel kapaklarının üstünden ve altından kırpılır. Önemli yazıları ortada tut.
- Planı değiştirirsen sıralamayı önce `izgara.html` içinde deneyip görüntüyü kontrol et.

## Nasıl düzenlenir?
- **Canva / Figma:** PNG'yi arka plan olarak koyup kesikli çizgili "FOTOĞRAF" alanına gerçek fotoğrafı yerleştir.
  Yazı tipleri: başlıklar **Bodoni Moda**, metinler **Jost** (ikisi de Canva ve Google Fonts'ta ücretsiz).
- **HTML ile:** `sablonlar.html` dosyasında metinleri değiştir; fotoğraf için ilgili `.photo` öğesine
  `style="--img:url('foto.jpg')"` ekle. Sonra `node render.js` ile `png/` klasörü yeniden üretilir.

## Renkler
Siyah `#0A0A0A` · Fildişi `#F4EFE6` · Şampanya altın `#C9A86A` · Açık altın `#E3CFA2` · Akdeniz mavisi `#0E4C6E` · Toros yeşili `#2F4A3A`

> "FASHIONTV" yazısı geçici bir yazı logosudur; yayından önce otelin resmi logosu ve FashionTV marka kuralları uygulanmalı.
> Yazı tipleri SIL Open Font License ile lisanslıdır.
