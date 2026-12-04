import {defineConfig,loadEnv} from 'vite';
const crmEnv=loadEnv('development',process.cwd(),'CRM_SHEETS_');
for(const [key,value] of Object.entries(crmEnv))process.env[key]??=value;
import {DatabaseSync} from 'node:sqlite';
import {mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {homedir} from 'node:os';
import {handle} from './local-server/requests.js';
export default defineConfig({plugins:[{name:'local-enquiries',configureServer(server){
  let db;
  server.middlewares.use('/api/requests',(req,res)=>{
    if(!['127.0.0.1','localhost','[::1]'].includes((new URL('http://'+req.headers.host)).hostname) || !['127.0.0.1','::1','::ffff:127.0.0.1'].includes(req.socket.remoteAddress) || (req.headers.origin && req.headers.origin!=='http://'+req.headers.host)){
      res.writeHead(403);res.end();return;
    }
    if(!db){
      const dir=join(process.env.LOCALAPPDATA||homedir(),'JedarStudio','crm');
      mkdirSync(dir,{recursive:true});
      db=new DatabaseSync(join(dir,'requests.sqlite'));
      db.exec('CREATE TABLE IF NOT EXISTS requests (id TEXT PRIMARY KEY, data TEXT NOT NULL)');
    }
    return handle(req,res,{all:()=>db.prepare('SELECT data FROM requests').all().map(r=>JSON.parse(r.data)),add:row=>db.prepare('INSERT OR IGNORE INTO requests VALUES (?,?)').run(row.id,JSON.stringify(row))});
  });
}}],build:{chunkSizeWarningLimit:900}});

