const ids = ['Name','Role','Info','Sum','Exp','Edu','Ski'];
window.onload = () => { ids.forEach(k => { const v = localStorage.getItem('kv3_' + k); if (v) document.getElementById('f' + k).value = v; }); run(); };
function setLang(l) {
  const t = dict[l];
  document.getElementById('bDemo').textContent = t.demo; document.getElementById('bClear').textContent = t.clr; document.getElementById('bPdf').textContent = t.pdf;
  document.getElementById('lPhoto').textContent = t.ph; document.getElementById('lPers').textContent = t.pe;
  document.getElementById('lSum').textContent = document.getElementById('hSum').textContent = t.su;
  document.getElementById('lExp').textContent = document.getElementById('hExp').textContent = t.ex;
  document.getElementById('lEdu').textContent = document.getElementById('hEdu').textContent = t.ed;
  document.getElementById('lSki').textContent = document.getElementById('hSki').textContent = t.sk;
}
function col(c, el) { document.documentElement.style.setProperty('--cv', c); document.querySelectorAll('.dot').forEach(d => d.classList.remove('active')); el.classList.add('active'); }
function setTpl(t, el) { document.getElementById('cvPaper').className = 'paper tpl-' + t; document.querySelectorAll('.t-btn').forEach(b => b.classList.remove('active')); el.classList.add('active'); }
function loadImg(e) { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { const img = document.getElementById('oImg'); img.src = r.result; img.style.display = 'block'; }; r.readAsDataURL(f); }function run() {
  ids.forEach(k => localStorage.setItem('kv3_' + k, document.getElementById('f' + k).value));
  document.getElementById('oName').textContent = document.getElementById('fName').value || 'Your Full Name';
  document.getElementById('oRole').textContent = document.getElementById('fRole').value || 'Target Job Title';
  document.getElementById('oInfo').textContent = document.getElementById('fInfo').value || 'email@domain.com • +1 234 567 890 • City';
  document.getElementById('oSum').textContent = document.getElementById('fSum').value || 'Motivated professional with strong problem-solving skills and experience delivering quality results.';
  document.getElementById('oExp').textContent = document.getElementById('fExp').value || 'Company Name — Role (2024 - Present)\n• Improved team workflow and delivered key projects.';
  document.getElementById('oEdu').textContent = document.getElementById('fEdu').value || 'University Name — Bachelor\'s Degree (2020 - 2024)';
  const box = document.getElementById('oSki'); box.innerHTML = '';
  const arr = document.getElementById('fSki').value ? document.getElementById('fSki').value.split(',') : ['Communication', 'Teamwork'];
  arr.forEach(s => { if (s.trim()) { const sp = document.createElement('span'); sp.className = 'tag'; sp.textContent = s.trim(); box.appendChild(sp); } });
}function demo() {
  document.getElementById('fName').value = 'Daniel Carter'; document.getElementById('fRole').value = 'Product Designer';
  document.getElementById('fInfo').value = 'daniel@email.com • +1 415 890 2311 • San Francisco, USA';
  document.getElementById('fSum').value = 'Creative Product Designer with 4+ years of experience building clean user interfaces.';
  document.getElementById('fExp').value = 'CloudFlow — Lead Designer (2023 - Present)\n• Boosted user engagement by 40% across web and mobile.';
  document.getElementById('fEdu').value = 'University of California — B.A. Interaction Design (2018 - 2022)';
  document.getElementById('fSki').value = 'UI/UX Design, Figma, HTML/CSS, Prototyping, Leadership'; run();
}
function wipe() { if (confirm('Clear all?')) { ids.forEach(k => { document.getElementById('f' + k).value = ''; localStorage.removeItem('kv3_' + k); }); document.getElementById('oImg').style.display='none'; run(); } }
