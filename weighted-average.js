const weighted = grades => grades.length ? grades.reduce((s,g)=>s+g.value*g.coefficient,0)/grades.reduce((s,g)=>s+g.coefficient,0) : null;
