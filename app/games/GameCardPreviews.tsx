import styles from './GameCardPreviews.module.css';

const members = ['ira', 'sangchu', 'seon', 'rubit', 'sebek'];
const colors = ['#F8D9E5', '#FFF0BB', '#DCEFCB', '#CDE5FC', '#E6E4E8'];
const borders = ['#DB8DAA', '#D4AD35', '#73A989', '#52B0FF', '#A3A3A3'];

export function StairsPreview() {
  return <div className={styles.cover} aria-hidden="true"><div className={styles.stairs}>{members.map((m,i)=><div key={m} className={styles.step} style={{left:`${i*18.5}%`,bottom:`${i*13}px`}}><img src={`/iris-stairs/characters/${m}/idle.png`} alt=""/><span/></div>)}</div></div>;
}

// A small, illustrative board: numbers count adjacent sleeping members.
const mines = [3, 10, 14, 22, 29];
const closed = [3,4,5,9,10,11,15,16,17,21,22,23,27,28,29,14];
export function SleepPreview() {
  return <div className={styles.cover} aria-hidden="true"><div className={styles.mineBoard}>{Array.from({length:30},(_,i)=>{
    const mine= mines.indexOf(i);
    const n=mines.filter(j=>Math.abs(Math.floor(i/6)-Math.floor(j/6))<=1&&Math.abs(i%6-j%6)<=1).length;
    return <div key={i} className={`${styles.mineCell} ${closed.includes(i)&&mine<0?styles.closed:''}`}>
      {mine>=0?<span className={styles.sleepIcon} style={{background:colors[mine],borderColor:borders[mine]}}><img src={`/iris-minesweeper/characters/${members[mine]}.png`} alt=""/></span>:closed.includes(i)?(i===11||i===21?<span className={styles.flag}>Zz</span>:null):n>0?<span style={{color:n===1?'#365c95':n===2?'#36734d':'#a44459'}}>{n}</span>:null}
    </div>;
  })}</div></div>;
}

const regions=[1,0,0,2,2,1,1,2,2,2,3,4,4,2,2,3,3,4,2,2,3,3,4,4,2];
const placed=[2,5,18];
const crossed=[1,3,6,7,10,11,12,13,17,19,22,23,24];
export function DokuPreview(){
  return <div className={styles.cover} aria-hidden="true"><div className={styles.dokuBoard}>{regions.map((r,i)=><div key={i} className={styles.dokuCell} style={{background:colors[r],borderLeftWidth:i%5!==0&&regions[i-1]!==r?2:0,borderTopWidth:i>=5&&regions[i-5]!==r?2:0}}>{placed.includes(i)?<img src={`/iris-doku/characters/${members[r]}.png`} alt=""/>:crossed.includes(i)?<span className={styles.cross}>×</span>:null}</div>)}</div></div>;
}
