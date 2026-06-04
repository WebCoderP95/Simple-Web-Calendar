const calendar = document.getElementById("calendar");

const months = [ 
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
  ];
  
  const today = new Date();
  const currentDay = today.getDate();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();
  const years = [currentYear, currentYear + 1];

  for (let y = 0; y < years.length; y++) {
    const year = years[y];
    
    const yearTitle = document.createElement("h2");
    yearTitle.textContent = year;
    calendar.appendChild(yearTitle);
    
    for(let m = 0; m < 12; m++) {
      
    const monthDiv = document.createElement("div");
    monthDiv.className = "month";
    
    const title = document.createElement("h3");
    title.textContent = months[m];
  
  const daysDiv = document.createElement("div");
  daysDiv.className = "days";
  
  const firstDay = new Date(year, m, 1).getDay();
  const totalDays = new Date(year, m + 1, 0).getDate();
  
  for (let i = 0; i < firstDay; i++) {
    const empty = document.createElement("div");
    daysDiv.appendChild(empty);
  }
  
  for (let d = 1; d <= totalDays; d++) {
    const day = document.createElement("div");
    day.textContent = d;
    if (
      d === currentDay &&
      m === currentMonth && 
      year === currentYear
      ) {
        day.classList.add("today");
      }
      
    daysDiv.appendChild(day);
}

  monthDiv.appendChild(title);
  monthDiv.appendChild(daysDiv);
  calendar.appendChild(monthDiv);
}
}