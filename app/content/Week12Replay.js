'use client';
import { useEffect } from 'react';

export default function Week12Replay() {
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const teams = JSON.parse(document.getElementById('rank-data').textContent);
    const get = id => document.getElementById(id);
    const svg = document.querySelector('.chartscroll svg');
    const tracks = [...svg.querySelectorAll('.track')];
    const week = get('week'), follow = get('follow'), play = get('play');
    const highlights = {
      1:'Bobby opened the season in first. Henny opened it in last.',
      2:'Dan took first. Farrar was eleventh with a long climb ahead.',
      3:'Pat reached first. Catyn sat on the six-team cut line.',
      4:'Pat and Ben held first and second for the second week running.',
      5:'Dan returned to first. Farrar moved from tenth to seventh.',
      6:'Mike jumped from eleventh to second in the reconstructed standings.',
      7:'Pat moved back into first and has held it ever since.',
      8:'Farrar rose to second. Bobby held the last playoff spot, with Mike seventh and Ben tenth.',
      9:'Ben jumped four places and claimed sixth. Mike slipped to eighth.',
      10:'Mike returned to seventh, one place behind Ben.',
      11:'Ben held sixth at 6–5. Mike was 5–6, a game and 294.97 season points behind.',
      12:'Mike caught Ben at 6–6. Ben still owns sixth by 205.44 points. Henny is one win back.'
    };
    let hovering = null, timer = null;
    function draw() {
      const w = Number(week.value), chosen = hovering ?? (follow.value === '' ? null : Number(follow.value));
      get('week-label').textContent = w;
      tracks.forEach((track,i) => {
        track.classList.toggle('muted', chosen !== null && chosen !== i);
        track.classList.toggle('selected', chosen === i);
        track.querySelectorAll('path').forEach((p,j) => p.style.display = j < w-1 ? '' : 'none');
        track.querySelectorAll('circle').forEach((p,j) => p.style.display = j < w ? '' : 'none');
        const label = track.querySelector('text'), rank = teams[i].rank[w-1];
        label.setAttribute('x',57+65*(w-1)); label.setAttribute('y',56+(rank-1)*28);
        label.textContent = rank + ' · ' + teams[i].manager;
        track.setAttribute('aria-label', teams[i].team+', week '+w+', rank '+rank);
      });
      if (chosen === null) {
        get('journey-title').textContent = 'Around the league · Week '+w;
        get('journey-copy').textContent = highlights[w];
      } else {
        const t = teams[chosen], r = t.rank[w-1], change = w === 1 ? 0 : t.rank[w-2]-r;
        const status = w === 1 ? 'Opening rank.' : change === 0 ? 'Held the same place.' : 'Moved '+(change>0?'up ':'down ')+Math.abs(change)+' from No. '+t.rank[w-2]+'.';
        get('journey-title').textContent = t.team+' · Week '+w+' · No. '+r;
        get('journey-copy').textContent = status+' '+(w === 12 ? t.note : 'Best rank through this week: No. '+Math.min(...t.rank.slice(0,w))+'.');
      }
      if (!timer) play.textContent = w === 12 ? 'Replay season' : 'Play from here';
    }
    function stop() {clearInterval(timer); timer=null;}
    play.addEventListener('click', () => {
      if (timer) {stop();draw();return;}
      if (+week.value === 12) week.value=1;
      play.textContent='Pause replay';
      timer=setInterval(() => {
        week.value=Number(week.value)+1;
        if (+week.value === 12) stop();
        draw();
      },1000);
      draw();
    }, { signal });
    week.addEventListener('input', () => {stop();hovering=null;draw();}, { signal });
    follow.addEventListener('change', () => {hovering=null;draw();}, { signal });
    tracks.forEach((g,i) => {
      g.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch'){hovering=i;draw();}}, { signal });
      g.addEventListener('pointerleave',()=>{hovering=null;draw();}, { signal });
      g.addEventListener('focus',()=>{hovering=i;draw();}, { signal });
      g.addEventListener('blur',()=>{hovering=null;draw();}, { signal });
      const pin=()=>{follow.value=String(i);hovering=null;draw();};
      g.addEventListener('click',pin, { signal });
      g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pin();}}, { signal });
    });
    document.addEventListener('visibilitychange',()=>{if(document.hidden){stop();draw();}}, { signal });
    svg.dataset.enhanced='true'; svg.setAttribute('role','group');
    get('chart-controls').hidden=false;get('journey').hidden=false;
    draw();
    return () => { stop(); controller.abort(); };
  }, []);
  return null;
}
