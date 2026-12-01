// DIKZ Fish It Market backend
// Set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in your hosting environment.
// Never put the bot token in index.html or commit it to a public repository.
const express = require('express');
const path = require('path');
const app = express();
app.use(express.json({limit:'20kb'}));
app.use(express.static(__dirname));

app.post('/api/order', async (req,res)=>{
  const {buyer,item,quantity,amount,notes=''} = req.body || {};
  if(!buyer || !item || !Number.isInteger(Number(quantity)) || Number(quantity)<1 ||
     !Number.isFinite(Number(amount)) || Number(amount)<1000){
    return res.status(400).json({error:'Detail pesanan tidak valid.'});
  }
  const token=process.env.TELEGRAM_BOT_TOKEN;8640898593:AAEJ1GKLJP550JOGBw_zbOxcp8peeEDiZmk
  const chatId=process.env.TELEGRAM_CHAT_ID;7055202272
  if(!token || !chatId) return res.status(500).json({error:'Konfigurasi bot belum lengkap.'});
  const rupiah=new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(Number(amount));
  const msg=[
    '🛍️ PESANAN BARU — DIKZ MARKET',
    `Pembeli: ${String(buyer).slice(0,80)}`,
    `Item: ${String(item).slice(0,120)}`,
    `Jumlah item: ${Number(quantity)}`,
    `Total: ${rupiah}`,
    `Catatan: ${String(notes).slice(0,500) || '-'}`,
    'Status: Menunggu verifikasi admin'
  ].join('\n');
  try{
    const tg=await fetch(`https://api.telegram.org/bot${token}/sendMessage`,{
      method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({chat_id:chatId,text:msg})
    });
    const result=await tg.json();
    if(!tg.ok || !result.ok) throw new Error('Telegram send failed');
    res.json({ok:true});
  }catch(e){res.status(502).json({error:'Bot Telegram gagal mengirim pesan.'});}
});
const port=process.env.PORT || 3000;
app.listen(port,()=>console.log(`DIKZ Market running on port ${port}`));
