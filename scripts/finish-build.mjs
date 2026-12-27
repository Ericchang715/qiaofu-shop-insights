import {writeFileSync,readFileSync} from 'node:fs';writeFileSync('docs/.nojekyll','');writeFileSync('docs/build-info.json',JSON.stringify({name:'qiaofu-shop-insights',version:'1.0.0',storage:'IndexedDB',buildAt:new Date().toISOString()}));

const names=['react','react-dom','scheduler','lucide-react','xlsx'];writeFileSync('docs/THIRD_PARTY_LICENSES.txt',names.map(name=>name+'\n'+readFileSync('node_modules/'+name+'/LICENSE','utf8')).join('\n\n'));
