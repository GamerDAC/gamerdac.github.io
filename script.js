const modal=document.getElementById('gameModal');
const openButtons=[document.getElementById('openGame'),document.getElementById('openGameText')].filter(Boolean);
const closeButtons=[document.getElementById('closeGame'),document.getElementById('closeGameSide')].filter(Boolean);
const libraryMain=document.querySelector('.library-main');
const popover=document.getElementById('libraryPopover');
const popoverContent=document.getElementById('popoverContent');
function openGameDetails(){modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';document.getElementById('closeGame').focus()}
function closeGameDetails(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow='';closePopover();const opener=document.getElementById('openGame');if(opener)opener.focus()}
function showPopover(title,body){popoverContent.innerHTML=`<h3>${title}</h3>${body}`;popover.classList.add('open');popover.setAttribute('aria-hidden','false')}
function closePopover(){popover.classList.remove('open');popover.setAttribute('aria-hidden','true')}
function openSettings(){showPopover('LIBRARY SETTINGS',`<p>Adjust the game library display.</p><label class="setting-row">Compact banner <input id="compactToggle" type="checkbox" ${libraryMain.classList.contains('compact-library')?'checked':''}></label><label class="setting-row">Reduce motion <input id="motionToggle" type="checkbox" ${document.body.classList.contains('reduce-motion')?'checked':''}></label>`);document.getElementById('compactToggle').addEventListener('change',e=>libraryMain.classList.toggle('compact-library',e.target.checked));document.getElementById('motionToggle').addEventListener('change',e=>document.body.classList.toggle('reduce-motion',e.target.checked))}
openButtons.forEach(button=>button.addEventListener('click',openGameDetails));
closeButtons.forEach(button=>button.addEventListener('click',closeGameDetails));
document.getElementById('closePopover').addEventListener('click',closePopover);
document.getElementById('openSettings').addEventListener('click',openSettings);
document.getElementById('openSettingsTop').addEventListener('click',openSettings);
document.getElementById('openHelp').addEventListener('click',()=>showPopover('NEONARENA SUPPORT',`<p>Launch the game in a new tab. If it does not load, try a current version of Chrome, Brave, Firefox, or Safari.</p><p><a href="https://freefpsgame.onrender.com" target="_blank" rel="noopener">OPEN NEONARENA DIRECTLY ↗</a></p>`));
document.getElementById('libraryHome').addEventListener('click',()=>{closeGameDetails();location.hash='#home'});
document.getElementById('libraryGame').addEventListener('click',()=>{closePopover();libraryMain.scrollTo({top:0,behavior:'smooth'})});
modal.addEventListener('click',e=>{if(e.target===modal)closeGameDetails()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&popover.classList.contains('open'))closePopover();else if(e.key==='Escape'&&modal.classList.contains('open'))closeGameDetails()});


// Tap and Change Lite details screen (kept independent from the NEONARENA modal)
const tapModal = document.getElementById('tapGameModal');
const openTapDetails = document.getElementById('openTapDetails');
const closeTapDetails = document.getElementById('closeTapDetails');
function openTapGameDetails() {
  if (!tapModal) return;
  tapModal.classList.add('open');
  tapModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  if (closeTapDetails) closeTapDetails.focus();
}
function closeTapGameDetails() {
  if (!tapModal) return;
  tapModal.classList.remove('open');
  tapModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (openTapDetails) openTapDetails.focus();
}
if (openTapDetails) openTapDetails.addEventListener('click', openTapGameDetails);
if (closeTapDetails) closeTapDetails.addEventListener('click', closeTapGameDetails);
if (tapModal) {
  tapModal.addEventListener('click', event => {
    if (event.target === tapModal) closeTapGameDetails();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && tapModal.classList.contains('open')) closeTapGameDetails();
  });
}

const closeTapGameSide = document.getElementById('closeTapGameSide');
if (closeTapGameSide) closeTapGameSide.addEventListener('click', closeTapGameDetails);
const tapLibraryHome = document.getElementById('tapLibraryHome');
if (tapLibraryHome) tapLibraryHome.addEventListener('click', closeTapGameDetails);
