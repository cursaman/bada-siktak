"use client";
import { useState } from 'react';
import { ShoppingBag, Waves, X, Plus, Minus, Fish, Truck, ShieldCheck } from 'lucide-react';
const products = [
  {id:1,name:'제주 은갈치',desc:'담백한 풍미가 살아있는 제주산',price:28900,unit:'2마리 · 약 600g',type:'생선',icon:'🐟',color:'#dbe9ec'},
  {id:2,name:'손질 고등어',desc:'굽기 좋게 깔끔하게 손질',price:12900,unit:'2팩 · 약 500g',type:'손질 생선',icon:'🐟',color:'#dcebe3'},
  {id:3,name:'완도 전복',desc:'쫄깃하고 진한 바다의 맛',price:23900,unit:'6미 · 약 400g',type:'해산물',icon:'🐚',color:'#e9e3d9'},
  {id:4,name:'통영 생굴',desc:'바다 향을 그대로 담은 제철 굴',price:14900,unit:'1봉 · 500g',type:'해산물',icon:'🦪',color:'#e0e7eb'},
  {id:5,name:'국산 새우',desc:'탱글한 식감, 다양한 요리에',price:19900,unit:'1팩 · 500g',type:'해산물',icon:'🦐',color:'#f1e3da'},
  {id:6,name:'손질 삼치',desc:'부드러운 살결의 밥상 생선',price:16900,unit:'2팩 · 약 500g',type:'손질 생선',icon:'🐟',color:'#dbe5e8'},
];
const won=(n:number)=>n.toLocaleString('ko-KR')+'원';
export default function Home(){
 const [filter,setFilter]=useState('전체'); const [cart,setCart]=useState<Record<number,number>>({}); const [open,setOpen]=useState(false);
 const count=Object.values(cart).reduce((a,b)=>a+b,0); const total=products.reduce((a,p)=>a+p.price*(cart[p.id]||0),0);
 const add=(id:number)=>setCart(c=>({...c,[id]:(c[id]||0)+1}));
 const change=(id:number,n:number)=>setCart(c=>({...c,[id]:Math.max(0,(c[id]||0)+n)}));
 return <><div className="top">오늘의 바다를 식탁까지 · 신선한 한 끼를 만나보세요</div><header><a className="logo" href="#top"><Waves/> 바다식탁</a><nav><a href="#products">오늘의 상품</a><a href="#promise">바다식탁의 약속</a><a href="#about">이용 안내</a></nav><button className="cartBtn" onClick={()=>setOpen(true)}><ShoppingBag size={20}/> 장바구니 {count>0&&<b>{count}</b>}</button></header>
 <main id="top"><section className="hero"><div className="heroContent"><small>FRESH FROM THE SEA</small><h1>바다의 신선함을<br/><em>오늘의 식탁으로</em></h1><p>한 끼가 기대되는 신선한 수산물.<br/>좋은 재료를 고르는 즐거움부터 시작하세요.</p><a href="#products" className="heroBtn">오늘의 상품 보기</a></div></section>
 <section className="benefits" id="promise"><div><Fish/><span><strong>꼼꼼한 상품 선택</strong><small>좋은 수산물을 소개합니다</small></span></div><div><ShieldCheck/><span><strong>깔끔한 손질 옵션</strong><small>요리가 한결 편해집니다</small></span></div><div><Truck/><span><strong>편리한 장보기</strong><small>필요한 재료를 쉽게 찾으세요</small></span></div></section>
 <section className="catalog" id="products"><div className="sectionHead"><small>THE DAILY CATCH</small><h2>오늘의 바다 장보기</h2><p>식탁을 풍성하게 채워줄 수산물을 골라보세요.</p></div><div className="filters">{['전체','생선','손질 생선','해산물'].map(c=><button key={c} className={filter===c?'active':''} onClick={()=>setFilter(c)}>{c}</button>)}</div><div className="grid">{products.filter(p=>filter==='전체'||p.type===filter).map(p=><article key={p.id}><div className="visual" style={{background:p.color}}><span>{p.icon}</span></div><div className="info"><small>{p.type} · {p.unit}</small><h3>{p.name}</h3><p>{p.desc}</p><div className="price"><strong>{won(p.price)}</strong><button onClick={()=>add(p.id)} aria-label={`${p.name} 담기`}><Plus size={20}/></button></div></div></article>)}</div><p className="disclaimer">상품과 가격은 시연용 예시입니다. 실제 판매 정보가 아닙니다.</p></section>
 <section className="story" id="about"><div><small>FROM SEA TO TABLE</small><h2>좋은 한 끼는<br/>좋은 재료에서 시작됩니다.</h2><p>바다식탁은 신선한 수산물을 쉽고 편하게 고를 수 있도록 만든 온라인 생선가게입니다. 원하는 재료를 살펴보고 장바구니에 담아보세요.</p><a href="#products">상품 둘러보기</a></div><div className="storyArt"><Waves size={100} strokeWidth={1}/><span>바다에서 식탁까지</span></div></section></main>
 <footer><div><strong><Waves/> 바다식탁</strong><p>오늘의 바다를 식탁까지.</p><small>이 사이트는 시연용입니다. 주문·결제 및 배송 서비스는 제공되지 않습니다.</small></div><small>© 2026 바다식탁</small></footer>
 {open&&<div className="overlay" onMouseDown={e=>{if(e.target===e.currentTarget)setOpen(false)}}><aside className="drawer"><div className="drawerHead"><div><small>MY BASKET</small><h2>장바구니 <em>{count}</em></h2></div><button onClick={()=>setOpen(false)} aria-label="닫기"><X/></button></div><div className="drawerBody">{count===0?<div className="empty"><ShoppingBag size={45}/><h3>장바구니가 비어 있어요</h3><p>마음에 드는 상품을 담아보세요.</p><button onClick={()=>setOpen(false)}>상품 둘러보기</button></div>:products.filter(p=>cart[p.id]).map(p=><div className="cartItem" key={p.id}><span style={{background:p.color}}>{p.icon}</span><div><strong>{p.name}</strong><small>{p.unit}</small><b>{won(p.price*cart[p.id])}</b></div><div className="quantity"><button onClick={()=>change(p.id,-1)}><Minus size={13}/></button>{cart[p.id]}<button onClick={()=>change(p.id,1)}><Plus size={13}/></button></div></div>)}</div><div className="drawerFoot"><div>상품 합계 <strong>{won(total)}</strong></div><p>시연용 장바구니입니다. 실제 주문 및 결제는 준비 중입니다.</p><button disabled={!count} onClick={()=>alert('현재 시연용 사이트로 실제 주문 및 결제는 지원하지 않습니다.')}>주문하기</button></div></aside></div>}</>;
}
