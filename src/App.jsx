import React, { useState, useEffect, useRef } from 'react';

// --- 這裡開始是 CSS 樣式，直接寫死在程式裡，保證跑得出來 ---
const styles = `
  body { margin: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; }
  
  .app-container {
    min-height: 100vh;
    background-color: #FACC15; /* 黃色背景 */
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
  }

  .main-card {
    width: 100%;
    max-width: 450px;
    background-color: white;
    border-radius: 24px;
    border: 4px solid black;
    box-shadow: 8px 8px 0px 0px #000000;
    overflow: hidden;
    position: relative;
  }

  .header {
    background-color: black;
    color: white;
    padding: 16px;
    text-align: center;
    border-bottom: 4px solid black;
  }

  .result-box {
    height: 160px;
    background-color: #f9fafb;
    border-radius: 16px;
    border: 4px solid #e5e7eb;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 24px;
    position: relative;
    overflow: hidden;
  }

  .result-text {
    font-size: 36px;
    font-weight: 900;
    color: #9ca3af;
    text-align: center;
  }

  .result-text.active {
    color: #dc2626; /* 紅色 */
    transform: scale(1.1);
  }

  .big-btn {
    width: 100%;
    padding: 16px;
    font-size: 20px;
    font-weight: 900;
    border-radius: 12px;
    border: 4px solid black;
    background-color: #ef4444; /* 紅色按鈕 */
    color: white;
    box-shadow: 4px 4px 0 0 #000;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    margin-bottom: 32px;
    transition: all 0.1s;
  }

  .big-btn:hover {
    background-color: #dc2626;
  }

  .big-btn:active {
    box-shadow: 0 0 0 0 #000;
    transform: translate(4px, 4px);
  }

  .big-btn:disabled {
    background-color: #e5e7eb;
    color: #9ca3af;
    cursor: not-allowed;
    box-shadow: none;
    transform: translate(4px, 4px);
  }

  .tag {
    background-color: #fef9c3;
    border: 2px solid black;
    padding: 4px 12px;
    border-radius: 8px;
    font-size: 14px;
    font-weight: bold;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin: 4px;
  }

  .input-group {
    display: flex;
    gap: 8px;
    margin-top: 16px;
  }

  .input-field {
    flex: 1;
    border: 2px solid black;
    border-radius: 8px;
    padding: 8px 12px;
    font-weight: bold;
    outline: none;
  }

  .input-field:focus {
    background-color: #fef9c3;
  }

  .icon-btn {
    background: none;
    border: none;
    cursor: pointer;
    font-size: 16px;
  }

  .footer-btn {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 12px;
    border-radius: 12px;
    font-weight: bold;
    font-size: 14px;
    text-decoration: none;
    cursor: pointer;
    border: none;
  }
`;

export default function App() {
  const defaultOptions = ['麥當勞', '便利商店', '便當店', '牛肉麵', '水餃/鍋貼', '義大利麵', '健康餐盒', '不吃減肥'];
  const [options, setOptions] = useState(defaultOptions);
  const [newOption, setNewOption] = useState('');
  
  const [result, setResult] = useState(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [displayOption, setDisplayOption] = useState('?');
  
  const timerRef = useRef(null);

  const startDeciding = () => {
    if (options.length < 2) {
      alert("請至少輸入兩個選項！");
      return;
    }
    setIsSpinning(true);
    setResult(null);
    let speed = 50;
    let counter = 0;
    const spin = () => {
      const randomIdx = Math.floor(Math.random() * options.length);
      setDisplayOption(options[randomIdx]);
      counter++;
      if (counter < 25) {
        timerRef.current = setTimeout(spin, speed);
        if (counter > 15) speed += 30; 
      } else {
        const finalChoice = options[Math.floor(Math.random() * options.length)];
        setDisplayOption(finalChoice);
        setResult(finalChoice);
        setIsSpinning(false);
      }
    };
    spin();
  };

  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  const addOption = (e) => {
    e.preventDefault();
    if (newOption.trim()) {
      setOptions([...options, newOption.trim()]);
      setNewOption('');
    }
  };

  const removeOption = (idx) => {
    const newOptions = [...options];
    newOptions.splice(idx, 1);
    setOptions(newOptions);
  };

  return (
    <div className="app-container">
      {/* 這裡把 CSS 塞進網頁裡 */}
      <style>{styles}</style>

      <div className="main-card">
        {/* Header */}
        <div className="header">
          <h1 style={{ fontSize: '24px', fontWeight: '900', margin: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            <span>⚡</span> 選擇困難救星
          </h1>
          <p style={{ color: '#9ca3af', fontSize: '12px', marginTop: '4px' }}>別想了，讓命運幫你決定</p>
        </div>

        <div style={{ padding: '24px' }}>
          
          {/* 結果顯示區 */}
          <div className="result-box">
            <div className={`result-text ${result ? 'active' : ''}`}>
              {displayOption}
            </div>
            {result && (
              <div style={{ position: 'absolute', top: '8px', right: '8px', fontSize: '12px', backgroundColor: '#fee2e2', color: '#dc2626', padding: '4px 8px', borderRadius: '99px', fontWeight: 'bold' }}>
                決定是你了！
              </div>
            )}
          </div>

          {/* 廣告區 */}
          <div style={{ width: '100%', backgroundColor: '#f3f4f6', border: '1px solid #d1d5db', borderRadius: '8px', padding: '16px', textAlign: 'center', marginBottom: '16px', color: '#9ca3af' }}>
            <span style={{ fontSize: '10px', fontWeight: 'bold', display: 'block', textTransform: 'uppercase' }}>AD</span>
            <span style={{ fontSize: '12px' }}>肚子餓了嗎？這裡放外送平台廣告最有效</span>
          </div>

          {/* 巨大按鈕 */}
          <button onClick={startDeciding} disabled={isSpinning} className="big-btn">
            {isSpinning ? '命運計算中...' : '幫我選！'}
            {!isSpinning && <span>🍴</span>}
          </button>

          {/* 選項區 */}
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '8px' }}>
              <label style={{ fontSize: '14px', fontWeight: 'bold' }}>候選名單 ({options.length})</label>
              <button onClick={() => { setOptions(defaultOptions); setResult(null); setDisplayOption('?'); }} style={{ background: 'none', border: 'none', color: '#6b7280', fontSize: '12px', textDecoration: 'underline', cursor: 'pointer' }}>
                <span>🔄</span> 重置
              </button>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', maxHeight: '128px', overflowY: 'auto' }}>
              {options.map((opt, idx) => (
                <span key={idx} className="tag">
                  {opt}
                  <button onClick={() => removeOption(idx)} className="icon-btn" style={{ color: '#ef4444' }}>
                    <span>🗑️</span>
                  </button>
                </span>
              ))}
            </div>

            <form onSubmit={addOption} className="input-group">
              <input 
                type="text" 
                value={newOption}
                onChange={(e) => setNewOption(e.target.value)}
                placeholder="輸入你想吃的..."
                className="input-field"
              />
              <button type="submit" style={{ backgroundColor: 'black', color: 'white', border: '2px solid black', borderRadius: '8px', padding: '8px', cursor: 'pointer' }}>
                <span>➕</span>
              </button>
            </form>
          </div>

          {/* 底部連結 */}
          <div style={{ display: 'flex', gap: '16px' }}>
            <button className="footer-btn" style={{ backgroundColor: '#f3f4f6', color: '#6b7280' }}>
              <span>📤</span> 分享給朋友
            </button>
            <a href="#" className="footer-btn" style={{ backgroundColor: '#fde047', color: '#854d0e' }}>
              <span>☕</span> 請我喝珍奶
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}