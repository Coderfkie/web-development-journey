let state = { sales: [], expenses: [] };
const todayStr = () => new Date().toISOString().slice(0,10);
const fmt = n => Number(n||0).toLocaleString('en-US') + ' ብር';

async function loadData(){
  try{
    const s = localStorage.getItem('talla-sales');
    state.sales = s ? JSON.parse(s) : [];
  }catch(e){ state.sales = []; }
  try{
    const e = localStorage.getItem('talla-expenses');
    state.expenses = e ? JSON.parse(e) : [];
  }catch(e){ state.expenses = []; }
}
async function saveSales(){
  try{ localStorage.setItem('talla-sales', JSON.stringify(state.sales)); }
  catch(e){ console.error('save sales failed', e); alert('ውሂብ ማስቀመጥ አልተሳካም'); }
}
async function saveExpenses(){
  try{ localStorage.setItem('talla-expenses', JSON.stringify(state.expenses)); }
  catch(e){ console.error('save expenses failed', e); alert('ውሂብ ማስቀመጥ አልተሳካም'); }
}

function uid(){ return Date.now().toString(36) + Math.random().toString(36).slice(2,7); }

// ---------- TABS ----------
document.querySelectorAll('.tab-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
    document.querySelectorAll('.tabpage').forEach(p=>p.classList.add('hidden'));
    btn.classList.add('active');
    document.getElementById('tab-'+btn.dataset.tab).classList.remove('hidden');
    renderAll();
  });
});

// ---------- SALES FORM ----------
const sDate = document.getElementById('s-date');
sDate.value = todayStr();
let selectedType = 'ጣሳ', selectedPrice = 30;

document.querySelectorAll('.type-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.type-btn').forEach(b=>b.classList.remove('selected'));
    btn.classList.add('selected');
    selectedType = btn.dataset.type;
    selectedPrice = Number(btn.dataset.price);
    updateSalesTotal();
  });
});
const sQty = document.getElementById('s-qty');
document.getElementById('s-qty-minus').addEventListener('click', ()=>{
  sQty.value = Math.max(1, Number(sQty.value||1) - 1);
  updateSalesTotal();
});
document.getElementById('s-qty-plus').addEventListener('click', ()=>{
  sQty.value = Number(sQty.value||1) + 1;
  updateSalesTotal();
});
sQty.addEventListener('input', updateSalesTotal);
function updateSalesTotal(){
  const qty = Math.max(1, Number(sQty.value||1));
  document.getElementById('s-total').textContent = fmt(qty * selectedPrice);
}
updateSalesTotal();

const sCredit = document.getElementById('s-credit');
sCredit.addEventListener('change', ()=>{
  document.getElementById('s-customer-wrap').classList.toggle('hidden', !sCredit.checked);
});

document.getElementById('s-submit').addEventListener('click', async ()=>{
  const date = sDate.value || todayStr();
  const qty = Math.max(1, Number(sQty.value||1));
  const credit = sCredit.checked;
  const customer = document.getElementById('s-customer').value.trim();
  if(credit && !customer){
    alert('እባክዎ የደንበኛውን ስም ያስገቡ');
    return;
  }
  const total = qty * selectedPrice;
  const sale = {
    id: uid(),
    date,
    type: selectedType,
    qty,
    unitPrice: selectedPrice,
    total,
    paid: !credit,
    paidDate: credit ? null : date,
    customer: credit ? customer : null
  };
  state.sales.push(sale);
  await saveSales();
  document.getElementById('s-customer').value = '';
  sCredit.checked = false;
  document.getElementById('s-customer-wrap').classList.add('hidden');
  sQty.value = 1;
  updateSalesTotal();
  renderAll();
});

// ---------- EXPENSE FORM ----------
const eDate = document.getElementById('e-date');
eDate.value = todayStr();
const eItem = document.getElementById('e-item');
eItem.addEventListener('change', ()=>{
  document.getElementById('e-other-wrap').classList.toggle('hidden', eItem.value !== 'ሌላ');
});
document.getElementById('e-submit').addEventListener('click', async ()=>{
  const date = eDate.value || todayStr();
  let item = eItem.value;
  if(item === 'ሌላ'){
    const other = document.getElementById('e-other').value.trim();
    if(!other){ alert('እባክዎ የወጪውን ስም ይግለጹ'); return; }
    item = other;
  }
  const amount = Number(document.getElementById('e-amount').value);
  if(!amount || amount <= 0){ alert('እባክዎ ትክክለኛ የገንዘብ መጠን ያስገቡ'); return; }
  const note = document.getElementById('e-note').value.trim();
  state.expenses.push({ id: uid(), date, item, amount, note });
  await saveExpenses();
  document.getElementById('e-amount').value = '';
  document.getElementById('e-note').value = '';
  document.getElementById('e-other').value = '';
  renderAll();
});

// ---------- CLEAR ALL ----------
document.getElementById('clearBtn').addEventListener('click', async ()=>{
  if(!confirm('እርግጠኛ ነዎት ሁሉንም ውሂብ መሰረዝ ይፈልጋሉ? ይህ ተግባር መመለስ አይቻልም።')) return;
  state = { sales: [], expenses: [] };
  await saveSales();
  await saveExpenses();
  renderAll();
});

// ---------- RENDER HELPERS ----------
function isSameDay(d1, d2){ return d1 === d2; }
function monthOf(d){ return d.slice(0,7); }

function renderSalesList(){
  const today = todayStr();
  const list = document.getElementById('s-list');
  const todays = state.sales.filter(s => s.date === today).sort((a,b)=> b.id.localeCompare(a.id));
  if(todays.length === 0){
    list.innerHTML = '<div class="empty-msg">ዛሬ ገና ሽያጭ አልተመዘገበም</div>';
    return;
  }
  list.innerHTML = todays.map(s => `
    <div class="entry">
      <div>
        <div class="main">${s.type} × ${s.qty}${s.customer ? ' — ' + escapeHtml(s.customer) : ''}</div>
        <div class="meta">${s.paid ? 'ተከፍሏል' : 'በዱቤ'}</div>
      </div>
      <div style="display:flex;align-items:center;gap:8px;">
        <div class="amt ${s.paid ? 'income' : 'unpaid'}">${fmt(s.total)}</div>
        <button class="del-btn" data-del-sale="${s.id}">✕</button>
      </div>
    </div>
  `).join('');
  list.querySelectorAll('[data-del-sale]').forEach(btn=>{
    btn.addEventListener('click', async ()=>{
      if(!confirm('ይህን ሽያጭ መሰረዝ ይፈልጋሉ?')) return;
      state.sales = state.sales.filter(s => s.id !== btn.dataset.delSale);
      await saveSales();
      renderAll();
    });
  });
}

function renderExpenseList(){
  const today = todayStr();
  const list = document.getElementById('e-list');
  const todays = state.expenses.filter(e => e.date === today).sort((a,b)=> b.id.localeCompare(a.id));
  if(todays.length === 0){
    list.innerHTML = '<div class="empty-msg">ዛሬ ገና ወጪ አልተመዘገበም</div>';
    return;
  }
  list.innerHTML = todays.map(e => `
    <div class="entry">
      <div>
        <div class="main">${escapeHtml(e.item)}</div>
        ${e.note ? `<div class="meta">${escapeHtml(e.note)}</div>` : ''}
      </div>
      <div style="display:flex;align-items:center;gap:8px;">
        <div class="amt expense">${fmt(e.amount)}</div>
        <button class="del-btn" data-del-exp="${e.id}">✕</button>
      </div>
    </div>
  `).join('');
  list.querySelectorAll('[data-del-exp]').forEach(btn=>{
    btn.addEventListener('click', async ()=>{
      if(!confirm('ይህን ወጪ መሰረዝ ይፈልጋሉ?')) return;
      state.expenses = state.expenses.filter(e => e.id !== btn.dataset.delExp);
      await saveExpenses();
      renderAll();
    });
  });
}

function renderDebtList(){
  const list = document.getElementById('debt-list');
  const unpaid = state.sales.filter(s => !s.paid).sort((a,b)=> a.id.localeCompare(b.id));
  if(unpaid.length === 0){
    list.innerHTML = '<div class="empty-msg">ምንም ያልተከፈለ ዱቤ የለም 🎉</div>';
    return;
  }
  list.innerHTML = unpaid.map(s => `
    <div class="entry">
      <div>
        <div class="main">${escapeHtml(s.customer || 'ስም አልተመዘገበም')}</div>
        <div class="meta">${s.date} — ${s.type} × ${s.qty}</div>
      </div>
      <div style="display:flex;align-items:center;gap:8px;">
        <div class="amt unpaid">${fmt(s.total)}</div>
        <button class="pay-btn" data-pay="${s.id}">ተከፍሏል</button>
      </div>
    </div>
  `).join('');
  list.querySelectorAll('[data-pay]').forEach(btn=>{
    btn.addEventListener('click', async ()=>{
      const s = state.sales.find(x => x.id === btn.dataset.pay);
      if(!s) return;
      s.paid = true;
      s.paidDate = todayStr();
      await saveSales();
      renderAll();
    });
  });
}

function renderDashboard(){
  const today = todayStr();
  const todayIncome = state.sales.filter(s => s.paidDate === today).reduce((a,s)=>a+s.total,0);
  const todayExpense = state.expenses.filter(e => e.date === today).reduce((a,e)=>a+e.amount,0);
  document.getElementById('d-today-income').textContent = fmt(todayIncome);
  document.getElementById('d-today-expense').textContent = fmt(todayExpense);
  document.getElementById('d-today-profit').textContent = fmt(todayIncome - todayExpense);
  const debt = state.sales.filter(s => !s.paid).reduce((a,s)=>a+s.total,0);
  document.getElementById('d-debt').textContent = fmt(debt);

  const thisMonth = monthOf(today);
  const mIncome = state.sales.filter(s => s.paidDate && monthOf(s.paidDate) === thisMonth).reduce((a,s)=>a+s.total,0);
  const mExpense = state.expenses.filter(e => monthOf(e.date) === thisMonth).reduce((a,e)=>a+e.amount,0);
  document.getElementById('m-income').textContent = fmt(mIncome);
  document.getElementById('m-expense').textContent = fmt(mExpense);
  document.getElementById('m-profit').textContent = fmt(mIncome - mExpense);

  // last 7 days bars
  const days = [];
  for(let i=6;i>=0;i--){
    const d = new Date();
    d.setDate(d.getDate()-i);
    days.push(d.toISOString().slice(0,10));
  }
  const dayVals = days.map(d => ({
    d,
    income: state.sales.filter(s=>s.paidDate===d).reduce((a,s)=>a+s.total,0),
    expense: state.expenses.filter(e=>e.date===d).reduce((a,e)=>a+e.amount,0)
  }));
  const maxVal = Math.max(1, ...dayVals.map(v => Math.max(v.income, v.expense)));
  const bars = document.getElementById('weekBars');
  bars.innerHTML = dayVals.map(v => {
    const incH = Math.round((v.income/maxVal)*80);
    const expH = Math.round((v.expense/maxVal)*80);
    const wd = new Date(v.d).toLocaleDateString('am-ET',{weekday:'short'});
    return `<div class="bar-col">
      <div class="bar-stack">
        <div class="bar income" style="height:${incH}px" title="ገቢ ${v.income}"></div>
        <div class="bar expense" style="height:${expH}px" title="ወጪ ${v.expense}"></div>
      </div>
      <div class="lbl">${v.d.slice(5)}</div>
    </div>`;
  }).join('');
}

function renderReport(){
  const from = document.getElementById('r-from').value;
  const to = document.getElementById('r-to').value;
  if(!from || !to) return;
  const salesInRange = state.sales.filter(s => s.paidDate && s.paidDate >= from && s.paidDate <= to);
  const expInRange = state.expenses.filter(e => e.date >= from && e.date <= to);
  const income = salesInRange.reduce((a,s)=>a+s.total,0);
  const expense = expInRange.reduce((a,e)=>a+e.amount,0);
  document.getElementById('r-income').textContent = fmt(income);
  document.getElementById('r-expense').textContent = fmt(expense);
  document.getElementById('r-profit').textContent = fmt(income - expense);

  const allSoldInRange = state.sales.filter(s => s.date >= from && s.date <= to);
  document.getElementById('r-qty-tasa').textContent = allSoldInRange.filter(s=>s.type==='ጣሳ').reduce((a,s)=>a+s.qty,0);
  document.getElementById('r-qty-koda').textContent = allSoldInRange.filter(s=>s.type==='ኮዳ').reduce((a,s)=>a+s.qty,0);
}

const rFrom = document.getElementById('r-from');
const rTo = document.getElementById('r-to');
function setDefaultRange(){
  const d = new Date();
  const first = new Date(d.getFullYear(), d.getMonth(), 1).toISOString().slice(0,10);
  rFrom.value = first;
  rTo.value = todayStr();
}
setDefaultRange();
rFrom.addEventListener('change', renderReport);
rTo.addEventListener('change', renderReport);

function escapeHtml(str){
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function renderAll(){
  renderDashboard();
  renderSalesList();
  renderExpenseList();
  renderDebtList();
  renderReport();
}

// ---------- INIT ----------
(async function init(){
  await loadData();
  document.getElementById('loadingMsg').classList.add('hidden');
  document.getElementById('appRoot').classList.remove('hidden');
  renderAll();
})();