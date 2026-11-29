'use client';
import {useEffect,useState} from 'react';
import Crowd from '@/components/Crowd';import Draw from '@/components/Draw';import Confetti from '@/components/Confetti';
import {useVisitors} from '@/lib/data';
const NAME=/^[\p{L}\p{M} ]{1,20}$/u;
export default function Home(){
 const {list,newest,status}=useVisitors();
 const [step,setStep]=useState('home'),[f,setF]=useState(''),[busy,setBusy]=useState(false),[err,setErr]=useState(''),[me,setMe]=useState(null),[fresh,setFresh]=useState(false);
 useEffect(()=>{try{const m=localStorage.getItem('me');if(m)setMe(JSON.parse(m))}catch{}},[]);
 function next(e){e.preventDefault();if(!NAME.test(f.trim()))return setErr('اكتب اسمك بالحروف فقط (حتى 20 حرف)');setErr('');setStep('draw')}
 async function send(drawing){setBusy(true);setErr('');
  try{let d=localStorage.getItem('dev');if(!d){d=crypto.randomUUID();localStorage.setItem('dev',d)}
   const r=await fetch('/api/register',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({first_name:f.trim(),drawing,device_id:d})});
   const j=await r.json();if(!r.ok)throw new Error(j.error);localStorage.setItem('me',JSON.stringify(j.data));setMe(j.data);setFresh(true);setStep('home')}
  catch(x){setErr(x.message||'صار خطأ، جرّب مرة ثانية')}setBusy(false)}
 if(step==='draw')return <Draw name={f.trim()} busy={busy} err={err} onBack={()=>{setErr('');setStep('home')}} onDone={send}/>;
 return <main className="min-h-[100dvh] flex flex-col landscape:flex-row gap-4 p-4">
  <section className="glass p-6 landscape:w-[44%] landscape:overflow-y-auto flex flex-col justify-center text-center">
   {me?<>{fresh&&<Confetti k={1}/>}<h1 className="text-4xl text-gold">{fresh?'يا هلا بك! 🎉':'أنت معنا!'}</h1><div className="w-32 h-44 mx-auto my-3"><img src={me.drawing} alt="" className="w-full h-full object-contain bg-white rounded-xl border-2 border-gold/70"/></div>
    <p className="text-2xl">{me.first_name}</p><p className="text-lav mt-1">شخصيتك الحين صارت جزء من جمهورنا!</p><p className="mt-3 text-cream">رقمك <b className="text-gold text-4xl">{me.visitor_number}</b></p></>:
   <form onSubmit={next} className="space-y-3"><h1 className="text-4xl text-gold">مكانك بيننا!</h1><p className="text-lav">سجّل اسمك وارسم شخصيتك وخلك جزء من أكبر تجمع في يوم التدشين!</p>
    <input className="w-full rounded-2xl bg-white/10 border border-lav/40 px-4 py-3 text-lg outline-none focus:border-gold" required maxLength={20} placeholder="الاسم الأول" value={f} onChange={e=>setF(e.target.value)}/>
    {err&&<p className="text-[#ff9b9b]">{err}</p>}{status==='noconfig'&&<p className="text-gold text-sm">قاعدة البيانات غير مربوطة بعد</p>}
    <button className="w-full rounded-2xl bg-gold text-deep text-xl py-3 active:scale-95 transition">يلا نرسم 🎨</button></form>}
   <p className="mt-4 text-lav">عدد المشاركين: <b className="text-gold text-2xl">{list.length}</b></p>
  </section>
  <section className="h-[42dvh] landscape:h-auto landscape:flex-1 landscape:min-h-[260px]"><Crowd list={list} newest={newest}/></section>
 </main>}
