(async () => {
    // 1. Hesap ismini TikTok'un sayfa başlığından veya kullanıcı adından çek
    // TikTok profil sayfalarında genellikle "window.location.pathname" bize @kullaniciAdini verir
    const pathParts = window.location.pathname.split('/');
    const profileName = pathParts[1] || "tiktok_hesabi";
    const today = new Date().toLocaleDateString('tr-TR');
    
    console.log(`%c [Başlatıldı] Hesap: ${profileName}`, "color: #00ff00; font-weight: bold;");
    
    document.body.style.zoom = "120%";
    const allLinks = new Set();
    let noNewContentCount = 0;
    let lastLinkCount = 0;

    const scrollAndCollect = async () => {
        // 8 deneme boyunca yeni içerik gelmezse taramayı durdur
        while (noNewContentCount < 8) {
            const allAnchors = document.querySelectorAll('a');
            let foundInThisBatch = 0;

            allAnchors.forEach(a => {
                const href = a.getAttribute('href');
                // Video linklerini yakala
                if (href && href.includes('/video/')) {
                    const fullUrl = href.startsWith('http') ? href : 'https://www.tiktok.com' + href;
                    if (!allLinks.has(fullUrl)) {
                        allLinks.add(fullUrl);
                        foundInThisBatch++;
                    }
                }
            });

            window.scrollBy(0, 1000); 

            if (foundInThisBatch > 0) {
                console.log(`%c [+] Yeni video: ${foundInThisBatch} | Toplam: ${allLinks.size}`, "color: #00bfff;");
                lastLinkCount = allLinks.size;
                noNewContentCount = 0;
            } else {
                noNewContentCount++;
                console.warn(`%c [!] Yeni video yok... (${noNewContentCount}/8)`, "color: #ffa500;");
            }
            
            await new Promise(resolve => setTimeout(resolve, 2500));
        }
    };

    await scrollAndCollect();

    // 2. TXT içeriğini hazırla
    const headerText = `TİKTOK HESABI : ${profileName}\nTARAMA TARİHİ : ${today}\n----------------------------------\n\n`;
    const fileContent = headerText + Array.from(allLinks).join('\n');
    
    // 3. İndir
    const blob = new Blob([fileContent], {type: 'text/plain'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${profileName}_videolari_${today.replace(/\./g, '-')}.txt`;
    a.click();
    
    document.body.style.zoom = "100%";
    alert(`İşlem tamamlandı! Toplam ${allLinks.size} video bulundu.`);
})();