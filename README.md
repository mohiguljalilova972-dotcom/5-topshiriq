# NFT DApp - 4-Topshiriq

Ushbu qisqa hujjat butun NFT loyihasi qanday ishlashini tushuntiradi. Dastur foydalanuvchilarga to'g'ridan-to'g'ri Web3 dunyosi bilan ishlash, rasm havolasini kiritib haqiqiy blokcheynga moslashtirilgan "ArtGallery" NFT larini yaratish imkonini beradi.

## Loyiha Arxitekturasi
- **Smart Kontrakt (Backend):** Solidity tilida (`contracts/MyNFT.sol`) yozildi va u `ERC721URIStorage` standartlariga asoslanadi. `mintNFT` funksiyasi TokenID o'rnatib Foydalanuvchiga NFTni yozadi (mint qiladi).
- **Frontend Interfeys:** Vite + React.js asosida yaratilgan.
- **Wallet Integratsiya:** `Web3Modal` va `Ethers.js` ishlatilmoqda - bu foydalanuvchilarga `MetaMask`, `Coinbase Wallet` va yuzlab dApp browser hamyonlari orqali tizimga kirish imkonini ta'minlaydi. 
- **Tarmoq:** Sepolia Testnet

## Interfeys xossalari
Yangi qo'shilgan qulayliklar:
- Shishasimon va Tungi (Dark) rejimdagi ajoyib ko'rinish.
- Foydalanuvchi "Mint" qilayotganda ekranda jarayon kutish (`pending`), xato o'xshamay qolsa (`error`) yoki orqaga qaytishi va muvaffaqiyatli topshirilar qilinganligi (`success`) aniq qilib UX jihatidan statusli oynalar chiqariladi.
- Dastur onlayn Github Pages da turadi.

### Maxsus: Presentation (Slayd tayyorlab qo'yilgan)
Taqdimot uchun tayyorlangan materiallar loyihadagi `presentation.md` fayliga yozib chiqilgan. Undan foydalanib o'z ishingizni bemalol himoya eta olasiz.
