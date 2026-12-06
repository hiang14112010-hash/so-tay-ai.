import {browserLocalAPI} from './local-api.mjs?v=17';
import {browserAccountsAPI} from './browser-accounts.mjs?v=3';
import {browserTutor} from './may-ai.mjs?v=6';
import {browserSocialAuth} from './social-auth.mjs?v=3';
window.studySocial=browserSocialAuth();
window.studyAI=browserTutor();
window.studyLocal=browserAccountsAPI(browserLocalAPI(()=>window.studySocial?.identity()));
await import('./app.js?v=34');
