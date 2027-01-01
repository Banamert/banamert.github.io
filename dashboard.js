const dashboardEnglish = document.documentElement.lang === "en";
const dashLocale = dashboardEnglish ? "en-GB" : "de-DE";
const regionName = region => dashboardEnglish ? ({Nord:"North",Ost:"East","Süd":"South",West:"West",all:"All regions"}[region] || region) : region;
const euro = new Intl.NumberFormat(dashLocale,{style:"currency",currency:"EUR",maximumFractionDigits:0});
const number = new Intl.NumberFormat(dashLocale);
const percent = new Intl.NumberFormat(dashLocale,{style:"percent",maximumFractionDigits:1});
const monthNames=dashboardEnglish ? ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"] : ["Jan","Feb","Mär","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"];
const yearSelect=document.querySelector("#year"),regionSelect=document.querySelector("#region");
const setText=(id,text)=>{document.querySelector(id).textContent=text};
const money=x=>x===null?"–":euro.format(x);
const pct=x=>x===null?"–":percent.format(x/100);

function draw(){
  const s=summarize(DASHBOARD_DATA,yearSelect.value,regionSelect.value);
  setText("#revenue",money(s.revenue));
  setText("#orders",number.format(s.orders)+(dashboardEnglish?" sales transactions":" Verkaufspositionen"));
  setText("#profit",money(s.profit)); setText("#margin",pct(s.margin));setText("#target",pct(s.planPercent));
  setText("#plan-note",s.plan===null?(dashboardEnglish?"No plan for this selection":"Kein Plan für diese Auswahl"):(dashboardEnglish?"Revenue / ":"Umsatz / ")+money(s.plan)+(dashboardEnglish?" plan":" Plan"));
  document.querySelector("#legend-plan").hidden=s.plan===null;
  const max=Math.max(1,...s.months.flatMap(x=>[x.revenue,x.plan||0]));
  const chart=document.querySelector("#chart");chart.replaceChildren();
  s.months.forEach((m,i)=>{
    const group=document.createElement("div");group.className="chart-group";
    const wrap=document.createElement("div");wrap.className="bar-wrap";
    wrap.title=monthNames[i]+(dashboardEnglish?": Actual ":": Ist ")+money(m.revenue)+(m.plan===null?"":" / Plan "+money(m.plan));
    wrap.setAttribute("aria-label",wrap.title);
    const bar=document.createElement("span");bar.className="bar actual";bar.style.height=100*m.revenue/max+"%";wrap.append(bar);
    if(m.plan!==null){const p=document.createElement("span");p.className="bar plan";p.style.height=100*m.plan/max+"%";wrap.append(p);}
    const label=document.createElement("span");label.className="chart-label";label.textContent=monthNames[i];group.append(wrap,label);chart.append(group);
  });
  const rmax=Math.max(1,...s.regions.map(r=>r.revenue)),regionList=document.querySelector("#regions");regionList.replaceChildren();
  s.regions.forEach(r=>{
    const row=document.createElement("div");row.className="region-row";
    const lab=document.createElement("span");lab.textContent=regionName(r.region);
    const track=document.createElement("div");track.className="region-track";const bar=document.createElement("div");bar.className="region-bar";bar.style.width=100*r.revenue/rmax+"%";track.append(bar);
    const val=document.createElement("span");val.className="region-value";val.textContent=money(r.revenue);row.append(lab,track,val);regionList.append(row);
  });
  const rows=document.querySelector("#rows");rows.replaceChildren();
  s.months.forEach((m,i)=>{
    const tr=document.createElement("tr");
    [monthNames[i]+" "+yearSelect.value,money(m.revenue),money(m.cost),money(m.revenue-m.cost),money(m.plan),number.format(m.orders)].forEach(value=>{const td=document.createElement("td");td.textContent=value;tr.append(td);});rows.append(tr);
  });
  setText("#dash-status",(dashboardEnglish?"Dashboard updated: ":"Dashboard aktualisiert: ")+yearSelect.value+", "+regionSelect.options[regionSelect.selectedIndex].text);
  return s;
}
yearSelect.addEventListener("change",draw);regionSelect.addEventListener("change",draw);
document.querySelector("#reset").addEventListener("click",()=>{yearSelect.value="2026";regionSelect.value="all";draw();});
document.querySelector("#download").addEventListener("click",()=>{
  const s=summarize(DASHBOARD_DATA,yearSelect.value,regionSelect.value);
  const header=dashboardEnglish?["Month","Region","Revenue_EUR","Costs_EUR","Contribution_EUR","Plan_EUR","Transactions"]:["Monat","Region","Umsatz_EUR","Kosten_EUR","Deckungsbeitrag_EUR","Plan_EUR","Positionen"];
  const rows=[header,
  ...s.months.map(m=>[m.month,regionName(regionSelect.value),m.revenue.toFixed(2),m.cost.toFixed(2),(m.revenue-m.cost).toFixed(2),m.plan===null?"":m.plan.toFixed(2),m.orders])];
  const blob=new Blob([rows.map(r=>r.join(";")).join("\n")+"\n"],{type:"text/csv;charset=utf-8"});
  const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=(dashboardEnglish?"sales-dashboard-":"vertriebsdashboard-")+yearSelect.value+"-"+regionSelect.value+".csv";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
});
draw();
