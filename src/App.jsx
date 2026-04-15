import { useState, useEffect } from 'react'
import { useWeb3ModalProvider, useWeb3ModalAccount } from '@web3modal/ethers/react'
import { BrowserProvider, Contract } from 'ethers'
import { contractABI, contractAddress } from './abi'

function App() {
  const { address, isConnected } = useWeb3ModalAccount()
  const { walletProvider } = useWeb3ModalProvider()
  
  const [totalMinted, setTotalMinted] = useState(0)
  const [tokenURI, setTokenURI] = useState('')
  const [txStatus, setTxStatus] = useState({ type: '', message: '' }) 
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (txStatus.message) {
      const timer = setTimeout(() => {
        if (txStatus.type !== 'pending') {
          setTxStatus({ type: '', message: '' })
        }
      }, 7000);
      return () => clearTimeout(timer);
    }
  }, [txStatus]);

  async function getContract(readOnly = false) {
    if (!walletProvider) return null;
    const ethersProvider = new BrowserProvider(walletProvider)
    
    if (readOnly) {
      return new Contract(contractAddress, contractABI, ethersProvider)
    } else {
      const signer = await ethersProvider.getSigner()
      return new Contract(contractAddress, contractABI, signer)
    }
  }

  const fetchTotalMinted = async () => {
    if (!isConnected) return;
    try {
      const contract = await getContract(true) 
      if (contract) {
        const total = await contract.getTotalMinted()
        setTotalMinted(total.toString())
      }
    } catch (err) {
      console.log("Total Minted xatolik (shart emas):", err)
    }
  }

  // Sahifa yuklanganda yoki hamyon ulanganda Mint qilinganlar sonini olish
  useEffect(() => {
    if (isConnected) {
      fetchTotalMinted()
    }
  }, [isConnected])

  const handleMint = async () => {
    if (!isConnected) {
      setTxStatus({ type: 'error', message: "Avval hamyonni ulang!" });
      return;
    }
    if (!tokenURI) {
      setTxStatus({ type: 'error', message: "Rasmning Web manzilini (Token URI) kiriting!" })
      return;
    }

    try {
      setIsLoading(true)
      setTxStatus({ type: 'pending', message: 'Tranzaksiya imzolanishi kutilmoqda...' })
      
      const contract = await getContract(false)
      
      // NFT Mint qilish (Zarb qilish)
      const tx = await contract.mintNFT(address, tokenURI)
      
      setTxStatus({ type: 'pending', message: `Blokcheynga yozilmoqda... (Hash: ${tx.hash.substring(0, 10)}...)` })
      
      await tx.wait()
      
      setTxStatus({ type: 'success', message: 'Muvaffaqiyatli! NFT Kolleksiyangizga qo\'shildi 🎨' })
      setTokenURI('')
      fetchTotalMinted() // Qiymatni yangilash
      
    } catch (err) {
      console.error(err)
      setTxStatus({ type: 'error', message: "Xatolik: " + (err.shortMessage || err.message) })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="glass-container" style={{ maxWidth: '700px' }}>
      <h1>Mening NFT Galareyam</h1>
      <p className="subtitle">ERC-721 Tokenlarini yaratish va Web3 orqali saqlash</p>

      <div className="card status-card">
        {isConnected ? (
          <div className="account-info">
            🟢 Ulandi: {address.substring(0, 6)}...{address.substring(38)}
          </div>
        ) : (
          <div className="account-info" style={{ color: '#ef4444' }}>
            🔴 Hamyon Ulanmagan
          </div>
        )}
        <w3m-button />
      </div>

      <div className={`card ${!isConnected ? 'hidden' : ''}`}>
        <h2>🎨 Yangi NFT Zarb Qilish (Mint)</h2>
        
        <div className="action-group">
          <p className="helper-text">Rasm linkini kiritib haqiqiy blokcheyn NFT tasvirini yarating.</p>
          
          <input 
            type="text" 
            placeholder="https://example.com/rasmim.png" 
            className="input-field"
            value={tokenURI}
            onChange={(e) => setTokenURI(e.target.value)}
          />
          
          <button 
            onClick={handleMint} 
            className={`btn primary-btn ${isLoading ? 'loading' : ''}`}
            disabled={isLoading}
          >
            Hozir Mint Qilish!
          </button>
        </div>

        <div className="result-box" style={{ textAlign: 'center', marginTop: '2rem' }}>
          <h3>Umumiy Yaratilgan NFT lar Soni</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary)' }}>{totalMinted}</p>
        </div>
      </div>

      {txStatus.message && (
        <div className={`status-alert status-${txStatus.type}`}>
          {txStatus.type === 'pending' && '⏳ '}
          {txStatus.type === 'success' && '✅ '}
          {txStatus.type === 'error' && '❌ '}
          {txStatus.message}
        </div>
      )}
    </div>
  )
}

export default App
