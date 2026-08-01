const tones={A:'#438b6b',B:'#c18a27',C:'#448697',D:'#875b91'};
const labels={A:'運用 AI 學習',B:'負責任使用 AI',C:'運用 AI 解決問題',D:'AI 無法取代的能力'};
const students=[
['A-1-IV-1','理解AI工具以提升專業學習成效','依專業領域與任務需求，理解AI工具基本原理，評估並選用適切工具，提升學習與工作效能。','AI應用素養／AI工具應用'],
['A-2-IV-1','建立AI賦能自主學習與終身學習能力','運用後設認知與批判思維，將AI有策略地融入自主學習歷程，持續精進個人能力。','終身學習／場景整合'],
['B-1-IV-1','具備專業領域之AI倫理與法規素養','理解並遵循智慧財產權、個資保護及使用規範，清楚揭露AI使用方式與範圍。','AI應用素養'],
['B-2-IV-1','具備AI資安與風險意識','辨識資料安全、偏見與誤判等風險，理解模型限制並具備資訊查證能力。','數據識讀與治理'],
['B-3-IV-1','具備價值判斷與當責能力','理解AI對個人、專業、產業與社會的影響，提出專業判斷並對決策後果負責。','協作與領導'],
['C-1-IV-1','運用AI分析與解決問題的能力','運用AI整理背景、釐清變項與限制，結合專業知識判讀驗證，形成解決方案。','AI工具應用'],
['C-2-IV-1','強化邏輯思維及跨領域整合能力','理解資料來源、模型運作與推論限制，統合跨域知識產生系統性方案。','程式語言／模型訓練'],
['C-3-IV-1','專業導向的人機協作策劃與流程優化能力','統合AI輔助作業環境，回饋錯誤與偏見，評估介入品質與風險。','AI服務開發'],
['D-1-IV-1','善用AI提升判斷與決策力','在AI協力過程中依循專業與倫理自主判斷，承擔結果責任。','業務問題解決'],
['D-2-IV-1','AI協作中的同理心與職場互動能力','理解並尊重他人觀點與需求，考量不同族群與社會情境。','協作與領導'],
['D-3-IV-1','對真實世界的洞察與創意整合能力','善用AI但不受其限制，結合生活體驗、真實問題與多元觀點進行實踐。','創意與人文整合']
];
const teachers=[
['A-1-II-1','運用AI提升教學成效','選用適切AI工具融入備課、教材、活動與評量，制定AI使用規範。','AI應用素養／工具應用'],['A-2-II-1','運用AI促進專業成長與終身學習','以學習歷程分析持續優化課程內容、教學設計與多元評量。','終身學習'],
['B-1-II-1','確保學術誠信與AI倫理法規素養','建立課程AI規範，引導學生遵守學術誠信、智財權與個資保護。','AI倫理法規'],['B-2-II-1','AI資安風險管理與資訊查核','辨識教學、研究及行政情境的資安風險並採取管理措施。','數據識讀與治理'],['B-3-II-1','理解AI應用之社會影響與當責責任','評估偏見、不公平與價值立場，承擔教學決策責任。','協作與領導'],
['C-1-II-1','跨領域整合與人機協作問題設計','設計具專業脈絡的學習情境，引導學生與AI互動形成方案。','AI工具應用'],['C-2-II-1','專業AI人機協作的批判驗證','以專業知識驗證AI方案，辨識脈絡限制與潛在風險。','程式語言／模型訓練'],
['D-1-II-1','人機協作環境中的價值判斷與決策','引導學生區分事實、AI推論與人類價值。','業務問題解決'],['D-2-II-1','在專業領域落實社會關懷與同理心','探討AI對治理、公共價值與社會正義的影響。','協作與領導'],['D-3-II-1','建立對真實世界的洞察力與創造力','靈活運用AI提出教學或產學創新作為。','產學創新']
];
const courses=[
['資訊科技與生活議題：AI共創探究','共同教育委員會','A','普及型'],['Python AI程式設計入門','共同教育委員會','AC','普及型'],['生成式AI實務應用','共同教育委員會','AC','普及型'],['生成式AI與人文應用','共同教育委員會','AD','普及型'],['音樂AI基礎程式設計','共同教育委員會','C','進階型'],['音樂AI演算法設計與聲音合成','共同教育委員會','C','進階型'],['當AI遇見生成藝術','共同教育委員會','AD','普及型'],['AI生成試算表進階應用與程式設計','共同教育委員會','AC','普及型'],['資料科學在教育上的應用','共同教育委員會','C','進階型'],['運動數據分析與AI應用','共同教育委員會','C','普及型'],['數據視覺化與溝通','共同教育委員會','AC','普及型'],['學習分析工具實務應用','共同教育委員會','A','普及型'],['遊戲程式設計與AI輔助開發','共同教育委員會','C','進階型'],['生醫與健康數據分析','共同教育委員會','C','普及型'],['跨域整合文本分析與程式設計','共同教育委員會','AC','普及型'],['數位敘事與學習科技','共同教育委員會','AD','普及型'],['人工智慧','資訊工程學系','C','進階型'],['人工智慧導論','資訊工程學系','AC','進階型'],['資料探勘','資訊工程學系','C','進階型'],['資料視覺化','資訊工程學系','AC','進階型'],['預測學習','資訊工程學系','C','進階型'],['資安分析及風險管理','資訊工程學系','B','進階型'],['AI暨元宇宙敘事學分學程','文學院','AD','進階型'],['AI與數位藝術學分學程','藝術學院','AD','進階型'],['教育大數據微學分學程','共同教育委員會','AC','進階型']
];
const strategies=['建立跨院課程地圖治理機制','補強「負責任使用AI」全校性課程','師資培育學院正式開設AI融入教學專門課程','建立普及型與進階型學習路徑導引機制','強化產業認證接軌','教師AI增能學分化'];
const recommended=[['AI倫理與資訊安全通識課程','B-1-IV-1、B-2-IV-1','普及型'],['AI融入教學設計','A-1-II-1、C-1-II-1','教師增能'],['AI提示工程與人機協作實務','A-2-IV-1、C-3-IV-1','普及型'],['AI服務開發專題','C-2-IV-1、C-3-IV-1','進階型'],['AI與社會影響：政策、法規與倫理思辨','B-3-IV-1、D-1-IV-1、D-3-IV-1','普及型'],['個人AI能力評估與學習歷程實作','A-2-IV-1','普及型'],['跨領域AI專題實習','C-3-IV-1、D-1-IV-1','進階型'],['AI教學設計工作坊學分化課程','教師 A／B／C／D 全面向','教師增能']];
let role='student';let saved=JSON.parse(localStorage.getItem('ai-course-assessments')||'[]');
const $=s=>document.querySelector(s);const $$=s=>[...document.querySelectorAll(s)];
function go(id){$$('.view,.nav-item').forEach(x=>x.classList.remove('active'));$('#'+id).classList.add('active');$(`.nav-item[data-view="${id}"]`)?.classList.add('active');$('#page-title').textContent={dashboard:'課程治理總覽',assessment:'課程指標健檢',indicators:'能力指標庫',courses:'臺師大課程地圖',report:'課程精進建議'}[id];window.scrollTo({top:0,behavior:'smooth'});if(id==='report')renderReport()}
$$('[data-view],[data-go]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.view||b.dataset.go)));
function ability(code){return code[0]}
function renderAssessment(){const data=$('#audience').value==='teacher'?teachers:students;$('#assessment-items').innerHTML=data.map((x,i)=>`<div class="assessment-row"><div class="indicator-code">${x[0]}</div><p><strong>${x[1]}</strong><br><span class="muted">${x[2]}</span></p><div class="score-options">${[0,1,2,3].map(n=>`<input type="radio" name="score-${i}" id="s-${i}-${n}" value="${n}" ${n===0?'checked':''}><label for="s-${i}-${n}">${n}</label>`).join('')}</div></div>`).join('')}
$('#audience').addEventListener('change',renderAssessment);renderAssessment();
$('#fill-demo').addEventListener('click',()=>{$$('.assessment-row').forEach((r,i)=>r.querySelector(`input[value="${[2,3,2,1][i%4]}"]`).checked=true)});
$('#assessment-form').addEventListener('reset',()=>setTimeout(renderAssessment));
$('#assessment-form').addEventListener('submit',e=>{e.preventDefault();const data=$('#audience').value==='teacher'?teachers:students;const scores=data.map((_,i)=>Number($(`input[name="score-${i}"]:checked`).value));const record={id:Date.now(),name:$('#course-name').value,department:$('#department').value,path:$('#path').value,audience:$('#audience').value,scores,date:new Date().toLocaleDateString('zh-TW')};saved.push(record);localStorage.setItem('ai-course-assessments',JSON.stringify(saved));const total=Math.round(scores.reduce((a,b)=>a+b,0)/(scores.length*3)*100);const groups='ABCD'.map(k=>{const vals=scores.filter((_,i)=>ability(data[i][0])===k);return[k,Math.round(vals.reduce((a,b)=>a+b,0)/(vals.length*3)*100)]});const low=[...groups].sort((a,b)=>a[1]-b[1])[0];$('#result-card').classList.remove('hidden');$('#result-card').innerHTML=`<div class="result-grid"><div><div class="result-score">${total}</div><small>整體對應度／100</small></div><div><h3>${record.name} · 健檢完成</h3><ul>${groups.map(g=>`<li>${g[0]} ${labels[g[0]]}：${g[1]}%</li>`).join('')}</ul><p>優先精進面向：<strong>${low[0]} ${labels[low[0]]}</strong>。建議加入可觀察的學習任務與過程導向評量。</p></div></div>`;updateDashboard();showToast('健檢已儲存於此裝置')});
function aggregate(){const sums={A:0,B:0,C:0,D:0},counts={A:0,B:0,C:0,D:0};saved.forEach(r=>{const data=r.audience==='teacher'?teachers:students;r.scores.forEach((s,i)=>{const k=ability(data[i][0]);sums[k]+=s;counts[k]+=3})});return Object.fromEntries('ABCD'.split('').map(k=>[k,counts[k]?Math.round(sums[k]/counts[k]*100):0]))}
function updateDashboard(){const agg=aggregate();$('#assessment-count').textContent=saved.length;$('#coverage-bars').innerHTML='ABCD'.split('').map(k=>`<div class="bar-row"><span>${k} ${labels[k]}</span><div class="bar-track"><div class="bar-fill" style="width:${agg[k]}%;background:${tones[k]}"></div></div><strong>${agg[k]}%</strong></div>`).join('')}
function renderIndicators(){const data=role==='student'?students:teachers;const q=$('#indicator-search').value.toLowerCase();$('#indicator-list').innerHTML=data.filter(x=>x.join(' ').toLowerCase().includes(q)).map(x=>`<article class="indicator-card" style="--tone:${tones[ability(x[0])]}"><span class="code">${x[0]}</span><h3>${x[1]}</h3><p>${x[2]}</p><span class="tag">${labels[ability(x[0])]}</span><span class="tag">${x[3]}</span></article>`).join('')||'<p>找不到符合的指標。</p>'}
$$('[data-role]').forEach(b=>b.addEventListener('click',()=>{$$('[data-role]').forEach(x=>x.classList.remove('active'));b.classList.add('active');role=b.dataset.role;renderIndicators()}));$('#indicator-search').addEventListener('input',renderIndicators);
function renderCourses(filter='all') {const list=courses.filter(c=>filter==='all'||c[2].includes(filter));$('#course-total').textContent=`共 ${list.length} 門／學程`;$('#course-list').innerHTML=list.map(c=>`<article class="course-card"><span class="path-tag">${c[3]}</span><p>${c[1]}</p><h3>${c[0]}</h3><div class="ability-dots">${'ABCD'.split('').map(k=>`<span class="${c[2].includes(k)?'on':''}">${k}</span>`).join('')}</div></article>`).join('')}
$$('#course-filters button').forEach(b=>b.addEventListener('click',()=>{$$('#course-filters button').forEach(x=>x.classList.remove('active'));b.classList.add('active');renderCourses(b.dataset.filter)}));
function renderReport(){const agg=aggregate();const low=[...Object.entries(agg)].sort((a,b)=>a[1]-b[1])[0];$('#priority-summary').innerHTML=saved.length?`<h3>目前首要缺口：${low[0]} ${labels[low[0]]}（${low[1]}%）</h3><p>依 ${saved.length} 筆健檢結果，建議優先補強此面向，並將指標明確寫入學習成果、教學活動與評量規準。</p>`:`<h3>尚未建立校本健檢資料</h3><p>請先完成至少一門課程健檢；下方先呈現 V4 指引所列的整體精進策略。</p>`;$('#strategy-list').innerHTML=strategies.map((s,i)=>`<article class="strategy"><b>${i+1}</b><div><h4>${s}</h4><p>${['每學年盤點各院課程與能力面向，公開對照地圖。','補足倫理、隱私、查證與當責等普及型能力。','將工作坊轉化為教育學程正式課程。','於選課系統提供能力導向之修課查詢。','整合iPAS等認證資格與課程銜接。','建立系統性研習學分課程或微學程。'][i]}</p></div></article>`).join('');$('#recommended-list').innerHTML=recommended.map(r=>`<article class="recommended"><span>${r[2]} · ${r[1]}</span><h4>${r[0]}</h4><p>回應現有課程缺口，並銜接附件之能力指標與人才路徑。</p></article>`).join('')}
$('#export-btn').addEventListener('click',()=>{const blob=new Blob([JSON.stringify({exportedAt:new Date().toISOString(),assessments:saved},null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='ai-course-compass-data.json';a.click();URL.revokeObjectURL(a.href);showToast('資料已匯出')});
function showToast(t){$('#toast').textContent=t;$('#toast').classList.add('show');setTimeout(()=>$('#toast').classList.remove('show'),2200)}
updateDashboard();renderIndicators();renderCourses();renderReport();
