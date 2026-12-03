const appWindow = document.getElementById('appWindow');
const backdrop = document.getElementById('windowBackdrop');
const windowTitle = document.getElementById('windowTitle');
const windowContent = document.getElementById('windowContent');
const closeWindow = () => { appWindow.classList.remove('open'); backdrop.classList.remove('open'); };
document.getElementById('closeWindow').addEventListener('click', closeWindow);
backdrop.addEventListener('click', closeWindow);
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeWindow(); });

document.getElementById('dateLabel').textContent = new Date().toLocaleDateString('en-US',{weekday:'long'}).toUpperCase();
document.getElementById('surpriseButton').addEventListener('click', () => {
  const messages = ['You are made of stardust ✧','A little sparkle looks good on you ♡','Today is yours to dream big','Keep creating your own magic ✦','Sending you a pocket full of sunshine'];
  document.getElementById('statusMessage').textContent = messages[Math.floor(Math.random()*messages.length)];
});

function openApp(name){
  const apps = {
    music: {title:'MUSIC PLAYER', html: musicApp()},
    browser: {title:'DREAM BROWSER', html: browserApp()},
    games: {title:'VIDEO GAMES', html: gamesApp()},
    calendar: {title:'MY CALENDAR', html: calendarApp()},
    gallery: {title:'MY GALLERY', html: galleryApp()}
  };
  const app = apps[name]; if(!app) return;
  windowTitle.textContent = app.title; windowContent.innerHTML = app.html;
  appWindow.classList.add('open'); backdrop.classList.add('open');
  if(name==='games') setupGame();
  if(name==='calendar') setupCalendar();
  if(name==='music') setupMusic();
  if(name==='browser') setupBrowser();
  if(name==='gallery') setupGallery();
}
document.querySelectorAll('[data-app]').forEach(button => button.addEventListener('click',()=>openApp(button.dataset.app)));

function musicApp(){return `<div style="text-align:center"><h3>Your little soundtrack</h3><p>Choose an audio file from your device to play it here.</p><div class="music-disc">♫</div><input id="musicFile" type="file" accept="audio/*"><audio id="audioPlayer" controls style="display:block;width:100%;margin-top:18px"></audio><p class="browser-note">Your music stays on your device; this page does not upload it.</p></div>`}
function setupMusic(){const input=document.getElementById('musicFile');input.addEventListener('change',()=>{const file=input.files[0];if(file){const player=document.getElementById('audioPlayer');player.src=URL.createObjectURL(file);player.play().catch(()=>{});}})}
function browserApp(){return `<h3>Explore the web</h3><p>Enter a website address. Some websites do not allow themselves to open inside another page; use the new-tab link if that happens.</p><div class="tool-row"><input id="webAddress" type="text" placeholder="https://example.com" style="flex:1;min-width:170px"><button id="goWebsite">GO</button></div><p id="browserStatus" class="browser-note">Try a site such as https://www.wikipedia.org</p><iframe class="browser-frame" id="webFrame" title="Website preview" src="about:blank"></iframe><p><a id="openNewTab" target="_blank" rel="noopener">Open website in a new tab ↗</a></p>`}
function setupBrowser(){const go=()=>{let value=document.getElementById('webAddress').value.trim();if(!value)return;if(!/^https?:\\/\\//i.test(value))value='https://'+value;try{const url=new URL(value);if(!['http:','https:'].includes(url.protocol))throw new Error();document.getElementById('webFrame').src=url.href;document.getElementById('openNewTab').href=url.href;document.getElementById('browserStatus').textContent='If the preview is blank, this website may block embedded viewing.';}catch(e){document.getElementById('browserStatus').textContent='Please enter a valid website address.';}};document.getElementById('goWebsite').addEventListener('click',go);document.getElementById('webAddress').addEventListener('keydown',e=>{if(e.key==='Enter')go();});}
function gamesApp(){return `<h3>A tiny star-catching game</h3><p>Click the star as many times as you can. No timer — just for fun!</p><div class="game-box"><div class="game-score">STARS COLLECTED: <strong id="score">0</strong></div><button class="game-target" id="starTarget" aria-label="Collect star">✦</button><div><button class="action-button" id="resetGame">START AGAIN</button></div></div>`}
function setupGame(){let score=0;const scoreEl=document.getElementById('score');document.getElementById('starTarget').addEventListener('click',()=>{score++;scoreEl.textContent=score;});document.getElementById('resetGame').addEventListener('click',()=>{score=0;scoreEl.textContent=score;});}
function calendarApp(){return `<h3>Your month at a glance</h3><p id="monthLabel"></p><div class="calendar-layout" id="calendarGrid"></div><p class="browser-note">Today's date is highlighted. Your calendar is a simple view and does not sync to an online account.</p>`}
function setupCalendar(){const now=new Date();document.getElementById('monthLabel').textContent=now.toLocaleDateString('en-US',{month:'long',year:'numeric'});const grid=document.getElementById('calendarGrid');['SUN','MON','TUE','WED','THU','FRI','SAT'].forEach(day=>{const el=document.createElement('span');el.textContent=day;el.style.fontSize='9px';el.style.fontWeight='800';grid.appendChild(el);});const first=new Date(now.getFullYear(),now.getMonth(),1).getDay();const count=new Date(now.getFullYear(),now.getMonth()+1,0).getDate();for(let i=0;i<first;i++){grid.appendChild(document.createElement('span'));}for(let d=1;d<=count;d++){const el=document.createElement('span');el.textContent=d;if(d===now.getDate())el.className='today';grid.appendChild(el);}}
function galleryApp(){return `<h3>Your memory gallery</h3><p>Select pictures from your device to preview them here. They are not uploaded or saved to a server.</p><input id="galleryFiles" type="file" accept="image/*" multiple><div class="memory-grid" id="memoryGrid" style="margin-top:15px"><div class="memory-tile">✧ your</div><div class="memory-tile">♡ memories</div><div class="memory-tile">✦ go here</div></div>`}
function setupGallery(){document.getElementById('galleryFiles').addEventListener('change',e=>{const grid=document.getElementById('memoryGrid');grid.innerHTML='';[...e.target.files].forEach(file=>{if(!file.type.startsWith('image/'))return;const tile=document.createElement('div');tile.className='memory-tile';const img=document.createElement('img');img.alt=file.name;img.src=URL.createObjectURL(file);tile.appendChild(img);grid.appendChild(tile);});});}
