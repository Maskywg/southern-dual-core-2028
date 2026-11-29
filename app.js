const topics = [
['地方失利，為何再往中央？','在綠營優勢選區取得四成多選票，是值得重視的地方競爭力證據。未當選不必然否定全國政治能力。','若地方選民尚未給予執政授權，爭取更高職位的正當性從何而來？是否充分回應選後責任？','公開的選後檢討、持續公共服務，以及相較地方選舉新增的政策與能力證明。'],
['南部搭檔，如何代表全國？','共同的南部選舉經驗，可能增加南部公共議題與區域發展需求的能見度。','正副總統必須回應全國。相近的地方政治連結，是否能涵蓋其他區域與不同生活經驗？','跨區域政策、團隊組成，以及具抽樣與方法說明的全國調查；不能只看特定地區聲量。'],
['地方的票，能帶到全國嗎？','地方參選可能累積公共知名度、服務經驗與政治參與網絡。','市長與總統選舉的對手、議題和投票動機不同；兩地票數相加，不等於搭檔支持度。','針對具體搭檔、不同對手情境的全國民調；並交代樣本、題目、調查日期與不確定性。'],
['履歷不同，就能彼此互補？','本專題以「柯志恩的清新 × 謝龍介的草根」概括形象互補；教育、學術、地方議會與國會經驗，提供不同的公共事務觀察角度。','履歷差異並不自動形成治理分工；政策歧見、合作方式與執行能力仍須檢驗。','共同政策文件、公開分工、實際合作成果，以及面對歧見時的協調紀錄。'],
['誰來決定這個組合？','透明且可預期的提名程序，能為不同背景的人選提供競爭與檢驗機會。','若規則不清、程序反覆，或缺乏當事人意願與黨內支持，組合想像難以成為可行提名。','政黨正式提名規則、當事人公開表態、參與程序，以及跨黨協商的正式資訊。'],
['國家治理的準備到哪裡？','地方觀察可以成為全國政策的出發點，國會經驗也提供政策審議的基礎。','外交、國防、兩岸、財政與社會政策，需要具體選項與代價說明，不能只憑形象判斷適任性。','可追溯的政策主張、財源與成本估算、執行團隊，以及公開辯論和專業檢驗。']
];
document.querySelectorAll('.topic').forEach(button => button.addEventListener('click', () => {
 const item = topics[Number(button.dataset.topic)];
 document.querySelectorAll('.topic').forEach(b => { const selected = b === button; b.classList.toggle('active', selected); b.setAttribute('aria-pressed', String(selected)); });
 ['debate-title','argument-pro','argument-con','argument-evidence'].forEach((id,i) => document.getElementById(id).textContent = item[i]);
}));
document.querySelectorAll('.share').forEach(button => button.addEventListener('click', async () => {
 const status = document.getElementById('share-status');
 try {
  if(navigator.share) { await navigator.share({title:document.title,url:location.href}); }
  else if(navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(location.href); status.textContent='已複製本頁網址'; }
  else { status.textContent='請複製瀏覽器網址列分享本頁'; }
 } catch(error) { status.textContent = error.name === 'AbortError' ? '已取消分享' : '分享未完成，請複製網址列'; }
}));
