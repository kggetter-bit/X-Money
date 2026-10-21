import {firebaseEnv} from '../src/firebase-config.js';
import {build} from 'esbuild';
import {loadEnv} from 'vite';
const env=firebaseEnv({...loadEnv('production',process.cwd(),''),...process.env});
const publicEnv=Object.fromEntries(Object.entries(env).filter(([k])=>k.startsWith('VITE_FIREBASE_')));
await build({entryPoints:['src/demo-auth.js'],outfile:'demo/auth.js',bundle:true,minify:true,format:'iife',loader:{'.png':'dataurl'},define:{'import.meta.env':JSON.stringify(publicEnv)}});
console.log('Demo authentication built; Firebase configured:',Boolean(publicEnv.VITE_FIREBASE_API_KEY&&publicEnv.VITE_FIREBASE_PROJECT_ID));
