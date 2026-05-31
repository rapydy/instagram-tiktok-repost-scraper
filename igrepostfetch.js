(async () => {
    const profileName = document.querySelector('header h2')?.innerText || "instagram_hesabi";
    const today = new Date().toLocaleDateString('tr-TR');
    
    console.log(`%c [Başlatıldı] Hesap: ${profileName}`, "color: #00ff00; font-weight: bold;");
    document.body.style.zoom = "150%";
    
    const allLinks = new Set();
    let noNewContentCount = 0;

    const scrollAndCollect = async () => {
        while (noNewContentCount < 5) {
            // AĞIR SORGULAMA: Sayfadaki tüm linkleri tara, sadece /reel/ içerenleri al
            const allAnchors = document.querySelectorAll('a');
            let foundInThisBatch = 0;

            allAnchors.forEach(a => {
                const href = a.getAttribute('href');
                // Hem /reel/ kontrolü yap hem de null olmadığından emin ol
                if (href && (href.includes('/reel/') || href.includes('/p/'))) {
                    const fullLink = 'https://www.instagram.com' + href;
                    if (!allLinks.has(fullLink)) {
                        allLinks.add(fullLink);
                        foundInThisBatch++;
                    }
                }
            });

            // Ekranın en altına inmek için daha güçlü bir tetikleyici
            window.scrollTo(0, document.body.scrollHeight);

            if (foundInThisBatch > 0) {
                console.log(`%c [+] Yeni bulundu: ${foundInThisBatch} | Toplam: ${allLinks.size}`, "color: #00bfff;");
                noNewContentCount = 0;
            } else {
                noNewContentCount++;
                console.warn(`%c [!] Yeni içerik yok... (${noNewContentCount}/5)`, "color: #ffa500;");
            }
            
            await new Promise(resolve => setTimeout(resolve, 3000));
        }
    };

    await scrollAndCollect();

    const headerText = `İG HESABI : ${profileName}\nTARAMA TARİHİ : ${today}\n----------------------------------\n\n`;
    const fileContent = headerText + Array.from(allLinks).join('\n');
    
    const blob = new Blob([fileContent], {type: 'text/plain'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${profileName}_repostlar_${today.replace(/\./g, '-')}.txt`;
    a.click();
    
    document.body.style.zoom = "100%";
    alert(`İşlem tamamlandı! Toplam ${allLinks.size} video bulundu.`);
})();