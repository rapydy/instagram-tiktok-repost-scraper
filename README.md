# Social Media Link Extractor & Fetcher (Browser Console Scripts)

A collection of lightweight, efficient JavaScript snippets to automatically scroll, extract, and download video/post links from **Instagram** and **TikTok** profiles directly via your browser's developer console.

Bu depo, **Instagram** ve **TikTok** profillerindeki video ve gönderi linklerini tarayıcı konsolu üzerinden otomatik olarak kaydırarak toplayan ve `.txt` dosyası olarak indiren hafif ve etkili JavaScript kodlarını içerir.

---

## 🚀 Features / Özellikler

* **Automated Scrolling:** Automatically scrolls the page to trigger lazy-loading.
* **Smart Detection:** Filters only valid video and post links (`/reel/`, `/p/`, `/video/`).
* **Auto-Download:** Generates and downloads a organized `.txt` file with the profile name and current date when finished.
* **No Extensions Needed:** Runs completely in your browser without installing third-party tools.

* **Otomatik Kaydırma:** Sayfayı otomatik aşağı kaydırarak yeni içeriklerin yüklenmesini tetikler.
* **Akıllı Filtreleme:** Sadece geçerli video ve gönderi linklerini (`/reel/`, `/p/`, `/video/`) yakalar.
* **Otomatik İndirme:** İşlem bittiğinde hesap adı ve tarih bilgisini içeren düzenli bir `.txt` dosyası indirir.
* **Eklentisiz Kullanım:** Üçüncü parti yazılımlara gerek kalmadan tamamen tarayıcı içinde çalışır.

---

## 🛠️ How to Use / Nasıl Kullanılır?

### 1. For Instagram (`igrepostfetch.js`)
1. Open Instagram on your desktop browser and navigate to the target profile.
2. Open Developer Tools (`F12` or `Right-Click -> Inspect`) and switch to the **Console** tab.
3. Copy the entire code from `igrepostfetch.js`, paste it into the console, and press **Enter**.
4. The script will zoom in slightly for better tracking, scroll, collect links, and download them.

1. Masaüstü tarayıcınızdan Instagram'ı açın ve hedef profile gidin.
2. Geliştirici Araçları'nı açın (`F12` veya `Sağ Tık -> İncele`) ve **Console (Konsol)** sekmesine geçin.
3. `igrepostfetch.js` dosyasındaki kodun tamamını kopyalayıp konsola yapıştırın ve **Enter**'a basın.
4. Kod, sayfa akışını daha iyi yakalamak için hafifçe yakınlaşacak, linkleri toplayacak ve otomatik olarak indirecektir.

### 2. For TikTok (`tt_repost_fetch.js`)
1. Open TikTok on your desktop browser and go to the user's profile page.
2. Open Developer Tools (`F12`) and switch to the **Console** tab.
3. Copy the code from `tt_repost_fetch.js`, paste it, and press **Enter**.
4. The script will scroll through the feed and export the video URLs once no new content is detected.

1. Masaüstü tarayıcınızdan TikTok'u açın ve kullanıcının profil sayfasına gidin.
2. Geliştirici Araçları'nı (`F12`) açıp **Console** sekmesine gelin.
3. `tt_repost_fetch.js` içeriğini konsola yapıştırıp **Enter**'a basın.
4. Kod profil akışını tarayacak ve yeni video algılanmadığında tüm URL'leri dışa aktaracaktır.

---

## 📊 Output Format / Çıktı Formatı

The generated `.txt` file will look like this / İndirilen `.txt` dosyasının içeriği şu şekilde olacaktır:

```text
İG HESABI / TİKTOK HESABI : @username
TARAMA TARİHİ : 31.05.2026
----------------------------------

[https://www.instagram.com/reel/](https://www.instagram.com/reel/)...
[https://www.tiktok.com/@username/video/](https://www.tiktok.com/@username/video/)...
