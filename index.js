'use strict';
const menu=document.querySelector('.menu'),nav=document.querySelector('nav');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('open')}));
const filters=[...document.querySelectorAll('[data-filter]')],cards=[...document.querySelectorAll('.project')],search=document.querySelector('#search'),result=document.querySelector('#result'),empty=document.querySelector('#empty');
let active='Todos';
const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
function render(){let count=0;const q=normalize(search.value);cards.forEach(c=>{const show=(active==='Todos'||c.dataset.category===active)&&normalize(c.dataset.search).includes(q);c.hidden=!show;if(show)count++});filters.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===active)));result.textContent=count+' '+(count===1?'projeto':'projetos');empty.hidden=count!==0;}
filters.forEach(b=>b.addEventListener('click',()=>{active=b.dataset.filter;render()}));search.addEventListener('input',render);document.querySelector('#reset').addEventListener('click',()=>{active='Todos';search.value='';render();search.focus()});document.querySelector('#year').textContent=new Date().getFullYear();
