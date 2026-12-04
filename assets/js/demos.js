(() => {
  const money = new Intl.NumberFormat("en-US", { style:"currency", currency:"USD", maximumFractionDigits:0 });
  const number = new Intl.NumberFormat("en-US");
  const currency = value => value == null ? "—" : money.format(value);

  function element(tag, content, className) {
    const node = document.createElement(tag);
    if (content != null) node.textContent = content;
    if (className) node.className = className;
    return node;
  }

  function control(label, handler) {
    const button = element("button", label, "button");
    button.type = "button";
    button.addEventListener("click", handler);
    return button;
  }

  function table(caption, columns, rows) {
    const grid = element("table");
    grid.append(element("caption", caption));
    const heading = grid.createTHead().insertRow();
    columns.forEach(label => {
      const column = element("th", label);
      column.scope = "col";
      heading.append(column);
    });
    const body = grid.createTBody();
    rows.forEach(row => {
      const record = body.insertRow();
      row.forEach(value => record.insertCell().textContent = value);
    });
    return grid;
  }

  function metrics(items) {
    const list = element("ul",null,"kpis");
    items.forEach(([label,value]) => {
      const item = element("li");
      item.append(element("strong",value),element("span",label));
      list.append(item);
    });
    return list;
  }

  function bars(items, formatter = number.format) {
    const list = element("ul",null,"data-bars");
    const max = Math.max(1, ...items.map(([,value]) => value));
    items.forEach(([label,value]) => {
      const item = element("li");
      const bar = element("i");
      bar.setAttribute("aria-hidden","true");
      bar.style.setProperty("--bar", `${value / max * 100}%`);
      item.append(element("span",label),bar,element("strong",formatter(value)));
      list.append(item);
    });
    return list;
  }

  function setup(name, update) {
    const root = document.querySelector(`[data-demo="${name}"]`);
    const form = root.querySelector("form");
    const output = root.querySelector("[data-output]");
    const render = () => update(form, output, render);
    form.hidden = false;
    form.addEventListener("input",render);
    form.addEventListener("submit",event => event.preventDefault());
    return { form, output, render };
  }

  const accounts = [
    ["A-101","Northstar Model","In review"],["A-102","Summit Model","Ready"],["A-103","Harbor Model","Draft"],
  ];
  const guidelines = [
    ["GL-21","Eligibility template","Draft"],["GL-22","Reporting template","Ready"],["GL-23","Review template","In review"],
  ];
  const reviewTasks = ["Review sample account", "Validate guideline template", "Record review decision"];
  const completedTasks = new Set();
  setup("gmt",(form,output) => {
    const { module, search } = form.elements;
    const query = search.value.trim().toLowerCase();
    const options = { accounts, guidelines };
    const area = module.value;
    output.replaceChildren();
    if (area === "workflow") {
      const check = element("fieldset",null,"checklist");
      check.append(element("legend","Review checklist"));
      const status = element("p", `${completedTasks.size} of ${reviewTasks.length} tasks complete.`);
      reviewTasks.forEach(task => {
        const row = element("label",task);
        const box = element("input");
        box.type = "checkbox";
        box.checked = completedTasks.has(task);
        row.prepend(box);
        box.addEventListener("change",()=>{
          if (box.checked) completedTasks.add(task);
          else completedTasks.delete(task);
          status.textContent = `${completedTasks.size} of ${reviewTasks.length} tasks complete.`;
        });
        check.append(row);
      });
      output.append(check,status);
    } else if (area === "retrieval") {
      const rows = [...accounts,...guidelines].filter(row => query && row.join(" ").toLowerCase().includes(query));
      output.append(element("p","Deterministic lookup of fictional records. Enter an ID or name to inspect an example source and response."));
      if (query) output.append(rows.length ? table("Matched records",["ID","Record","Status"],rows) : element("p","No matches in the fictional dataset."));
    } else {
      const rows = options[area].filter(row => row.join(" ").toLowerCase().includes(query));
      output.append(rows.length ? table(`Fictional ${area}`,["ID","Record","Status"],rows) : element("p","No records match your search."));
    }
    search.closest("label").hidden = area === "workflow";
  }).render();

  const runs = [
    { id:"ESG-201", source:"Sample API feed", stage:"CRD delivery", status:"Delivered", checks:"Required fields passed", history:"Extracted → transformed → validated → delivered" },
    { id:"ESG-202", source:"Sample ODS feed", stage:"Validation", status:"Review", checks:"Missing sample sector", history:"Extracted → transformed → awaiting review" },
    { id:"ESG-203", source:"Sample Oracle feed", stage:"Extraction", status:"Queued", checks:"Pending validation", history:"Queued for extraction" },
    { id:"ESG-204", source:"Sample Eagle feed", stage:"CRD delivery", status:"Delivered", checks:"Reconciliation passed", history:"Extracted → validated → reconciled → delivered" },
    { id:"ESG-205", source:"Sample Snowflake feed", stage:"Validation", status:"Review", checks:"Duplicate sample issuer", history:"Extracted → transformed → exception recorded" },
  ];
  setup("esg",(form,output) => {
    const { search, status } = form.elements;
    const query = search.value.trim().toLowerCase();
    const matches = runs.filter(row => (!status.value || row.status === status.value) && `${row.id} ${row.source}`.toLowerCase().includes(query));
    output.replaceChildren(metrics([
      ["Matching lists",matches.length],["Delivered",matches.filter(run=>run.status==="Delivered").length],
      ["Integration",matches.some(run=>run.status==="Review")?"Review":"No alerts"],
    ]));
    if (!matches.length) {
      output.append(element("p","No fictional lists match these filters."));
      return;
    }
    output.append(table("Synthetic processing activity",["List / source","Stage","Status"],matches.map(run=>[`${run.id} · ${run.source}`,run.stage,run.status])));
    const trace = element("details");
    trace.append(element("summary","Validation & processing history"));
    const list = element("ul",null,"detail-body");
    matches.forEach(run=>list.append(element("li",`${run.id} · ${run.checks} · ${run.history}`)));
    trace.append(list);
    output.append(trace);
  }).render();

  const listings = [
    { id:"BOS-11", name:"Beacon Loft", city:"Boston", guests:2, rate:185, category:"Apartment", amenities:["Workspace","Kitchen"] },
    { id:"BOS-12", name:"Harbor Townhouse", city:"Boston", guests:6, rate:315, category:"House", amenities:["Parking","Kitchen"] },
    { id:"SEA-11", name:"Fremont Studio", city:"Seattle", guests:2, rate:138, category:"Apartment", amenities:["Workspace"] },
    { id:"SEA-12", name:"Lake Union Flat", city:"Seattle", guests:4, rate:245, category:"Apartment", amenities:["Workspace","Kitchen"] },
    { id:"ATX-11", name:"East Austin Casita", city:"Austin", guests:4, rate:168, category:"House", amenities:["Parking","Workspace"] },
    { id:"ATX-12", name:"Hill Country Bungalow", city:"Austin", guests:6, rate:285, category:"House", amenities:["Parking","Kitchen"] },
  ];
  const dayMs = 86400000;
  const dayNumber = Math.floor(Date.now()/dayMs);
  const isoDay = day => new Date(day*dayMs).toISOString().slice(0,10);
  const reservations = [];
  const blocks = new Set();
  const events = { search:0, held:0, confirmed:0, cancelled:0 };
  const convertedSearches = new Set();
  let stayMessage = "";
  let page = 0;
  let hostProperty = listings[0].id;
  const pageSize = 3;
  const overlaps = (a,b) => a.start<b.end && b.start<a.end;
  const available = (listing,range) => !blocks.has(listing.id) && !reservations.some(row=>row.id===listing.id && row.status!=="cancelled" && overlaps(row,range));

  function hostAnalytics(scope, from, to) {
    const duration = to-from;
    const stats = scope.map((listing,index)=>{
      const sample = Array.from({length:duration},(_,offset)=>{
        const day = from+offset;
        const actual = reservations.find(row=>row.id===listing.id && row.status==="confirmed" && row.start<=day && day<row.end);
        if (actual) return actual.rate;
        // A stable, fictional occupancy pattern keyed by property and calendar day.
        return (day+index*3)%7 < 3 && day<dayNumber ? listing.rate : 0;
      });
      return {listing,sample,nights:sample.filter(Boolean).length,revenue:sample.reduce((sum,rate)=>sum+rate,0)};
    });
    const roomNights = duration * stats.length;
    const occupied = stats.reduce((sum,row)=>sum+row.nights,0);
    const revenue = stats.reduce((sum,row)=>sum+row.revenue,0);
    const percent = (count,total) => total ? `${(100*count/total).toFixed(0)}%` : "—";
    const confirmed = reservations.filter(row=>row.status==="confirmed");
    const averageStay = confirmed.length ? (confirmed.reduce((sum,row)=>sum+row.end-row.start,0)/confirmed.length).toFixed(1) : "—";
    const lead = confirmed.length ? (confirmed.reduce((sum,row)=>sum+row.start-row.created,0)/confirmed.length).toFixed(1) : "—";
    const wrapper = element("div");
    wrapper.append(metrics([
      ["Search → booking",percent(convertedSearches.size,events.search)],["Occupancy",percent(occupied,roomNights)],
      ["Avg daily rate",currency(occupied ? revenue/occupied : null)],["Revenue / available night",currency(roomNights ? revenue/roomNights : null)],
      ["Simulated revenue",currency(revenue)],["Average stay (nights)",averageStay],["Lead time (days)",lead],
    ]));
    wrapper.append(element("p","Session funnel","result-caption"),bars([["Searches",events.search],["Holds",events.held],["Bookings",events.confirmed],["Releases & cancellations",events.cancelled]]));
    const step = Math.max(1,Math.ceil(duration/7));
    const trend = [];
    for (let day=0;day<duration;day+=step) {
      const total = stats.reduce((sum,row)=>sum+row.sample.slice(day,day+step).reduce((subtotal,rate)=>subtotal+rate,0),0);
      trend.push([isoDay(from+day),total]);
    }
    wrapper.append(element("p","Revenue trend · demonstration only","result-caption"),bars(trend,currency));
    const heatmap = element("div",null,"occupancy-map");
    heatmap.setAttribute("role","group");
    heatmap.setAttribute("aria-label","Sample occupancy by property and date");
    stats.forEach(row=>{
      const strip = element("div",null,"occupancy-strip");
      strip.append(element("span",row.listing.name));
      const cells = element("div");
      row.sample.slice(0,14).forEach((value,index)=>{
        const tile = element("i");
        tile.classList.toggle("booked",value>0);
        tile.title = `${row.listing.name} · ${isoDay(from+index)} · ${value?"Booked":"Open"}`;
        tile.setAttribute("role","img");
        tile.setAttribute("aria-label",tile.title);
        cells.append(tile);
      });
      strip.append(cells);
      heatmap.append(strip);
    });
    wrapper.append(element("p","Occupancy by night · first 14 days","result-caption"),heatmap);
    wrapper.append(table("Property comparison",["Property","Nights","Occupancy","Revenue"],stats.map(row=>[
      row.listing.name,row.nights,percent(row.nights,duration),currency(row.revenue),
    ])));
    return wrapper;
  }

  const stay = setup("stay",(form,output,render) => {
    const { city,guests,price,sort,category,amenity,checkin,checkout } = form.elements;
    const start = checkin.valueAsNumber/dayMs;
    const end = checkout.valueAsNumber/dayMs;
    const validDates = Number.isInteger(start) && Number.isInteger(end) && start>=dayNumber && end>start && end-start<=30;
    const range = {start,end};
    const max = price.value ? price.valueAsNumber : Infinity;
    const matches = validDates ? listings.filter(item=>(!city.value || item.city===city.value) && item.guests>=+guests.value && item.rate<=max &&
      (!category.value || item.category===category.value) && (!amenity.value || item.amenities.includes(amenity.value)))
      .sort((a,b)=>sort.value==="capacity" ? b.guests-a.guests || a.rate-b.rate : a.rate-b.rate) : [];
    const pageCount = Math.ceil(matches.length/pageSize);
    page = Math.max(0,Math.min(page,pageCount-1));
    const openPanels = new Set(Array.from(output.querySelectorAll("details[open][data-panel]"),el=>el.dataset.panel));
    output.replaceChildren(element("p",validDates ? `${matches.length} matching listings. ${stayMessage}` : "Choose valid check-in and check-out dates for a stay of up to 30 nights.","result-caption"));
    if (validDates && !matches.length) output.append(element("p","Try any destination, a higher budget or fewer filters."));
    const list = element("div",null,"listing-grid");
    matches.slice(page*pageSize,(page+1)*pageSize).forEach(item=>{
      const record = element("div",null,"listing");
      record.append(element("b",item.name),
        element("p",`${item.city} · ${item.category} · ${item.guests} guests · ${currency(item.rate)}/night`),
        element("p",item.amenities.join(" · ")));
      if (available(item,range)) {
        record.append(control("Check & hold",()=>{
          if (available(item,range)) {
            reservations.push({ id:item.id,start,end,rate:item.rate,created:dayNumber,search:events.search,status:"held" });
            events.held++;
            stayMessage = `${item.name} · held for ${end-start} nights.`;
          }
          render();
          output.querySelector(`[data-confirm="${reservations.length-1}"]`)?.focus();
        }));
      } else record.append(element("p","Unavailable for the selected dates"));
      list.append(record);
    });
    output.append(list);
    if (pageCount>1) {
      const pager = element("div",null,"demo-pagination");
      const move = offset => {
        page += offset;
        render();
        output.querySelector(".demo-pagination .button:not(:disabled)")?.focus();
      };
      const back = control("Previous",()=>move(-1));
      const forward = control("Next",()=>move(1));
      back.disabled = page===0;
      forward.disabled = page===pageCount-1;
      pager.append(back,element("span",`${page+1} / ${pageCount}`),forward);
      output.append(pager);
    }
    reservations.forEach((entry,index)=>{
      if (entry.status==="cancelled") return;
      const listing = listings.find(item=>item.id===entry.id);
      const record = element("div",null,"reservation-record");
      record.append(element("p",`${listing.name} · ${isoDay(entry.start)} → ${isoDay(entry.end)} · ${entry.status} · ${currency(entry.rate*(entry.end-entry.start))} simulated total`));
      if (entry.status==="held") {
        const confirm = control("Confirm mock booking",()=>{
          if (entry.status!=="held") return;
          entry.status = "confirmed";
          events.confirmed++;
          convertedSearches.add(entry.search);
          stayMessage = `${listing.name} · confirmed with mock payment.`;
          render();
          output.querySelector(`[data-cancel="${index}"]`)?.focus();
        });
        confirm.dataset.confirm = index;
        record.append(confirm);
      }
      const cancel = control(entry.status==="held"?"Release hold":"Cancel booking",()=>{
        if (entry.status==="cancelled") return;
        entry.status = "cancelled";
        events.cancelled++;
        stayMessage = `${listing.name} · released.`;
        render();
        form.elements.city.focus();
      });
      cancel.dataset.cancel = index;
      record.append(cancel);
      output.append(record);
    });
    const host = element("details");
    host.dataset.panel = "host";
    host.open = openPanels.has("host");
    host.append(element("summary","Host controls"));
    const controls = element("div",null,"detail-body");
    const picker = element("select");
    picker.setAttribute("aria-label","Property to manage");
    listings.forEach(item=>{
      const option = element("option",item.name);
      option.value = item.id;
      picker.append(option);
    });
    picker.value = hostProperty;
    const rate = element("input");
    rate.type = "number";
    rate.min = "1";
    rate.max = "1000";
    rate.setAttribute("aria-label","New nightly rate");
    function syncRate() { rate.value = listings.find(item=>item.id===picker.value).rate; }
    syncRate();
    picker.addEventListener("change",()=>{
      hostProperty = picker.value;
      syncRate();
    });
    controls.classList.add("host-controls");
    controls.append(picker,rate,control("Save rate",()=>{
      if (!rate.checkValidity() || !rate.value) { rate.reportValidity(); return; }
      const listing = listings.find(item=>item.id===picker.value);
      listing.rate = rate.valueAsNumber;
      stayMessage = `${listing.name} · nightly rate updated.`;
      render();
      output.querySelector("[data-panel=host] summary").focus();
    }),control("Toggle availability",()=>{
      const listing = listings.find(item=>item.id===picker.value);
      if (blocks.has(picker.value)) blocks.delete(picker.value);
      else blocks.add(picker.value);
      stayMessage = `${listing.name} · ${blocks.has(picker.value)?"closed for new bookings":"open for bookings"}.`;
      render();
      output.querySelector("[data-panel=host] summary").focus();
    }));
    host.append(controls);
    output.append(host);
    const activity = element("details");
    activity.dataset.panel = "analytics";
    activity.open = openPanels.has("analytics");
    activity.append(element("summary","Synthetic analytics & booking funnel"));
    const analytics = element("div",null,"detail-body");
    const dates = element("div",null,"host-controls");
    const from = element("input");
    const to = element("input");
    from.type = to.type = "date";
    from.setAttribute("aria-label","Analytics start date");
    to.setAttribute("aria-label","Analytics end date");
    from.value = form.dataset.analyticsFrom || isoDay(dayNumber-7);
    to.value = form.dataset.analyticsTo || isoDay(dayNumber+7);
    const chart = element("div");
    function updateChart() {
      const first = from.valueAsNumber/dayMs;
      const last = to.valueAsNumber/dayMs;
      form.dataset.analyticsFrom = from.value;
      form.dataset.analyticsTo = to.value;
      chart.replaceChildren(Number.isInteger(first) && Number.isInteger(last) && last>first && last-first<=60
        ? hostAnalytics(listings.filter(item=>!city.value||city.value===item.city),first,last)
        : element("p","Choose an analytics window between 1 and 60 days."));
    }
    dates.append(from,to);
    [from,to].forEach(input=>input.addEventListener("input",updateChart));
    updateChart();
    analytics.append(element("p","Sample occupancy and revenue. The destination filter applies to property metrics."),dates,chart);
    activity.append(analytics);
    output.append(activity);
  });
  stay.form.elements.checkin.value = isoDay(dayNumber+1);
  stay.form.elements.checkout.value = isoDay(dayNumber+3);
  [stay.form.elements.checkin,stay.form.elements.checkout].forEach(input=>input.min = isoDay(dayNumber));
  events.search = 1;
  stay.form.addEventListener("input",()=>{page=0;events.search++;},true);
  stay.render();

  const employers = ["Aster Systems","Beacon Research","Cedar Data Lab","Drift Analytics","Ember Software"];
  const places = [["MA","Boston"],["NY","New York"],["CA","San Jose"],["TX","Austin"],["WA","Seattle"]];
  const occupations = ["Software Developer","Data Engineer","Business Analyst"];
  const years = ["2023","2024","2025"];
  const filings = years.flatMap((year,y)=>places.flatMap(([state,city],p)=>
    employers.flatMap((employer,e)=>Array.from({length: 1 + (e*3+p+y)%5},(_,i)=>{
      const occupation = occupations[(i+y+2*e+p)%occupations.length];
      return { year,state,city,employer,occupation,wage: 75000 + ((i*19+p*17+e*7+y*5)%79)*1250 };
    }))));
  // Decision aggregates model a separate source and are never derived from filing rows.
  const petitions = years.flatMap((year,y)=>places.flatMap(([state],p)=>employers.map((employer,e)=>({
    year,state,employer,initialApproved: 2+(y+p*3+e*7)%19,initialDenied:(p+y+e)%4,
    continuingApproved: 5+(y*4+p+e*3)%22,continuingDenied:(p+e*2+y)%3,
  }))));

  function groupBy(rows,key) {
    return Map.groupBy ? Map.groupBy(rows,row=>row[key]) : rows.reduce((result,row)=>{
      const value = row[key];
      if (!result.has(value)) result.set(value,[]);
      result.get(value).push(row);
      return result;
    },new Map());
  }

  function quantile(values, q) {
    const data = [...values].sort((a,b)=>a-b);
    if (!data.length) return null;
    const index = (data.length-1)*q;
    const low = Math.floor(index);
    return data[low]+(data[Math.ceil(index)]-data[low])*(index-low);
  }

  const median = rows => quantile(rows.map(row=>row.wage),.5);
  const matchesScope = (row,{ year,state,companies,companySearch }) =>
    (!year || row.year===year) && (!state || row.state===state) &&
    (!companies.length || companies.includes(row.employer)) && row.employer.toLowerCase().includes(companySearch);
  const matchesFiling = (row,scope) => matchesScope(row,scope) &&
    (!scope.city || row.city===scope.city) && (!scope.occupation || row.occupation===scope.occupation) &&
    row.wage>=scope.wage && row.wage<=scope.maxWage;

  const shape = [
    "AK -- -- -- -- -- -- -- -- -- -- ME",
    "-- WA ID MT ND MN WI -- -- VT NH --",
    "-- OR NV WY SD IA MI -- NY MA -- --",
    "-- CA UT CO NE MO IL IN OH PA NJ CT",
    "-- -- AZ NM KS AR KY WV VA MD DE RI",
    "-- -- -- -- OK LA TN NC SC -- -- --",
    "HI -- -- -- TX MS AL GA -- -- -- --",
    "-- -- -- -- -- -- -- FL -- -- -- --",
  ];

  function stateMap(rows,form,render) {
    const distribution = groupBy(rows,"state");
    const panel = element("div",null,"state-map");
    panel.setAttribute("role","group");
    panel.setAttribute("aria-label","Schematic US state map. Five states have synthetic data.");
    shape.forEach((line,row)=>line.split(" ").forEach((code,col)=>{
      if (code==="--") return;
      const data = distribution.get(code) || [];
      const available = places.some(([state])=>state===code);
      const cell = available ? control(code,()=>{
        form.elements.state.value = form.elements.state.value===code ? "" : code;
        render();
        form.elements.state.focus();
      }) : element("span",code);
      cell.style.gridArea = `${row+1} / ${col+1}`;
      cell.title = available ? `${code}: ${data.length} synthetic filings` : `${code}: outside demo coverage`;
      if (available) {
        cell.setAttribute("aria-label",cell.title);
        cell.setAttribute("aria-pressed",form.elements.state.value===code);
        cell.style.setProperty("--state-alpha",String(.08 + Math.min(.42,data.length/150)));
      }
      panel.append(cell);
    }));
    return panel;
  }

  const workforce = setup("workforce",(form,output,render)=>{
    const { view,year,state,city,occupation,wage,maxWage,companySearch } = form.elements;
    const companies = Array.from(form.querySelectorAll("[data-employers] input:checked"),input=>input.value);
    form.querySelectorAll("[data-employers] input").forEach(input=>input.disabled = companies.length>=3 && !input.checked);
    const scope = {
      year:year.value,state:state.value,companies,city:city.value,occupation:occupation.value,
      companySearch:companySearch.value.trim().toLowerCase(),wage:Math.max(0,wage.valueAsNumber || 0),
      maxWage:Number.isFinite(maxWage.valueAsNumber) ? maxWage.valueAsNumber : Infinity,
    };
    const isPetition = view.value==="petitions";
    form.querySelectorAll("[data-filing-filter]").forEach(label=>label.hidden = isPetition);
    output.replaceChildren();
    if (isPetition) {
      const data = petitions.filter(row=>matchesScope(row,scope));
      const decisionRows = ["initial","continuing"].map(type=>{
        const approved = data.reduce((sum,row)=>sum+row[type+"Approved"],0);
        const denied = data.reduce((sum,row)=>sum+row[type+"Denied"],0);
        const decisions = approved+denied;
        return [type==="initial"?"Initial":"Continuing",approved,denied,decisions,
          decisions ? `${(100*approved/decisions).toFixed(1)}%` : "—"];
      });
      output.append(table("Synthetic petition decisions",["Employment","Approved","Denied","Decisions","Rate"],decisionRows),
        element("p","Rate = approvals ÷ (approvals + denials). This view uses a separate synthetic petition dataset and does not use LCA records."));
      return;
    }
    const filtered = filings.filter(row=>matchesFiling(row,scope));
    const wageValues = filtered.map(row=>row.wage);
    if (!filtered.length && view.value!=="states") {
      output.append(element("p","No synthetic filings match these filters."));
      return;
    }
    if (view.value==="overview") {
      output.append(metrics([
        ["Synthetic filings",number.format(filtered.length)],["Employers",new Set(filtered.map(row=>row.employer)).size],
        ["Median annual wage",currency(median(filtered))],
      ]), element("p","Filings by fiscal year","result-caption"),
      bars(years.map(label=>[label,filtered.filter(row=>row.year===label).length])),
      element("p",`Coverage: FY ${years[0]}–${years.at(-1)} · Synthetic fixtures generated locally.`,"result-caption"));
      const top = key => [...groupBy(filtered,key)].sort(([,a],[,b])=>b.length-a.length)[0]?.[0];
      output.append(element("p",`Top occupation: ${top("occupation")} · Top state: ${top("state")}`));
    } else if (view.value==="employers") {
      output.append(table("Synthetic employer comparison",["Employer","Filings","Median wage","Worksites"],
        [...groupBy(filtered,"employer")].map(([name,rows])=>[name,rows.length,currency(median(rows)),[...new Set(rows.map(row=>row.state))].join(", ")])));
      output.append(element("p","Select up to three employers to compare. Fiscal-year and state filters apply to the table."));
    } else if (view.value==="wages") {
      const average = wageValues.reduce((sum,value)=>sum+value,0)/wageValues.length;
      output.append(metrics([["Median",currency(median(filtered))],["Mean",currency(average)],["25th percentile",currency(quantile(wageValues,.25))],["75th percentile",currency(quantile(wageValues,.75))]]),
        element("p","Offered annual wage distribution","result-caption"),
        bars([["Under $100k",wageValues.filter(n=>n<100000).length],["$100k–$149k",wageValues.filter(n=>n>=100000 && n<150000).length],["$150k and up",wageValues.filter(n=>n>=150000).length]]),
        element("p","Median offered wage by fiscal year","result-caption"),
        bars([...groupBy(filtered,"year")].map(([label,rows])=>[label,median(rows)]),currency));
    } else if (view.value==="states") {
      const grouping = groupBy(filtered,"state");
      output.append(element("p","Select a state tile to filter. Shading represents synthetic filing counts.","result-caption"),stateMap(filings.filter(row=>matchesFiling(row,{...scope,state:""})),form,render),
        table("Worksite geography",["State","City","Filings","Median wage"],places.filter(([code])=>!scope.state || code===scope.state).map(([code,name])=>{
          const rows = grouping.get(code) || [];
          return [code,name,rows.length,currency(median(rows))];
        })));
    } else {
      const groups = [...groupBy(filtered,"occupation")].sort(([,a],[,b])=>b.length-a.length);
      output.append(bars(groups.map(([name,rows])=>[name,rows.length])),
        table("Synthetic occupational distribution",["Occupation","Filings","Median wage"],groups.map(([name,rows])=>[name,rows.length,currency(median(rows))])));
    }
  });
  const employerChoices = workforce.form.querySelector("[data-employers]");
  employers.forEach(name=>{
    const label = element("label",name);
    const input = element("input");
    input.type = "checkbox";
    input.name = "employer";
    input.value = name;
    label.prepend(input);
    employerChoices.append(label);
  });
  workforce.render();

  const experiments = {
    api: {
      options: ["A-101","A-102","Missing account"],
      run: id=> {
        const row = accounts.find(data=>data[0]===id);
        return { request:`GET /demo/accounts/${encodeURIComponent(id)}`, status:row?200:404,
          body:row?{ id:row[0],name:row[1],state:row[2] }:{ error:"Account not found" } };
      },
    },
    query: {
      options: ["In review","Ready","Draft"],
      run: state=>({ statement:"SELECT id, state FROM sample_accounts WHERE state = :state", parameters:{ state },
        rows:accounts.filter(row=>row[2]===state).map(row=>({ id:row[0],state:row[2] })) }),
    },
    pipeline: {
      options: ["Complete record","Missing issuer","Duplicate identifier"],
      run: record=>({ source:"Synthetic feed", steps:["Extract sample feed","Normalize fields","Validate issuer and identifier",record==="Complete record"?"Load valid records":"Quarantine rejected records"], outcome:record==="Complete record"?"Validated":record }),
    },
    reservation: {
      options: ["Competing holds","Retry same hold","Different nights"],
      run: scenario => {
        const first = { guest: "A", requestKey: "hold-a", nights: [12, 13] };
        const second = scenario === "Retry same hold" ? first :
          { guest: "B", requestKey: "hold-b", nights: scenario === "Different nights" ? [14, 15] : first.nights };
        const holds = new Map();
        const occupiedNights = new Set();
        const results = [first, second].map(request => {
          if (holds.has(request.requestKey)) return { guest: request.guest, status: 200, hold: holds.get(request.requestKey) };
          if (request.nights.some(night => occupiedNights.has(night))) return { guest: request.guest, status: 409, error: "Night already held" };
          request.nights.forEach(night => occupiedNights.add(night));
          const hold = `H-${holds.size + 1}`;
          holds.set(request.requestKey, hold);
          return { guest: request.guest, status: 201, hold };
        });
        return { scenario, results, occupiedNights: [...occupiedNights] };
      },
    },
    events: {
      options: ["Confirmed reservation","Duplicate delivery","Consumer unavailable"],
      run: scenario => ({
        scenario,
        steps: ["Commit reservation and outbox record", "Publish event to SNS", "Fan out to SQS",
          scenario === "Consumer unavailable" ? "Retry, then send to a dead-letter queue after the configured limit" :
            scenario === "Duplicate delivery" ? "Deduplicate using the event ID" : "Process event and acknowledge it"],
        notificationSent: scenario !== "Consumer unavailable",
        notifications: scenario === "Consumer unavailable" ? 0 : 1,
      }),
    },
    scrum: {
      options: ["New booking feature","QA finds a defect","Stakeholder changes a requirement"],
      run: scenario => ({ scenario, steps: scenario === "QA finds a defect"
        ? ["Record QA findings","Clarify acceptance criteria","Fix and retest the change","Review the increment"]
        : scenario === "Stakeholder changes a requirement"
          ? ["Discuss feedback at Sprint Review","Adapt the Product Backlog","Evaluate at Sprint Planning"]
          : ["Set a Sprint Goal","Select a backlog item","Build and validate the increment","Review with stakeholders","Reflect in the Retrospective"] }),
    },
    compliance: {
      options:runs.map(row=>row.id),
      run:id=>runs.find(row=>row.id===id),
    },
    workforce: {
      options:places.map(([state])=>state),
      run:state=> {
        const sample = filings.filter(row=>row.state===state);
        return { dataset:"Synthetic LCA examples",state,filings:sample.length,annualMedianUSD:median(sample) };
      },
    },
    revenue: {
      options: ["Boston","Seattle","Austin"],
      run: city => {
        const sample = listings.filter(listing => listing.city === city).map((listing, index) => ({
          nightlyUSD: listing.rate, available: 7, booked: 2 + index % 4,
        }));
        const available = sample.reduce((total, row) => total + row.available, 0);
        const booked = sample.reduce((total, row) => total + row.booked, 0);
        const revenue = sample.reduce((total, row) => total + row.nightlyUSD * row.booked, 0);
        return { city, dataset: "Fictional 7-night sample", available, booked, revenueUSD: revenue,
          occupancy: available ? `${(100 * booked / available).toFixed(1)}%` : "—",
          averageDailyRateUSD: booked ? Number((revenue / booked).toFixed(2)) : 0,
          revenuePerAvailableNightUSD: available ? Number((revenue / available).toFixed(2)) : 0 };
      },
    },
    retrieval: {
      options:["GL-21","GL-22","GL-23"],
      run:id=>{
        const row = guidelines.find(item=>item[0]===id);
        return { mode:"Deterministic retrieval", query:id, source:"Fictional guideline index", evidence:row, response:`${row[1]} is ${row[2].toLowerCase()}.` };
      },
    },
  };
  const trace = element("ol", null, "simulation-trace");
  trace.hidden = true;
  const playground = setup("playground",(form,output)=>{
    const next = experiments[form.elements.experiment.value];
    const select = form.elements.input;
    if (select.dataset.experiment === form.elements.experiment.value) return;
    select.dataset.experiment = form.elements.experiment.value;
    select.replaceChildren(...next.options.map(value=>{
      const option = element("option",value);
      option.value = value;
      return option;
    }));
    output.textContent = "Choose an input and run the local simulation.";
    trace.hidden = true;
  });
  playground.form.addEventListener("submit",()=>{
    const { experiment,input } = playground.form.elements;
    const result = experiments[experiment.value].run(input.value);
    playground.output.textContent = JSON.stringify(result,null,2);
    trace.replaceChildren(...(result.steps ?? []).map(step => element("li", step)));
    trace.hidden = !trace.children.length;
  });
  playground.output.before(trace);
  playground.render();
})();
