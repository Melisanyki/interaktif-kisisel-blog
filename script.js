//DATA
const posts = [
  {
    id: 1,
    tag: "CSS 🎨",
    title: "CSS ile Hayatı Renklendirmek",
    emoji: "🎨",
    date: "10 Nisan 2026",
    summary: "Sıkıcı tasarımlardan kurtulup pastel tonlar ve animasyonlarla sayfaları nasıl daha eğlenceli yapabileceğimi keşfettim.",
    body: `
      <p>Bugün CSS'in sadece renk ve yazı tipi değiştirmekten ibaret olmadığını, sayfaya ruh katan sihirli bir değnek olduğunu anladım.</p>
      <p>Her şey Savaş hocamın ödeviyle başladı. Animasyonlar üzerine kafa patlatırken aslında ne kadar yaratıcı bir alan olduğunu fark ettim. Bir elemana <code>animation: bounce 2s infinite</code> yazınca o elementin gerçekten hayat bulması gerçekten heyecan verici.</p>
      <pre>@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50%       { transform: translateY(-14px); }
}</pre>
      <h2>Pastel Palet 🌸</h2>
      <p>Görsel sanatlarla ilgilenen biriyim, renk teorisine de ilgim var. Pastel tonların rahatlatıcı fakat eğlenceli olduklarını düşününüyorum bu yüzden blog sayfamda değerlendirmek istedim.</p>
      <p>Hocam bana "eğlenceli ve renkli" bir kişisel blog yapmamı söylediğinde bu kadarını yapabileceğimi beklemiyordum. Sonunda çok keyif aldım. Artık her projeye daha fazla renk ve ruh katacağım. 🌸</p>
    `
  },
  {
    id: 2,
    tag: "Debugging 🐛",
    title: "İlk JavaScript Bug'ım ve Ben",
    emoji: "🐛",
    date: "16 Nisan 2026",
    summary: "< ve > ve hızlı yazmak",
    body: `
      <p>Web tasarım dersini almadan önce javascript de kullanarak bir web sitesi geliştirmiştim. İlk frontend deneyimimidi ve her şey çok karmaşık görünüyordu.
      "< ve >" sembollerini fark etmeden sürekli ters yapıyordum. Hala bazen aynı hatayı yapıyorum</p>
    `
  },
  {
    id: 3,
    tag: "JavaScript",
    title: "DOM Manipülasyonu",
    emoji: "",
    date: "18 Nisan 2026",
    summary: "document.querySelector ile tanıştığımda web tasarım olayı epey kolaylaştı.",
    body: `
      <>HTML'i öğrenirken her şey statikti. Sonra JavaScript dersine girdim ve <code>document.querySelector</code> ile tanıştım.
      İlk kez bir butona tıklayıp sayfada bir şeylerin değiştiğini gördüğümde bunu kim yazdı diye baktım. Benim yazdığıma inanamadım.
      Şimdi bu blog sayfasındaki her etkileşim benim yazdığım JavaScript ile çalışıyor.</p>
    `
  },
  {
    id: 4,
    tag: "Öğrenme 📚",
    title: "Stack Overflow Önemli",
    emoji: "📚",
    date: "20 Nisan 2026",
    summary: "İnternetten kod kopyalamak mı? Onun yerine nasıl okuyup anlayacağımı öğrendim.",
    body: `
      <p>Bir süre kod yazarken Stack Overflow'dan kopyala-yapıştır yapıyordum. Sonra bir şey fark ettim: kodu çalıştırıyordum ama neden çalıştığını bilmiyordum.
      Şimdi sorun şu ki anlayarak yazmadığın kod bir sonraki projede sana yardım etmiyor. Her seferinde aynı şeyi aratmak zorunda kalıyorsun. Şimdi bir cevap gördüğümde
      önce okuyorum, sonra kendi versiyonumu yazıyorum. Bazen daha kötü çıkıyor, ama öğreniyorum. Bu çok daha değerli. 🌱</p>
    `
  },
  {
    id: 5,
    tag: "CSS 🎨",
    title: "Flexbox",
    date: "22 Nisan 2026",
    summary: "Floatlar ve marginler falan boğuşurken Flexbox öğrendim ve hayatım kolaylaştı.",
    body: `
      <p>Eskiden bir şeyi ortala demek için 10 farklı yöntem denerdim. Hiçbirinin mantığı yoktu benim için. Sonra Flexbox öğrendim ve sorunum çözüldü.</p>
      <pre>display: flex;
justify-content: center;
align-items: center;</pre>
      <p>Bu üç satır ile bir elementi hem yatay hem dikey ortalamanın mümkün olduğunu öğrendim.</p>
      Artık layoutlarım daha düzenli ve kodum daha temiz.</p>
    `
  },

];

const allTags = ['Tümü', ...new Set(posts.map(p => p.tag))];

//STATE
let currentPage = 'home';
let prevPage = 'home';
let currentPostId = null;
let currentFilter = 'Tümü';
let blogPage = 1;
const POSTS_PER_PAGE = 4;
let gameScore = 0;
let bestScore = 0;
let gameLevel = 1;
let bugInterval = null;
let totalBugScore = 0;

//PAGE NAVIGATION
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + id).classList.add('active');
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  const nb = document.getElementById('nav-' + id);
  if (nb) nb.classList.add('active');
  prevPage = currentPage;
  currentPage = id;
  if (id === 'blog') renderBlog();
  if (id === 'game') startGame();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goBack() {
  showPage(prevPage === 'post' ? 'blog' : prevPage);
}

//OPEN POST IN MODAL
function openPostInModal(id) {
  const post = posts.find(p => p.id === id);
  if (!post) return;

  const modalHtml = `
    <div class="tag" style="display: inline-block; background: var(--blue-pale); color: var(--purple); border-radius: 12px; padding: 4px 14px; font-size: 0.8rem; font-weight: 700; margin-bottom: 1rem;">${post.tag}</div>
    <h2 style="font-family: 'Pacifico', cursive; color: var(--pink); font-size: 1.6rem; margin-bottom: 0.5rem;">${post.title} ${post.emoji}</h2>
    <p style="font-size: 0.82rem; color: var(--text-muted); font-weight: 600; margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 2px dashed var(--pink-light);">📅 ${post.date}</p>
    <div class="post-body" style="text-align: left; font-size: 0.95rem;">${post.body}</div>
  `;

  showModal(modalHtml);
}

//Eski yöntem yedek olarak tutuyorum
function openPost(id) {
  const post = posts.find(p => p.id === id);
  if (!post) return;
  currentPostId = id;
  document.getElementById('postTag').textContent = post.tag;
  document.getElementById('postTitle').textContent = post.title + ' ' + post.emoji;
  document.getElementById('postMeta').textContent = '📅 ' + post.date;
  document.getElementById('postBody').innerHTML = post.body;

  const idx = posts.findIndex(p => p.id === id);
  const prev = posts[idx - 1];
  const next = posts[idx + 1];
  const prevBtn = document.getElementById('prevPostBtn');
  const nextBtn = document.getElementById('nextPostBtn');
  prevBtn.disabled = !prev;
  nextBtn.disabled = !next;
  document.getElementById('prevPostTitle').textContent = prev ? prev.title : '';
  document.getElementById('nextPostTitle').textContent = next ? next.title : '';

  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-post').classList.add('active');
  prevPage = currentPage;
  currentPage = 'post';
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function navigatePost(dir) {
  const idx = posts.findIndex(p => p.id === currentPostId);
  const next = posts[idx + dir];
  if (next) openPost(next.id);
}

//HOME FEATURED
function renderHome() {
  const grid = document.getElementById('featuredGrid');
  const featured = posts.slice(0, 3);
  grid.innerHTML = featured.map(p => `
    <div class="post-card" onclick="openPostInModal(${p.id})">
      <div class="tag">${p.tag}</div>
      <h3>${p.emoji} ${p.title}</h3>
      <span class="date">📅 ${p.date}</span>
      <p>${p.summary}</p>
      <button class="read-btn">Devamını Oku 🌸</button>
    </div>
  `).join('');
}

//BLOG PAGE
function renderBlog() {
  renderFilters();
  renderBlogList();
  renderPagination();
}

function renderFilters() {
  const row = document.getElementById('filterRow');
  row.innerHTML = allTags.map(tag => `
    <button class="filter-chip ${tag === currentFilter ? 'active' : ''}"
      onclick="setFilter('${tag}')">${tag}</button>
  `).join('');
}

function setFilter(tag) {
  currentFilter = tag;
  blogPage = 1;
  renderBlog();
}

function filteredPosts() {
  if (currentFilter === 'Tümü') return posts;
  return posts.filter(p => p.tag === currentFilter);
}

function renderBlogList() {
  const fp = filteredPosts();
  const start = (blogPage - 1) * POSTS_PER_PAGE;
  const pagePosts = fp.slice(start, start + POSTS_PER_PAGE);
  const list = document.getElementById('blogList');
  if (pagePosts.length === 0) {
    list.innerHTML = '<p style="text-align:center;color:var(--text-muted);padding:3rem">Bu kategoride yazı yok henüz 🌸</p>';
    return;
  }
  list.innerHTML = pagePosts.map(p => `
    <div class="blog-item" onclick="openPostInModal(${p.id})">
      <div class="info">
        <div class="tag">${p.tag}</div>
        <h3>${p.emoji} ${p.title}</h3>
        <span class="date">📅 ${p.date}</span>
        <p>${p.summary}</p>
      </div>
      <div class="arrow">→</div>
    </div>
  `).join('');
}

function renderPagination() {
  const total = Math.ceil(filteredPosts().length / POSTS_PER_PAGE);
  if (total <= 1) { document.getElementById('pagination').innerHTML = ''; return; }
  let html = `<button class="page-btn nav-p" onclick="goToPage(${blogPage-1})" ${blogPage===1?'disabled':''}>←</button>`;
  for (let i = 1; i <= total; i++) {
    html += `<button class="page-btn ${i===blogPage?'active':''}" onclick="goToPage(${i})">${i}</button>`;
  }
  html += `<button class="page-btn nav-p" onclick="goToPage(${blogPage+1})" ${blogPage===total?'disabled':''}>→</button>`;
  document.getElementById('pagination').innerHTML = html;
}

function goToPage(n) {
  const total = Math.ceil(filteredPosts().length / POSTS_PER_PAGE);
  if (n < 1 || n > total) return;
  blogPage = n;
  renderBlogList();
  renderPagination();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

//BUG GAME
function startGame() {
  if (bugInterval) clearInterval(bugInterval);
  gameScore = 0;
  gameLevel = 1;
  updateGameUI();
  scheduleBugMove();
  moveBug();
}

function getSpeed() {
  return Math.max(350, 1200 - (gameLevel - 1) * 120);
}

function scheduleBugMove() {
  if (bugInterval) clearInterval(bugInterval);
  bugInterval = setInterval(moveBug, getSpeed());
}

function moveBug() {
  const area = document.getElementById('gameArea');
  const bug = document.getElementById('gameBug');
  if(!area) return;
  const maxX = area.offsetWidth - 50;
  const maxY = area.offsetHeight - 50;
  bug.style.left = Math.random() * maxX + 'px';
  bug.style.top = Math.random() * maxY + 'px';
}

function updateGameUI() {
  document.getElementById('gameScore').textContent = gameScore;
  document.getElementById('gameLevel').textContent = gameLevel;
  if (gameScore > bestScore) {
    bestScore = gameScore;
    document.getElementById('gameBest').textContent = bestScore;
  }
  const progress = gameScore % 5;
  document.getElementById('levelBar').style.width = (progress / 5 * 100) + '%';
  document.getElementById('levelProgress').textContent = progress + '/5';
}

document.getElementById('gameBug').addEventListener('click', function(e) {
  e.stopPropagation();
  gameScore++;
  totalBugScore++;
  document.getElementById('totalScore').textContent = totalBugScore;

  const newLevel = Math.floor(gameScore / 5) + 1;
  if (newLevel !== gameLevel) {
    gameLevel = newLevel;
    scheduleBugMove();
    showModal(`<h2 style="color:var(--pink);font-family:'Pacifico',cursive">Seviye ${gameLevel}! 🎉</h2><p style="margin-top:0.8rem;color:#666">Böcek artık daha hızlı! Devam et!</p>`);
  }

  updateGameUI();

  const popup = document.createElement('div');
  popup.className = 'fixed-popup';
  popup.textContent = 'FIXED! 🛠️';
  popup.style.left = e.offsetX + 'px';
  popup.style.top = e.offsetY + 'px';
  document.getElementById('gameArea').appendChild(popup);
  setTimeout(() => popup.remove(), 900);

  moveBug();
});

//FLOWERS ON CLICK
const flowerEmojis = ['🌸','🌺','🌼','🌷','✨','💖','🍀','⭐'];
document.addEventListener('click', function(e) {
  if (e.target.closest('#gameBug') || e.target.closest('.modal-backdrop')) return;
  const f = document.createElement('div');
  f.className = 'click-flower';
  f.textContent = flowerEmojis[Math.floor(Math.random() * flowerEmojis.length)];
  f.style.left = e.clientX + 'px';
  f.style.top = e.clientY + 'px';
  document.body.appendChild(f);
  setTimeout(() => f.remove(), 1200);
});

//STARS
(function createStars() {
  const frag = document.createDocumentFragment();
  for (let i = 0; i < 60; i++) {
    const s = document.createElement('div');
    s.className = 'star';
    const size = Math.random() * 3 + 5; 
    
    // Yükseklik ve genişlik
    s.style.cssText = `left:${Math.random()*100}vw;top:${Math.random()*100}vh;width:${size}px;height:${size}px;animation-duration:${Math.random()*6+4}s;animation-delay:${Math.random()*3}s`;
    
    frag.appendChild(s);
  }
  document.body.appendChild(frag);
})();

//MODAL
function showModal(html) {
  document.getElementById('modalContent').innerHTML = html;
  document.getElementById('modal').classList.add('open');
}
function closeModal() {
  document.getElementById('modal').classList.remove('open');
}
document.getElementById('modal').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

//INIT
//Başlangıç tetikleyicilerini buraya ekledim
document.addEventListener('DOMContentLoaded', () => {
    renderHome();
});