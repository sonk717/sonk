(() => {
 const $ = s => document.querySelector(s);
 const root = document.documentElement;
 const styles = $('#styles'), choose = $('#choose'), menu = $('#menu'), nav = $('#nav');
 const setOpen = (button, value) => {
   button.setAttribute('aria-expanded', String(value));
   if (button === choose) styles.hidden = !value;
   else nav.classList.toggle('open', value);
 };
 const close = () => {setOpen(choose,false);setOpen(menu,false)};
 for(const btn of [choose,menu]) btn.onclick=()=>{
   const state = btn.getAttribute('aria-expanded') !== 'true';
   close();setOpen(btn,state);
 };
 document.addEventListener('click',e=>{if(!e.target.closest('.tools'))close()});
 const options = [...styles.querySelectorAll('button')];
 function select(style) {
   root.dataset.style = style;
   for (const option of options) option.setAttribute('aria-pressed',String(option.dataset.choice===style));
   try {localStorage.setItem('sonk.style',style)} catch {}
   for(const a of document.querySelectorAll('a[href]')) {
     if (a.protocol==='file:' || (a.origin===location.origin && location.search.includes('style='))) {
       const u=new URL(a.href);u.searchParams.set('style',style);a.href=u;
     }
   }
 }
 select(root.dataset.style);
 for(const option of options) option.onclick=()=>{
   select(option.dataset.choice);
   if (location.search.includes('style=')) {
     const u=new URL(location.href);u.searchParams.set('style',option.dataset.choice);
     try {history.replaceState(null,'',u)} catch {}
   }
   close(); choose.focus();
 };
 const dialog = $('#search'), input = $('#search input');
 const entries = [...document.querySelectorAll('#results a')];
 function filter() {
   const q=input.value.trim().toLowerCase();
   for (const a of entries) a.hidden=!(a.textContent+' '+a.dataset.text).toLowerCase().includes(q);
   $('#results p').hidden=entries.some(a=>!a.hidden);
 }
 input.oninput=filter;
 input.onkeydown=e=>{if(e.key==='Enter') entries.find(a=>!a.hidden)?.click()};
 $('#find').onclick=()=>{close();input.value='';filter();dialog.showModal();input.focus()};
 $('#search button').onclick=()=>dialog.close();
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
 document.addEventListener('keydown',e=>{
   if(e.key==='Escape')close();
   if(!dialog.open && (e.key==='/' || ((e.metaKey || e.ctrlKey) && e.key==='k'))){
     e.preventDefault();$('#find').click();
   }
 });
})();
