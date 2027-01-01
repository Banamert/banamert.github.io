function summarize(data, year, region) {
  const relevant = data.filter(x => x.month.startsWith(String(year)) &&
    (region === "all" || x.region === region));
  const sum = (rows, key) => rows.reduce((acc, x) => acc + (x[key] || 0), 0);
  const revenue = sum(relevant, "revenue"), cost = sum(relevant, "cost");
  const planAvailable = relevant.length > 0 && relevant.every(x => x.plan !== null);
  const plan = planAvailable ? sum(relevant, "plan") : null;
  const months = Array.from({length: 12}, (_, i) => {
    const month = String(year) + "-" + String(i+1).padStart(2, "0");
    const rows = relevant.filter(x => x.month === month);
    return {month, revenue:sum(rows,"revenue"),cost:sum(rows,"cost"),
      orders:sum(rows,"orders"),plan:planAvailable?sum(rows,"plan"):null};
  });
  const regions = ["Nord","Ost","Süd","West"].filter(x => region==="all" || x===region)
    .map(region => ({region,revenue:sum(relevant.filter(x=>x.region===region),"revenue")}))
    .sort((a,b)=>b.revenue-a.revenue);
  return {revenue,cost,profit:revenue-cost,margin:revenue?100*(revenue-cost)/revenue:null,
    orders:sum(relevant,"orders"),plan,planPercent:plan>0?100*revenue/plan:null,months,regions};
}

