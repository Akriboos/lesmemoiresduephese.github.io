const fs = require('fs');
const fp = 'C:/Users/A-Daniel Ryan/Desktop/以弗所的回忆/index.html';
let html = fs.readFileSync(fp, 'utf8');

// Find the Kallion dialogue block start and end
const startMarker = '/* ── Kallion对话系统 ── */';
const endMarker = '/* ── 进入首页 ── */';

const startIdx = html.indexOf(startMarker);
const endIdx = html.indexOf(endMarker);
if (startIdx === -1 || endIdx === -1) {
  console.log('ERROR: markers not found', startIdx, endIdx);
  process.exit(1);
}

console.log('Start:', startIdx, 'End:', endIdx);

const newBlock = `/* ── Kallion对话系统 ── */
const DIALOGUES=[
  {
    gr:'χαίρετε, ὦ ξένε, οὐ γάρ σε πρότερον εἶδον ποτε, ἀλλά μοι λέγε πόθεν ἔρχεσθαι καί τίνα πατρίδα ἔχειν;',
    zh:'你好，陌生人。我从前从未见过你——请告诉我，你从何处来，你的故土在何方？',
    choices:[
      {label:'α.',gr:'Ἀπ’ Ἐφέσου τῆς σῆς πόλεως ἥκω, φίλος δέ σοι ἐγώ εἰμι. τίς δέ σύ;',
       zh:'我从以弗所——你的这座城——来，朋友。但你是谁？'},
      {label:'β.',gr:'Μακρόθεν ἀφίγμαι, βούλομαι δέ τήνδε τήν πόλιν θεωρεῖν. προάγε δή.',
       zh:'我自远方而来，想把这座城看个究竟。你前头带路吧。'},
      {label:'γ.',gr:'Ἄνθρωπος πᾶς ξεῖνος ἐν τῷ κόσμῳ· οὐκ ἄξιον τήν ἐμήν πατρίδα πυνθάνεσθαι.',
       zh:'人本就是世间的异乡人——不必问我的故乡。'}
    ]
  },
  {
    gr:'Ἐγώ Καλλίων, πατρός μέν Καλλισθένους, μητρός δέ Ῥοδοκλείας. τήν γάρ πόλιν ταύτην οἰκῶ ἐν τῇ ἄκρᾳ, ὅπου τό τῆς Ἀρτέμιδος ἱερόν. ἐγώ δέ ἐν λόγοις καί μουσικῇ τέρπομαι, ὁρῶν τά τῆς ἡμέρας γιγνόμενα καί ἐμαυτόν σκοπῶν.',
    zh:'我叫Kallion，父亲是Καλλισθένης，母亲是Ῥοδοκλεία。我住在高城之上，就在阿尔忒弥斯神庙旁。我以言辞与音乐自娱，注视着白日所行之事，又反观自身。',
    choices:[
      {label:'α.',gr:'Τόιγαρῦν σὺ μέν ἐν τῇ πόλει μέν’· ἐγώ δέ βούλομαι τά ἱερά καί τάς ὁδούς θεωρεῖν.',
       zh:'那么你就留在城里吧——我想先去看神殿和街道。'},
      {label:'β.',gr:'Εἶεν· ἐπεὶ σὺ τοιοῦτος εἶ, ἕποι’ ἄν ἐμοί καί ἐγώ σοί, ἵνα τήν πόλιν κοινῇ θεωρῶμεν.',
       zh:'好。既然你是这样的人，你我同行吧，一同把这座城看个遍。'},
      {label:'γ.',gr:'Τί δέ ἐστιν ἀνθρώπου βίος, εἰ μή βούλει μετά τῶν φίλων λέγειν;',
       zh:'若不愿与友同游交谈，人生又有何意义？'}
    ]
  },
  {
    gr:'Ἀκούω. ἡ γάρ Ἔφεσος αὕτη, ὡς ὁρᾷς, ὑπό μέν τοῦ ὕδατος κειμένη, ὑπό δέ τῶν λιμένων εἰς θάλατταν. ἐν μέσῳ μέν ἡ ἀγορά, ὑπό δέ τάς ὁδούς τάς στοάς καί τά ἱερά ἵδρυται. εἰ δέ βούλει, πρόασι σε ἐγώ ἐπί τό θέατρον, ὅπου οἱ Ἕλληνες ἀείδουσιν.',
    zh:'你听着。以弗所这座城，如你所见，傍水而建，港口通向大海。中央是广场，街道两侧立着柱廊与神殿。你若愿意，我便带你上剧院去——那里希腊人常在歌唱。',
    choices:[
      {label:'α.',gr:'Πρόαγε· ἡ γάρ ἀγορά με νῦν πρῶτον τέρπει.',
       zh:'走吧。先让我看看这广场。'},
      {label:'β.',gr:'Εἰς τό θέατρον ἴωμεν, ἔπειτα γάρ καί τά ἱερά ὀψόμεθα.',
       zh:'先去剧院，然后再去看神殿。'},
      {label:'γ.',gr:'Ἐγώ μέν ἀρεσκόμενος ὑπό τῆς σῆς φωνῆς, ἕπομαί σοι ὅπου ἄν ἄγῃς.',
       zh:'我已为你的言语所悦，你引我去哪里，我便去哪里。'}
    ]
  },
  {
    gr:'Ἄνδρα γενναῖον ἐν κινδύνῳ δεῖ γνωρίζειν, ὡς Πίνδαρος φησίν. ἀλλά σύ γε, ὦ ξεῖνε, εἴ καί μηδέν ἡμῖν κοινόν ἔχεις, ὅμως τολμᾷς εἰς τήν πόλιν ταύτην ἀφικνέσθαι. λέγε δή, τί ἐστιν ὅ σύ ζητεῖς;',
    zh:'品达有言："高贵之人须在危险中方能识得。"但你这陌生人，即便与我素无交情，也敢来到这座城。告诉我，你究竟在寻找什么？',
    choices:[
      {label:'α.',gr:'Ζητῶ μέν οὐδέν ἄλλο ἤ τήν μνήμην τῶν γενομένων ἐν τῇ πόλει ταύτῃ.',
       zh:'我所寻别无他物——唯有这座城所经历的一切的记忆。'},
      {label:'β.',gr:'Ζητῶ τόν βίον, ὅν πως ἐγώ ὀφείλω ζῆν.',
       zh:'我在寻找我应当如何度过的人生。'},
      {label:'γ.',gr:'Ζητῶ οὐδέν· ἡ γάρ ψυχή ἡ ἐμή οἶδεν ὅποι πορεύεσθαι.',
       zh:'我什么也不寻。我的灵魂自知道该往何处去。'}
    ]
  }
];

let dialogueStep=0;
let dialogueDone=false;
const chatCol=document.getElementById('chatCol');

function showDialogue(){
  const dp=document.getElementById('dialogue-page');
  dp.classList.add('show');
  chatCol.innerHTML='';
  dialogueStep=0;
  setTimeout(renderKallionLine,500);
}

function makeBubble(speaker,gr,zh){
  const b=document.createElement('div');
  b.className='bubble '+speaker;
  b.innerHTML=
    '<button class="toggle-zh">显示中译</button>'+
    '<div class="bubble-text">'+gr+'</div>'+
    '<div class="bubble-zh">'+zh+'</div>';
  b.querySelector('.toggle-zh').addEventListener('click',function(e){
    e.stopPropagation();
    b.classList.toggle('zh-on');
    this.textContent=b.classList.contains('zh-on')?'隐藏中译':'显示中译';
  });
  chatCol.appendChild(b);
  chatCol.scrollTop=chatCol.scrollHeight;
  requestAnimationFrame(()=>requestAnimationFrame(()=>b.classList.add('show')));
  return b;
}

function renderKallionLine(){
  const d=DIALOGUES[dialogueStep];
  makeBubble('kallion',d.gr,d.zh);
  setTimeout(renderChoices,900);
}

function renderChoices(){
  const d=DIALOGUES[dialogueStep];
  const wrap=document.createElement('div');
  wrap.className='choices';
  d.choices.forEach((c,i)=>{
    const btn=document.createElement('button');
    btn.className='choice-btn';
    btn.innerHTML='<span class="choice-label">'+c.label+'</span>'+c.gr;
    btn.addEventListener('click',()=>{
      wrap.remove();
      makeBubble('player',c.gr,c.zh);
      dialogueStep++;
      if(dialogueStep>=DIALOGUES.length){
        setTimeout(finishDialogue,1200);
      } else {
        setTimeout(renderKallionLine,1000);
      }
    });
    wrap.appendChild(btn);
  });
  chatCol.appendChild(wrap);
  chatCol.scrollTop=chatCol.scrollHeight;
  setTimeout(()=>{
    wrap.querySelectorAll('.choice-btn').forEach((b,i)=>{
      setTimeout(()=>b.classList.add('show'),i*200);
    });
  },100);
  const dots=document.getElementById('progressDots');
  dots.innerHTML='';
  for(let i=0;i<DIALOGUES.length;i++){
    const dot=document.createElement('div');
    dot.className='dot'+(i<dialogueStep?' done':'')+(i===dialogueStep?' active':'');
    dots.appendChild(dot);
  }
}

function finishDialogue(){
  dialogueDone=true;
  const dp=document.getElementById('dialogue-page');
  dp.classList.remove('show');
  document.getElementById('main').classList.add('reveal');
  const cityLink=document.querySelector('nav.topbar a[data-page="city"]');
  cityLink.classList.add('locked');
}

`;

html = html.substring(0, startIdx) + newBlock + html.substring(endIdx);
fs.writeFileSync(fp, html, 'utf8');
console.log('Replaced OK. New length:', html.length);
