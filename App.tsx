import { useState } from 'react';
import { calculateNumber, isValidInput } from './src/numerology';
import './src/index.css';
const S: Record<string, React.CSSProperties> = {
  root:{ minHeight:'100vh', display:'flex', flexDirection:'column', background:'#f7f4ef' },
  topLine:{ height:'3px', background:'linear-gradient(90deg,#7a6a52,#5c7a6a,#6a5c7a)' },
  main:{ flex:1, maxWidth:'480px', margin:'0 auto', padding:'3rem 1.5rem 2rem', width:'100%' },
  header:{ textAlign:'center', marginBottom:'2rem' },
  logo:{ width:'48px', height:'48px', borderRadius:'50%', border:'1.5px solid #7a6a52', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 1rem', fontFamily:"'Noto Serif JP',serif", fontSize:'20px', color:'#7a6a52' },
  title:{ fontFamily:"'Noto Serif JP',serif", fontSize:'24px', fontWeight:400, color:'#2a2520', letterSpacing:'0.1em', marginBottom:'8px' },
  tagline:{ fontFamily:"'Noto Serif JP',serif", fontSize:'13px', color:'#7a7268', letterSpacing:'0.15em' },
  divider:{ display:'flex', alignItems:'center', gap:'8px', marginBottom:'2.5rem' },
  dot:{ width:'4px', height:'4px', borderRadius:'50%', background:'#c4b49a', flexShrink:0 },
  line:{ flex:1, height:'1px', background:'#d9d3c7' },
  description:{ fontFamily:"'Noto Serif JP',serif", fontSize:'15px', color:'#7a7268', lineHeight:2, textAlign:'center', marginBottom:'2rem' },
  inputWrap:{ display:'flex', flexDirection:'column', alignItems:'center', gap:'12px' },
  input:{ width:'100%', maxWidth:'320px', padding:'12px 16px', fontSize:'18px', fontFamily:"'Noto Serif JP',serif", background:'#fdfcf9', border:'1px solid #d9d3c7', borderRadius:'2px', color:'#2a2520', outline:'none', textAlign:'center', letterSpacing:'0.1em' },
  btn:{ padding:'12px 48px', fontSize:'15px', fontFamily:"'Noto Serif JP',serif", letterSpacing:'0.2em', background:'#2a2520', color:'#f7f4ef', border:'none', borderRadius:'2px', cursor:'pointer' },
  btnDisabled:{ background:'#c4b49a', cursor:'not-allowed' },
  errorText:{ fontSize:'13px', color:'#a05050' },
  resultLabel:{ fontFamily:"'Noto Serif JP',serif", fontSize:'15px', color:'#7a7268', letterSpacing:'0.08em', marginBottom:'2.5rem' },
  circle:{ width:'180px', height:'180px', borderRadius:'50%', border:'2px solid #7a6a52', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', margin:'0 auto 2.5rem', background:'#fdfcf9', boxShadow:'0 0 40px rgba(122,106,82,0.12)' },
  circleSub:{ fontFamily:"'Noto Serif JP',serif", fontSize:'11px', color:'#a89f94', letterSpacing:'0.15em', marginBottom:'4px' },
  circleNum:{ fontFamily:"'Noto Serif JP',serif", fontSize:'80px', fontWeight:300, color:'#7a6a52', lineHeight:1 },
  resetBtn:{ display:'block', margin:'0 auto', padding:'10px 32px', fontSize:'13px', fontFamily:"'Noto Serif JP',serif", letterSpacing:'0.15em', background:'transparent', color:'#7a7268', border:'1px solid #d9d3c7', borderRadius:'2px', cursor:'pointer' },
  footer:{ textAlign:'center', padding:'1.5rem', fontSize:'12px', color:'#a89f94', letterSpacing:'0.05em', borderTop:'1px solid #ede8df' },
};
export default function App() {
  const [name, setName] = useState('');
  const [result, setResult] = useState<number|null>(null);
  const [submitted, setSubmitted] = useState('');
  const [error, setError] = useState('');
  function handleSubmit() {
    const t = name.trim().replace(/\s/g,'');
    if (!t) return;
    if (!isValidInput(t)) { setError('ひらがなで入力してください'); return; }
    const n = calculateNumber(t);
    if (n===null) { setError('計算できませんでした'); return; }
    setError(''); setSubmitted(t); setResult(n);
  }
  function handleReset() { setName(''); setResult(null); setSubmitted(''); setError(''); }
  return (
    <div style={S.root}>
      <div style={S.topLine}/>
      <main style={S.main}>
        <header style={S.header}>
          <div style={S.logo}>数</div>
          <h1 style={S.title}>名前／数秘計算君</h1>
          <p style={S.tagline}>名前に宿る数の声を、聴く。</p>
        </header>
        <div style={S.divider}><span style={S.dot}/><span style={S.line}/><span style={S.dot}/></div>
        {result===null ? (
          <section>
            <p style={S.description}>お名前をひらがなで入力してください。<br/>あなたの「音」に刻まれた数字を導き出します。</p>
            <div style={S.inputWrap}>
              <input type="text" value={name} onChange={e=>{setName(e.target.value);setError('');}} onKeyDown={e=>e.key==='Enter'&&handleSubmit()} placeholder="例：やまだはなこ" style={S.input} autoFocus/>
              {error&&<p style={S.errorText}>{error}</p>}
              <button onClick={handleSubmit} disabled={!name.trim()} style={{...S.btn,...(!name.trim()?S.btnDisabled:{})}}>音を導き出す</button>
            </div>
          </section>
        ) : (
          <section style={{textAlign:'center'}}>
            <p style={S.resultLabel}>「{submitted}」の数秘</p>
            <div style={S.circle}><span style={S.circleSub}>あなたの音</span><span style={S.circleNum}>{result}</span></div>
            <button onClick={handleReset} style={S.resetBtn}>別の名前を計算する</button>
          </section>
        )}
      </main>
      <footer style={S.footer}>名前／数秘計算君</footer>
      <div style={S.topLine}/>
    </div>
  );
}
