import {fetchInventory} from './inspector.mjs';
try {const result=await fetchInventory(process.argv[2],process.argv[3]||'devnet');console.log(JSON.stringify(result,null,2));if(!result.complete)process.exitCode=1;}catch(e){console.error(e.message);process.exitCode=2;}
