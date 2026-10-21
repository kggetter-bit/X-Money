import * as api from './cloud.js';
import {mountAuth} from './auth-ui.js';
import './auth.css';
mountAuth(api,{target:document.querySelector('#xmd'),demo:true});
