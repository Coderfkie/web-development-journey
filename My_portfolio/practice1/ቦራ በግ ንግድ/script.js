const ADMIN_PIN = "1234"; // <-- አስተዳዳሪ ይህን PIN መቀየር ይችላል

let animals = [];
let transactions = [];
let inquiries = [];
let currentFilter = "ሁሉም";

// ---------- storage helpers ----------
async function loadAll(){
  animals = await getKey('animals', []);
  transactions = await getKey('transactions', []);
  inquiries = await getKey('inquiries', []);
  renderCatalog();
  renderAdmin();
}
async function getKey(key, fallback){
  try{
    const res = await window.storage.get(key, true);
    return res ? JSON.parse(res.value) : fallback;
  }catch(e){ return fallback; }
}
async function setKey(key, value){
  try{
    await window.storage.set(key, JSON.stringify(value), true);
  }catch(e){ console.error('Storage error', e); showToast('⚠️ መረጃ ማስቀመጥ አልተሳካም'); }
}

function showToast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'), 2200);
}

function uid(){ return Date.now().toString(36)+Math.random().toString(36).slice(2,6); }
function fmtBirr(n){ return Number(n||0).toLocaleString('en-US')+' ብር'; }

// ---------- PUBLIC: catalog ----------
function renderCatalog(){
  const types = ["ሁሉም","በግ","ላም","በሬ","አህያ"];
  const bar = document.getElementById('filterBar');
  bar.innerHTML = types.map(t=>`<button class="filter-btn ${t===currentFilter?'active':''}" onclick="setFilter('${t}')">${t}</button>`).join('');

  const avail = animals.filter(a=>a.status!=='sold');
  document.getElementById('tickAvail').textContent = `${avail.length} እንስሳት ዝግጁ`;
  document.getElementById('tickSheep').textContent = `${avail.filter(a=>a.type==='በግ').length} በግ`;
  document.getElementById('tickCattle').textContent = `${avail.filter(a=>a.type==='ላም'||a.type==='በሬ').length} ላም/በሬ`;
  document.getElementById('tickDonkey').textContent = `${avail.filter(a=>a.type==='አህያ').length} አህያ`;

  let list = animals;
  if(currentFilter !== "ሁሉም") list = list.filter(a=>a.type===currentFilter);

  const grid = document.getElementById('catalogGrid');
  if(list.length===0){
    grid.innerHTML = `<div class="empty-note">ለጊዜው በዚህ ምድብ ውስጥ የቀረበ እንስሳ የለም። ቆይተው ይሞክሩ ወይም በቀጥታ ያግኙን።</div>`;
    return;
  }
  const icons = {'በግ':'🐑','ላም':'🐄','በሬ':'🐂','አህያ':'🐴'};
  grid.innerHTML = list.map(a=>`
    <div class="tag-card">
      <div class="tag-hole"></div>
      <div class="tag-photo">
        ${a.photo ? `<img src="${escapeAttr(a.photo)}" alt="${escapeAttr(a.breed||a.type)}" onerror="this.parentElement.innerHTML='${icons[a.type]||'🐾'}'">` : (icons[a.type]||'🐾')}
        <span class="status-pill ${a.status==='sold'?'status-sold':'status-available'}">${a.status==='sold'?'ተሸጧል':'ዝግጁ'}</span>
      </div>
      <div class="tag-body">
        <div class="tag-type">${a.type}</div>
        <h3>${escapeHtml(a.breed) || a.type}</h3>
        <div class="tag-stats">
          <span>ዕድሜ: <b>${a.age||'-'} ወር</b></span>
          <span>ክብደት: <b>${a.weight||'-'} ኪ.ግ</b></span>
        </div>
        <div class="tag-desc">${escapeHtml(a.desc)||''}</div>
        <div class="tag-price-row">
          <div class="tag-price mono">${fmtBirr(a.price)}<br><small>የገበያ ዋጋ</small></div>
          <a href="#contact" class="inquire-btn" onclick="prefillInquiry('${a.type}')">ጠይቅ</a>
        </div>
      </div>
    </div>
  `).join('');
}
function setFilter(t){ currentFilter=t; renderCatalog(); }
function prefillInquiry(type){
  const sel = document.getElementById('inqAnimal');
  if(sel) sel.value = type;
}
function escapeHtml(s){ if(!s) return ''; return s.replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function escapeAttr(s){ return escapeHtml(s); }

// ---------- PUBLIC: contact form ----------
document.getElementById('inquiryForm').addEventListener('submit', async function(e){
  e.preventDefault();
  const inquiry = {
    id: uid(),
    name: document.getElementById('inqName').value.trim(),
    phone: document.getElementById('inqPhone').value.trim(),
    animal: document.getElementById('inqAnimal').value,
    message: document.getElementById('inqMsg').value.trim(),
    date: new Date().toISOString()
  };
  inquiries.unshift(inquiry);
  await setKey('inquiries', inquiries);
  document.getElementById('formSuccessMsg').classList.add('show');
  this.reset();
  setTimeout(()=>document.getElementById('formSuccessMsg').classList.remove('show'), 4000);
  renderAdmin();
});

// ---------- ADMIN: login ----------
function openAdminLogin(){
  document.getElementById('adminOverlay').classList.add('show');
  document.getElementById('pinInput').value='';
  document.getElementById('pinError').textContent='';
  document.getElementById('pinInput').focus();
}
function closeAdminLogin(){ document.getElementById('adminOverlay').classList.remove('show'); }
function checkPin(){
  const val = document.getElementById('pinInput').value;
  if(val === ADMIN_PIN){
    closeAdminLogin();
    document.getElementById('publicSite').style.display='none';
    document.getElementById('adminPanel').classList.add('show');
    renderAdmin();
  } else {
    document.getElementById('pinError').textContent = 'የተሳሳተ PIN ነው፣ እንደገና ይሞክሩ';
  }
}
document.getElementById('pinInput').addEventListener('keydown', e=>{ if(e.key==='Enter') checkPin(); });
function logoutAdmin(){
  document.getElementById('adminPanel').classList.remove('show');
  document.getElementById('publicSite').style.display='block';
}
function viewPublicSite(){
  document.getElementById('publicSite').style.display='block';
  window.scrollTo({top:0});
}

// ---------- ADMIN: tabs ----------
function switchAdminTab(tab){
  document.querySelectorAll('.admin-tab').forEach(b=>b.classList.toggle('active', b.dataset.tab===tab));
  document.querySelectorAll('.admin-tab-panel').forEach(p=>p.style.display='none');
  document.getElementById('tab-'+tab).style.display='block';
}

// ---------- ADMIN: render ----------
function renderAdmin(){
  const income = transactions.filter(t=>t.type==='income').reduce((s,t)=>s+Number(t.amount||0),0);
  const expense = transactions.filter(t=>t.type==='expense').reduce((s,t)=>s+Number(t.amount||0),0);
  document.getElementById('statIncome').textContent = fmtBirr(income);
  document.getElementById('statExpense').textContent = fmtBirr(expense);
  document.getElementById('statNet').textContent = fmtBirr(income-expense);
  document.getElementById('statAvail').textContent = animals.filter(a=>a.status!=='sold').length;
  document.getElementById('statSold').textContent = animals.filter(a=>a.status==='sold').length;
  document.getElementById('statInquiries').textContent = inquiries.length;

  // recent tx (last 6)
  const recent = [...transactions].sort((a,b)=> new Date(b.date)-new Date(a.date)).slice(0,6);
  document.getElementById('recentTxBody').innerHTML = recent.length ? recent.map(t=>`
    <tr>
      <td>${t.date||'-'}</td>
      <td><span class="type-badge" style="color:${t.type==='income'?'#3f7a4d':'#963a2e'}">${t.type==='income'?'ገቢ':'ወጪ'}</span></td>
      <td>${escapeHtml(t.desc)||escapeHtml(t.category)||'-'}</td>
      <td class="mono">${fmtBirr(t.amount)}</td>
    </tr>`).join('') : `<tr class="empty-row"><td colspan="4">ገና ምንም የተመዘገበ የገንዘብ እንቅስቃሴ የለም</td></tr>`;

  // animals table
  const icons = {'በግ':'🐑','ላም':'🐄','በሬ':'🐂','አህያ':'🐴'};
  document.getElementById('animalsTableBody').innerHTML = animals.length ? animals.map(a=>`
    <tr>
      <td>${icons[a.type]||''} ${a.type}</td>
      <td>${escapeHtml(a.breed)||'-'}</td>
      <td>${a.age||'-'} ወር</td>
      <td>${a.weight||'-'} ኪ.ግ</td>
      <td class="mono">${fmtBirr(a.price)}</td>
      <td>
        <select onchange="updateAnimalStatus('${a.id}', this.value)" style="padding:5px;border-radius:4px;">
          <option value="available" ${a.status!=='sold'?'selected':''}>ዝግጁ</option>
          <option value="sold" ${a.status==='sold'?'selected':''}>ተሸጧል</option>
        </select>
      </td>
      <td><button class="btn-del" onclick="deleteAnimal('${a.id}')">🗑 ሰርዝ</button></td>
    </tr>`).join('') : `<tr class="empty-row"><td colspan="7">ገና ምንም እንስሳ አልተመዘገበም</td></tr>`;

  // transactions table
  const sortedTx = [...transactions].sort((a,b)=> new Date(b.date)-new Date(a.date));
  document.getElementById('txTableBody').innerHTML = sortedTx.length ? sortedTx.map(t=>`
    <tr>
      <td>${t.date||'-'}</td>
      <td><span class="type-badge" style="color:${t.type==='income'?'#3f7a4d':'#963a2e'}">${t.type==='income'?'ገቢ':'ወጪ'}</span></td>
      <td>${escapeHtml(t.category)||'-'}</td>
      <td>${escapeHtml(t.desc)||'-'}</td>
      <td class="mono">${fmtBirr(t.amount)}</td>
      <td><button class="btn-del" onclick="deleteTransaction('${t.id}')">🗑</button></td>
    </tr>`).join('') : `<tr class="empty-row"><td colspan="6">ገና ምንም አልተመዘገበም</td></tr>`;

  // inquiries table
  const sortedInq = [...inquiries].sort((a,b)=> new Date(b.date)-new Date(a.date));
  document.getElementById('inquiriesTableBody').innerHTML = sortedInq.length ? sortedInq.map(i=>`
    <tr>
      <td>${new Date(i.date).toLocaleDateString('en-GB')}</td>
      <td>${escapeHtml(i.name)}</td>
      <td>${escapeHtml(i.phone)}</td>
      <td>${escapeHtml(i.animal)}</td>
      <td>${escapeHtml(i.message)||'-'}</td>
      <td><button class="btn-del" onclick="deleteInquiry('${i.id}')">🗑</button></td>
    </tr>`).join('') : `<tr class="empty-row"><td colspan="6">ገና ምንም ጥያቄ አልመጣም</td></tr>`;
}

// ---------- ADMIN: animal CRUD ----------
async function addAnimal(){
  const type = document.getElementById('aType').value;
  const breed = document.getElementById('aBreed').value.trim();
  const age = document.getElementById('aAge').value;
  const weight = document.getElementById('aWeight').value;
  const price = document.getElementById('aPrice').value;
  const photo = document.getElementById('aPhoto').value.trim();
  const desc = document.getElementById('aDesc').value.trim();
  if(!price){ showToast('⚠️ እባክዎ ዋጋ ያስገቡ'); return; }
  animals.unshift({ id:uid(), type, breed, age, weight, price, photo, desc, status:'available' });
  await setKey('animals', animals);
  ['aBreed','aAge','aWeight','aPrice','aPhoto','aDesc'].forEach(id=>document.getElementById(id).value='');
  renderAdmin(); renderCatalog();
  showToast('✓ እንስሳው ተጨምሯል');
}
async function deleteAnimal(id){
  animals = animals.filter(a=>a.id!==id);
  await setKey('animals', animals);
  renderAdmin(); renderCatalog();
}
async function updateAnimalStatus(id, status){
  const a = animals.find(a=>a.id===id);
  if(a) a.status = status;
  await setKey('animals', animals);
  renderAdmin(); renderCatalog();
  showToast(status==='sold' ? '✓ እንደተሸጠ ተመዝግቧል' : '✓ ወደ ዝግጁ ተመልሷል');
}

// ---------- ADMIN: transaction CRUD ----------
async function addTransaction(){
  const type = document.getElementById('tType').value;
  const category = document.getElementById('tCategory').value.trim();
  const desc = document.getElementById('tDesc').value.trim();
  const amount = document.getElementById('tAmount').value;
  const date = document.getElementById('tDate').value || new Date().toISOString().slice(0,10);
  if(!amount){ showToast('⚠️ እባክዎ መጠን ያስገቡ'); return; }
  transactions.unshift({ id:uid(), type, category, desc, amount, date });
  await setKey('transactions', transactions);
  ['tCategory','tDesc','tAmount','tDate'].forEach(id=>document.getElementById(id).value='');
  renderAdmin();
  showToast('✓ ተመዝግቧል');
}
async function deleteTransaction(id){
  transactions = transactions.filter(t=>t.id!==id);
  await setKey('transactions', transactions);
  renderAdmin();
}
async function deleteInquiry(id){
  inquiries = inquiries.filter(i=>i.id!==id);
  await setKey('inquiries', inquiries);
  renderAdmin();
}

loadAll();
