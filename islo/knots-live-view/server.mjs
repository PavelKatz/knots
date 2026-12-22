import http from 'http';import fs from 'fs';
http.createServer((q,s)=>{if(!['/','/index.html'].includes(q.url.split('?')[0])){s.writeHead(404);return s.end()}s.writeHead(200,{'content-type':'text/html; charset=utf-8','cache-control':'no-store'});s.end(fs.readFileSync('/tmp/knots-live/www/index.html'))}).listen(8080,'0.0.0.0');
