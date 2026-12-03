const http=require('http'),fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..','03-COPINI-skin');
http.createServer((q,r)=>{
  const f=path.join(root,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));
  if(!f.startsWith(root+path.sep)){r.writeHead(403);return r.end()}
  fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}
    r.writeHead(200,{'Content-Type':f.endsWith('.html')?'text/html; charset=utf-8':'image/jpeg'});r.end(d)});
}).listen(5178,'127.0.0.1');
