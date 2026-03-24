import http from 'node:http';http.createServer((_,r)=>{r.writeHead(200,{'content-type':'application/json'});r.end(JSON.stringify({status:'ok',service:'search-service-ts-elasticsearch'}));}).listen(3000);

