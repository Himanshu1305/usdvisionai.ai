/* AI Essentials progress: guests keep it in this browser; logged-in learners sync to their account. */
(function(){
var SL=['what-is-ai','how-ai-learns','how-chatbots-write-text','big-vs-small-models','prompts-context-tokens','apis-mcp-agents','ai-landscape','using-ai-safely-at-work'];
var m=location.pathname.match(/^\/academy\/ai-essentials\/([a-z0-9-]*)\/?$/);if(!m)return;
var slug=m[1],KEY='usdv-ess-progress-v1',hi=document.documentElement.lang==='hi';
function lget(){try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){return[]}}
function lset(a){try{localStorage.setItem(KEY,JSON.stringify(a))}catch(e){}}
var done=lget(),sb=null,uid=null;
function load(cb){var s=document.createElement('script');s.src='/assets/supabase-js-2.110.0.js';s.onload=cb;document.head.appendChild(s)}
function render(){
 if(slug==='')hub();else lesson();
}
function hub(){var links=document.querySelectorAll('ol.lessons li a[href*="/academy/ai-essentials/"]'),n=0;
 links.forEach(function(a){var s=(a.getAttribute('href').match(/ai-essentials\/([a-z0-9-]+)/)||[])[1];if(s&&done.indexOf(s)>-1){n++;if(!a.querySelector('.pg-tick')){var t=document.createElement('span');t.className='pg-tick';t.textContent=' ✓ done';t.style.cssText='color:#0b7a4a;font-weight:600;font-size:.85em';a.querySelector('strong').appendChild(t)}}});
 var h=document.getElementById('lessons');if(h){var b=document.getElementById('pg-count');if(!b){b=document.createElement('p');b.id='pg-count';b.style.cssText='font-weight:600;margin:.2em 0 .8em';h.insertAdjacentElement('afterend',b)}b.textContent='Your progress: '+n+' of '+SL.length+' lessons complete'+(uid?'':' (saved in this browser; sign up free to keep it on every device)')}}
function lesson(){if(SL.indexOf(slug)<0)return;var box=document.getElementById('pg-box');
 if(!box){box=document.createElement('div');box.id='pg-box';box.style.cssText='margin:32px 0;padding:18px;border:1px solid #c7d8ef;border-radius:14px;background:#f4f8fd;text-align:center';var art=document.querySelector('article')||document.querySelector('main')||document.body;art.appendChild(box)}
 var ok=done.indexOf(slug)>-1;box.innerHTML='';var p=document.createElement('p');p.style.margin='0 0 10px';p.textContent=ok?'You completed this lesson. ('+done.length+' of '+SL.length+' done)':'Finished reading? Mark this lesson complete to track your progress.';box.appendChild(p);
 var b=document.createElement('button');b.type='button';b.textContent=ok?'Mark as not complete':'Mark lesson complete';b.style.cssText='background:#0a6a8b;color:#fff;border:0;border-radius:10px;padding:10px 18px;font-size:1rem;cursor:pointer';b.onclick=function(){toggle(!ok)};box.appendChild(b);
 if(!uid){var q=document.createElement('p');q.style.cssText='font-size:.85rem;margin:10px 0 0';q.innerHTML='Saved in this browser only. <a href="/academy/signup/">Sign up free</a> to keep your progress on every device.';box.appendChild(q)}}
function toggle(on){var i=done.indexOf(slug);if(on&&i<0)done.push(slug);if(!on&&i>-1)done.splice(i,1);lset(done);render();
 if(uid&&sb){var row={user_id:uid,course_slug:'ai-essentials',lesson_key:slug,status:on?'completed':'in_progress',last_position:on?20:0,completed_at:on?new Date().toISOString():null};
  sb.from('academy_lesson_progress').upsert(row,{onConflict:'user_id,course_slug,lesson_key'}).then(function(){})}}
function sync(){
 sb.from('academy_lesson_progress').select('lesson_key,status').eq('course_slug','ai-essentials').then(function(r){if(r.error)return;
  var remote=(r.data||[]).filter(function(x){return x.status==='completed'}).map(function(x){return x.lesson_key});
  var merged=done.slice();remote.forEach(function(k){if(merged.indexOf(k)<0)merged.push(k)});
  var add=merged.filter(function(k){return remote.indexOf(k)<0&&SL.indexOf(k)>-1}).map(function(k){return{user_id:uid,course_slug:'ai-essentials',lesson_key:k,status:'completed',last_position:20,completed_at:new Date().toISOString()}});
  done=merged.filter(function(k){return SL.indexOf(k)>-1});lset(done);render();
  if(add.length)sb.from('academy_lesson_progress').upsert(add,{onConflict:'user_id,course_slug,lesson_key'}).then(function(){})})}
function start(){render();var has=false;try{has=!!localStorage.getItem('sb-rpumhsyepuieqdgbppmh-auth-token')}catch(e){}if(!has)return;
 load(function(){try{sb=window.supabase.createClient('https://rpumhsyepuieqdgbppmh.supabase.co','eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJwdW1oc3llcHVpZXFkZ2JwcG1oIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTIyNjYxNzUsImV4cCI6MjEwNzg0MjE3NX0.eF8X0s_5BAmXol7BTkYTrKh0hSFkoTA5VnYptkCaRW4',{auth:{persistSession:true,autoRefreshToken:true}});
  sb.auth.getSession().then(function(r){if(r.data.session){uid=r.data.session.user.id;sync()}})}catch(e){}})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
