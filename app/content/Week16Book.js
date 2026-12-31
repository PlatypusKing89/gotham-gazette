'use client';
import {useEffect} from 'react';
import { useIssueReader } from './useIssueReader';
import { useReadingHistory } from './ReadingHistory';

function enhanceFinale(){
  const book=document.getElementById('book');
  if(!book||book.classList.contains('readybook'))return;
  const select=book.querySelector('#manager');
  const groups=[...book.querySelectorAll('details.chapter')];
  const ctl=document.createElement('button');
  ctl.type='button';
  ctl.className='jsbtn';
  const visible=()=>groups.filter(g=>getComputedStyle(g).display!=='none');
  const setLabel=()=>{ctl.textContent=visible().every(g=>g.open)?'Collapse all':'Expand all'};
  const selectManager=()=>{groups.forEach((g,i)=>g.open=(select.value!=='all'||i===0));setLabel()};
  const toggleAll=()=>{const current=visible(), open=!current.every(g=>g.open);current.forEach(g=>g.open=open);setLabel()};
  ctl.addEventListener('click',toggleAll);
  select.addEventListener('change',selectManager);
  groups.forEach(g=>g.addEventListener('toggle',setLabel));
  book.classList.add('readybook');book.querySelector('.booktools').append(ctl);setLabel();
  return ()=>{ctl.remove();book.classList.remove('readybook');groups.forEach(g=>g.removeEventListener('toggle',setLabel));select.removeEventListener('change',selectManager);ctl.removeEventListener('click',toggleAll)};
}

export default function Week16Book() {
  useIssueReader();
  useEffect(enhanceFinale, []);
  useReadingHistory();
  return null;
}
