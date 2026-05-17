import { useEffect, useState } from 'react'

export default function App() {
  const pairs = ['BTC/USD', 'EUR/USD', 'GBP/USD', 'USD/JPY']

  const generateSignal = () => {
    return pairs.map(pair => ({
      pair,
      trend: Math.random() > 0.5 ? 'UP' : 'DOWN',
      confidence: Math.floor(Math.random() * 30) + 60,
      duration: Math.floor(Math.random() * 20) + 5
    }))
  }

  const [signals, setSignals] = useState(generateSignal())

  useEffect(() => {
    const interval = setInterval(() => {
      setSignals(generateSignal())
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div style={{
      minHeight:'100vh',
      background:'#050505',
      color:'white',
      padding:'30px',
      fontFamily:'Arial'
    }}>
      <h1 style={{fontSize:'40px'}}>AI Trading Dashboard</h1>

      <p style={{color:'#999'}}>
        Auto-refresh trading signals every 5 seconds
      </p>

      <div style={{
        display:'grid',
        gridTemplateColumns:'repeat(auto-fit,minmax(250px,1fr))',
        gap:'20px',
        marginTop:'30px'
      }}>
        {signals.map((item,index)=>(
          <div key={index} style={{
            background:'#111',
            border:'1px solid #222',
            padding:'20px',
            borderRadius:'20px'
          }}>
            <h2>{item.pair}</h2>

            <div style={{
              color:item.trend==='UP' ? '#00ff88' : '#ff4444',
              fontSize:'28px',
              fontWeight:'bold'
            }}>
              {item.trend}
            </div>

            <p>Confidence: {item.confidence}%</p>
            <p>Expected Duration: {item.duration} min</p>

            <button style={{
              background:item.trend==='UP' ? 'green' : 'red',
              color:'white',
              border:'none',
              padding:'12px 20px',
              borderRadius:'10px',
              cursor:'pointer'
            }}>
              Trade
            </button>
          </div>
        ))}
      </div>

      <div style={{
        marginTop:'40px',
        background:'#111',
        padding:'20px',
        borderRadius:'20px'
      }}>
        <h2>Important Notice</h2>

        <p style={{lineHeight:'1.8', color:'#ccc'}}>
          This project is for educational and analysis purposes only.
          No trading system can guarantee 100% winning trades.
        </p>
      </div>
    </div>
  )
}
