// 1. Block klassini yaratish (index, timestamp, data, hash, previousHash, nonce)
class Block {
    constructor(index, timestamp, data, previousHash = '') {
        this.index = index;
        this.timestamp = timestamp;
        this.data = data;
        this.previousHash = previousHash;
        this.nonce = 0; // Murakkablik (Mining) uchun kalit raqam
        this.hash = this.calculateHash();
    }

    // Hash hisoblash funksiyasi (SHA-256)
    // HTML fayli orqali ulab olingan CryptoJS kutubxonasidan foydalanadi
    calculateHash() {
        return CryptoJS.SHA256(
            this.index + 
            this.previousHash + 
            this.timestamp + 
            JSON.stringify(this.data) + 
            this.nonce
        ).toString();
    }

    // Proof-of-Work (Oddiy Mining - qazish jarayoni)
    // `difficulty` (murakkablik) nechaga teng bo'lsa, shuncha dona "0" bilan boshlanadigan hash topilmaguncha tsikl aylanadi.
    mineBlock(difficulty) {
        let target = Array(difficulty + 1).join("0");
        
        while (this.hash.substring(0, difficulty) !== target) {
            this.nonce++;
            this.hash = this.calculateHash();
        }
        
        console.log(`[MINED] Blok qazib olindi (Uning hashi): ${this.hash}`);
    }
}

// 2. Blockchain klassini tashkil qilish (Zanjir)
class Blockchain {
    constructor() {
        // Blockchain massivini tashkil qilish va uning eng boshiga Genesis blokni joylash
        this.chain = [this.createGenesisBlock()];
        this.difficulty = 3; // Mining murakkabligi (0 larsiz blok qabul qilinmaydi)
    }

    // Genesis blokni yaratish
    createGenesisBlock() {
        return new Block(0, "01/01/2026", "Genesis Block (Eng birinchi ta'sischi blok)", "0");
    }

    // Eng oxirgi blokni qidirib olish
    getLatestBlock() {
        return this.chain[this.chain.length - 1];
    }

    // Yangi blok qo'shish funksiyasi
    addBlock(newBlock) {
        // Har bir blokni oldingi blok bilan bog'lang (previousHash)
        newBlock.previousHash = this.getLatestBlock().hash;
        
        // Blokni shunchaki saqlab qo'ymasdan avval "Mine" (qazish) qilamiz (Proof of Work)
        newBlock.mineBlock(this.difficulty);
        
        // Zanjirga qo'shamiz
        this.chain.push(newBlock);
    }

    // Zanjir validatsiya (haqiqiyligini tekshirish) funksiyasi
    isChainValid() {
        // 0-blok (Genesis) maxsus bo'lgani uchun indeks 1 dan boshlab tekshiramiz
        for (let i = 1; i < this.chain.length; i++) {
            const currentBlock = this.chain[i];
            const previousBlock = this.chain[i - 1];

            // 1. Blokdagi ma'lumot rostdan daxlsizmi (Hozirgi hash qayta hisoblagandagi hash bilan bir xilmi?)
            if (currentBlock.hash !== currentBlock.calculateHash()) {
                return false;
            }

            // 2. Ketma-ketlik buzilmaganmi (Hozirgi blokdagi 'previousHash' haqiqatdan ham o'tgan blokning hashimit?)
            if (currentBlock.previousHash !== previousBlock.hash) {
                return false;
            }
        }
        return true;
    }
}

// ==========================================
// TEST VA DEMONSTRATSIYA DASTURI
// ==========================================

function runBlockchainDemo() {
    console.log("🚀 Custom Blockchain initsializatsiya qilinmoqda...\n");
    let myCoin = new Blockchain();

    console.log("📦 1-blok qo'shilmoqda (Mining jarayoni kutilmoqda)...");
    myCoin.addBlock(new Block(1, "15/04/2026", { amout: 100, sender: "Ali", receiver: "Vali" }));

    console.log("📦 2-blok qo'shilmoqda (Mining jarayoni kutilmoqda)...");
    myCoin.addBlock(new Block(2, "16/04/2026", { amout: 50, sender: "Gani", receiver: "Ali" }));

    console.log("\n=================================");
    // Konsolda bloklar ro'yxatini chiqaruvchi dastur:
    console.log("📜 Zanjirning barcha bloklari ro'yxati:", JSON.stringify(myCoin, null, 4));
    console.log("=================================\n");

    console.log("🔍 Zanjirning holati haqiqiymi? (Validatsiya tekshiring): " + myCoin.isChainValid());

    // Ma'lumot o'zgarsa zanjir buzilishini tekshiramiz
    console.log("\n⚠️ Diqqat! Hacker tizimga buzib kirib 1-blokdagi qiymatni o'zgartirdi! (amount ni 100 dan 500 ga)");
    myCoin.chain[1].data = { amout: 500, sender: "Ali", receiver: "Vali" };
    
    // Yoki parolini (hashni) ham yangshartirishga harakat qildi deylik
    myCoin.chain[1].hash = myCoin.chain[1].calculateHash();

    console.log("🔍 Endi zanjirning holati haqiqiymi? (Buzilishini tekshirish): " + myCoin.isChainValid());
    console.log("❌ Zanjir xavfsizlik cheklovlariga javob bermadi va ishlashdan to'xtadi!");
    
    return {
        chain: myCoin,
        message: "Demo yakunlandi. Console ga qarang!"
    };
}
