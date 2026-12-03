const average = grades => grades.length ? grades.reduce((s,g)=>s+g.value,0)/grades.length : null;
