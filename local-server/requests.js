import {syncRequest} from './cloud-sync.js';
import {annotate} from '../paidLead.js';
export async function handle(req,res,local) {
  const send = (status,data) => {
    res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
    res.end(JSON.stringify(data));
  };
  try {
    if (req.method==='GET') {
      if (!local) return send(503,{error:'Local storage required'});
      const rows=local.all();
      return send(200,rows.sort((a,b)=>b.at.localeCompare(a.at)));
    }
    if (req.method!=='POST') return send(405,{error:'Unsupported method'});
    if (!req.headers['content-type']?.startsWith('application/json')) return send(415,{error:'JSON required'});
    let body=req.body;
    if (body===undefined) {
      let buf=''; for await (const chunk of req) {buf+=chunk;if(buf.length>24000)return send(413,{error:'Too large'});}
      body=buf;
    }
    if(typeof body==='string'){try{body=JSON.parse(body)}catch{return send(400,{error:'Invalid JSON'})}}
    const {id,type,text}=body||{};
    if(!/^[a-f0-9-]{36}$/.test(id)||!['career','client'].includes(type)||typeof text!=='string'||!text.trim()||text.length>12000)return send(400,{error:'Invalid request'});
    const tagged=type==='client'?annotate(text,body.attribution):text;
    const row={id,type,text:tagged.length<=12000?tagged:text.replaceAll('[JEDAR_PAID_V1]',''),at:new Date().toISOString()};
    local?.add(row);
    await syncRequest(row);
    send(200,{id});
  }catch(error){
    console.error('Request failed:', error instanceof Error ? error.message : String(error));
    send(503,{error:'Storage unavailable'});
  }
}

