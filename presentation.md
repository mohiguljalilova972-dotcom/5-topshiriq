````carousel
# Slayd 1: Loyihaga Kirish (ArtGallery NFT)
Assalomu alaykum! Bu taqdimotda biz **4-Topshiriq: "NFT yaratish va Web3 ga joylash"** platformamizni ko'rib chiqamiz.

**Maqsad:**
Foydalanuvchilarga qulay va xavfsiz muhitda o'z raqamli asarlarini yaratish (Mint) qilish platformasini tarqdim etish.

**Qo'llanilgan Texnologiyalar:**
- **Smart Kontrakt:** Solidity, ERC-721 (OpenZeppelin)
- **Frontend Interfeys:** React.js, Web3Modal, Ethers.js
- **Server/Deploy:** GitHub Actions orqali GitHub Pages

<!-- slide -->
# Slayd 2: Smart-Kontrakt Arxitekturasi

Kontraktimiz eng yangi `0.8.20` Solidity versiyasida yozilgan va `ERC721` ning eng mukammal andozalaridan tuzilgan.

**Asosiy Funksiyalar:**
- `mintNFT(recipient, tokenURI)`: Ushbu yadro funksiya yangi Token ID generatsiya qilib, blokcheyndagi aniq manzilga maxsus rasm URI i bilan bog'lab qo'yadi.
- `getTotalMinted()`: DApp oynasida jami qancha kolleksiya mualliflari qatnashganini ko'rsatib beruvchi maxsus hisoblagich.
- Faqatgina standart qoidalar saqlab qolinib, xavfsizlik (Ownable) bilan ta'minlangan.

<!-- slide -->
# Slayd 3: UI va UX (Interfeys qulayliklari)

Loyihaning foydalanuvchi interfeysi (UI) foydalanuvchilarni e'tiborini tortish uchun zamonaviy loyihalashtirilgan.

**UX Qulayliklar va Funksiyalar:**
- **Web3Modal Integratsiyasi:** Bir paytning o'zida yuzlab mashxur wallet (Coinbase, TrustWallet, MetaMask) larni bir oynaning o'zida muammosiz ulash.
- **Real Vaqt Monitoringi:** Tranzaksiya amalga oshayotganda yoki bekor qilinganda (`pending`, `error`, `success`) chiroyli popup oyna taymer bilan qo'shildi. Odamlar puli havoga ketmaganiga amin bo'lishadi!
- **Sifatli Dizayn:** Shishasimon va yarqiraydigan `Glassmorphism` estetikasi.

<!-- slide -->
# Slayd 4: Jonli Demo va Xulosa

Platformaga kirasiz, Rasm URL havolangizni qatorga kiritib, **"Hozir Mint Qilish"** ni bosasiz. 
Xuddi shu on MetaMask sizdan blokcheyn (Sepolia)da tranzaksiyaga imzo chekishingizni so'raydi. Ulanish yakunlangach, siz ham haqiqiy **NFT egasiga aylanasiz!** 🎨

*E'tiboringiz uchun rahmat! Savollarga doim ochiqman.*
````
