function pilotAdAccounts(provider,business){
 const google=provider==='Google Ads';
 return [
  {name:business,id:google?'734-201-8890':'2384719',currency:'USD',zone:'Asia/Jakarta',type:'Ad account'},
  {name:'Bandung store',id:google?'734-201-8891':'2384720',currency:'USD',zone:'Asia/Makassar',type:'Ad account'},
  {name:'Regional account',id:google?'734-201-8892':'2384721',currency:'IDR',zone:'Asia/Jakarta',type:google?'Manager':'Ad account',disabled:true}
 ];
}
const outcomeCopy={'Declined':'You declined access at the provider. Nothing was connected.','Failed':'The provider could not complete authorization.','Exchange timed out':'Authorization timed out before credentials were exchanged.','Expired return link':'This return link has expired. Start a new connection.','Invalid return link':'This return link is invalid. Start again from Integrations.','Already used':'This return link has already been used. Start a new connection.'};
