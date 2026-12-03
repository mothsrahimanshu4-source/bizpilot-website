const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const money = n => "₹" + Number(n).toLocaleString("en-IN");
const API_URL = "https://bizpilot-website-pgq5.onrender.com";

async function loadDashboardData() {
  try {
    const response = await fetch(`${API_URL}/api/dashboard`);

    if (!response.ok) {
      throw new Error("Backend API error");
    }

    const data = await response.json();

    $("#revenueStat").textContent = money(data.revenue);
    $("#salesStat").textContent = Number(data.sales).toLocaleString("en-IN");
    $("#expenseStat").textContent = money(data.expenses);
    $("#profitStat").textContent = money(data.netProfit);

  } catch (error) {
    console.error("Dashboard API error:", error);
    toast("Could not load live dashboard data.");
  }
}
let products = [
 {name:"Wireless Mouse",sku:"SKU-1024",category:"Electronics",price:799,qty:4},
 {name:"Notebook A5",sku:"SKU-2041",category:"Stationery",price:120,qty:7},
 {name:"Desk Lamp",sku:"SKU-1088",category:"Electronics",price:1299,qty:32},
 {name:"Water Bottle",sku:"SKU-3052",category:"Lifestyle",price:499,qty:48},
 {name:"Premium Pen Set",sku:"SKU-2077",category:"Stationery",price:349,qty:21},
 {name:"Phone Stand",sku:"SKU-1095",category:"Accessories",price:599,qty:16},
 {name:"Canvas Tote",sku:"SKU-4021",category:"Lifestyle",price:699,qty:28},
 {name:"USB-C Cable",sku:"SKU-1102",category:"Accessories",price:299,qty:55}
];
let transactions = [
 {id:"#BP-1084",name:"Aarav Sharma",date:"03 Dec 2026",amount:2499,payment:"UPI",status:"Paid"},
 {id:"#BP-1083",name:"Priya Verma",date:"03 Dec 2026",amount:1799,payment:"Card",status:"Paid"},
 {id:"#BP-1082",name:"Kabir Singh",date:"02 Dec 2026",amount:899,payment:"UPI",status:"Pending"},
 {id:"#BP-1081",name:"Ananya Gupta",date:"02 Dec 2026",amount:3299,payment:"Card",status:"Paid"},
 {id:"#BP-1080",name:"Rohan Mehta",date:"01 Dec 2026",amount:1299,payment:"Cash",status:"Paid"}
];
let customers = [
 {name:"Aarav Sharma",email:"aarav.sharma@email.com",phone:"+91 98765 43210",orders:12,spent:18450},
 {name:"Priya Verma",email:"priya.verma@email.com",phone:"+91 98123 45670",orders:8,spent:12780},
 {name:"Kabir Singh",email:"kabir.singh@email.com",phone:"+91 98989 12345",orders:5,spent:6940},
 {name:"Ananya Gupta",email:"ananya.g@email.com",phone:"+91 97654 32109",orders:16,spent:28990},
 {name:"Rohan Mehta",email:"rohan.m@email.com",phone:"+91 99887 76655",orders:3,spent:3890}
];
let expenses = [
 ["Shop rent","Operations","₹25,000","⌂"],["Inventory purchase","Inventory","₹18,500","▤"],["Digital promotion","Marketing","₹8,200","↗"],["Electricity bill","Operations","₹4,750","ϟ"],["Packaging supplies","Other","₹3,100","▧"]
];
const initials = name => name.split(" ").map(x=>x[0]).slice(0,2).join("").toUpperCase();
const avatarColors = ["#eef1ff","#fdf0e8","#e8f7f1","#f5edff","#eaf4fb"];
function statusClass(s){return s.toLowerCase()==="paid"||s.toLowerCase()==="active"?"paid":"pending"}
function renderRecent(){
 $("#recentTransactions").innerHTML=transactions.slice(0,4).map((t,i)=>`<tr><td><div class="customer-cell"><span class="tiny-avatar" style="background:${avatarColors[i%5]}">${initials(t.name)}</span><b>${t.name}</b></div></td><td>${t.date}</td><td><b>${money(t.amount)}</b></td><td><span class="status ${statusClass(t.status)}">${t.status}</span></td></tr>`).join("");
}
function renderInventory(){
 const q=($("#productSearch")?.value||"").toLowerCase(), f=$("#stockFilter")?.value||"all";
 const rows=products.filter(p=>(p.name+" "+p.sku+" "+p.category).toLowerCase().includes(q)).filter(p=>f==="all"||(f==="low"?p.qty<=10:p.qty>10));
 $("#inventoryRows").innerHTML=rows.map(p=>`<tr><td><div class="product-name"><span class="product-square">▤</span>${p.name}</div></td><td>${p.sku}</td><td>${p.category}</td><td><b>${money(p.price)}</b></td><td>${p.qty}</td><td><span class="status ${p.qty<=10?"pending":"paid"}">${p.qty<=10?"Low stock":"In stock"}</span></td></tr>`).join("")||'<tr><td colspan="6">No products match your search.</td></tr>';
 $("#productCount").textContent=products.length;
}
function renderSales(){
 const q=($("#salesSearch")?.value||"").toLowerCase();
 $("#salesRows").innerHTML=transactions.filter(t=>t.name.toLowerCase().includes(q)||t.id.toLowerCase().includes(q)).map(t=>`<tr><td><b>${t.id}</b></td><td>${t.name}</td><td>${t.date}</td><td><b>${money(t.amount)}</b></td><td>${t.payment||"UPI"}</td><td><span class="status ${statusClass(t.status)}">${t.status}</span></td></tr>`).join("")||'<tr><td colspan="6">No transactions found.</td></tr>';
 $("#salesPageCount").textContent=(1284+transactions.length-5).toLocaleString("en-IN");
}
function renderCustomers(){
 const q=($("#customerSearch")?.value||"").toLowerCase();
 $("#customerRows").innerHTML=customers.filter(c=>(c.name+c.email+c.phone).toLowerCase().includes(q)).map(c=>`<tr><td><div class="customer-cell"><span class="tiny-avatar">${initials(c.name)}</span><b>${c.name}</b></div></td><td>${c.email}</td><td>${c.phone}</td><td>${c.orders}</td><td><b>${money(c.spent)}</b></td></tr>`).join("")||'<tr><td colspan="5">No customers found.</td></tr>';
 $("#customerCount").textContent=(426+customers.length-5).toLocaleString("en-IN");
}
function renderExpenses(){$("#expenseList").innerHTML=expenses.map(e=>`<div class="expense-row"><span class="expense-symbol">${e[3]}</span><div><strong>${e[0]}</strong><small>${e[1]}</small></div><b>${e[2]}</b></div>`).join("")}
function renderBars(){
 const vals=[[42,24],[55,31],[49,29],[68,38],[61,35],[78,46],[72,43],[89,52],[76,44],[95,58],[84,49],[100,63]];
 $("#barChart").innerHTML=vals.map((v,i)=>`<div class="bar-group"><div class="bar" style="height:${v[0]*1.65}px"></div><div class="bar profit" style="height:${v[1]*1.65}px"></div><span class="bar-label">${["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i]}</span></div>`).join("");
}
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2600)}
function showPage(page){
 $$(".page-section").forEach(s=>s.classList.toggle("active",s.id===`page-${page}`));
 $$(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===page));
 const label=({overview:"Overview",inventory:"Inventory",sales:"Sales",expenses:"Expenses",customers:"Customers",reports:"Reports & analytics",assistant:"AI Assistant"})[page]||"Overview";
 $("#breadcrumbCurrent").textContent=label;$("#sidebar").classList.remove("open");window.scrollTo({top:0,behavior:"smooth"});
}
$$("[data-page]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.page)));
$("#mobileMenu").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
document.addEventListener("click",e=>{if(window.innerWidth<=820&&!$("#sidebar").contains(e.target)&&!$("#mobileMenu").contains(e.target))$("#sidebar").classList.remove("open")});
$("#todayLabel").textContent=new Date().toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"});
$("#notificationBtn").addEventListener("click",()=>toast("You are all caught up!"));
$("#revenueRange").addEventListener("change",e=>toast(`Showing ${e.target.options[e.target.selectedIndex].text.toLowerCase()} sample data`));
$("#productSearch").addEventListener("input",renderInventory);$("#stockFilter").addEventListener("change",renderInventory);
$("#salesSearch").addEventListener("input",renderSales);$("#customerSearch").addEventListener("input",renderCustomers);

const backdrop=$("#modalBackdrop"), modalFields=$("#modalFields");
function openModal(type){
 const configs={
 product:{title:"Add a product",fields:[["name","Product name","text","e.g. Bluetooth Speaker"],["category","Category","text","e.g. Electronics"],["price","Price (₹)","number","799"],["qty","Quantity","number","20"]]},
 sale:{title:"Record a sale",fields:[["name","Customer name","text","Customer name"],["amount","Sale amount (₹)","number","1500"],["payment","Payment method","select",["UPI","Card","Cash","Net banking"]]]},
 expense:{title:"Add an expense",fields:[["name","Expense title","text","e.g. Internet bill"],["category","Category","select",["Operations","Inventory","Marketing","Other"]],["amount","Amount (₹)","number","2500"]]},
 customer:{title:"Add a customer",fields:[["name","Customer name","text","Full name"],["email","Email address","email","name@example.com"],["phone","Phone number","tel","+91"]]}
 };
 const c=configs[type];$("#modalTitle").textContent=c.title;$("#modalForm").dataset.type=type;
 modalFields.innerHTML=c.fields.map(([id,label,kind,placeholder])=>`<div class="field"><label for="field-${id}">${label}</label>${kind==="select"?`<select id="field-${id}" name="${id}">${placeholder.map(x=>`<option>${x}</option>`).join("")}</select>`:`<input id="field-${id}" name="${id}" type="${kind}" placeholder="${placeholder}" required ${kind==="number"?'min="0" step="1"':''}>`}</div>`).join("");
 backdrop.classList.add("show");backdrop.setAttribute("aria-hidden","false");$("#field-"+c.fields[0][0]).focus();
}
function closeModal(){backdrop.classList.remove("show");backdrop.setAttribute("aria-hidden","true")}
$("#closeModal").addEventListener("click",closeModal);$("#cancelModal").addEventListener("click",closeModal);
backdrop.addEventListener("click",e=>{if(e.target===backdrop)closeModal()});
$("#addProductBtn").addEventListener("click",()=>openModal("product"));
$("#quickSaleBtn").addEventListener("click",()=>openModal("sale"));$("#salesRecordBtn").addEventListener("click",()=>openModal("sale"));
$("#addExpenseBtn").addEventListener("click",()=>openModal("expense"));$("#addCustomerBtn").addEventListener("click",()=>openModal("customer"));
$("#modalForm").addEventListener("submit",e=>{
 e.preventDefault();const data=Object.fromEntries(new FormData(e.target).entries()),type=e.target.dataset.type;
 if(type==="product"){products.unshift({name:data.name,sku:"SKU-"+Math.floor(1000+Math.random()*8999),category:data.category,price:+data.price,qty:+data.qty});renderInventory();toast("Product added to your inventory.");}
 if(type==="sale"){const amount=+data.amount;transactions.unshift({id:"#BP-"+(1085+transactions.length-5),name:data.name,date:new Date().toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"}),amount,payment:data.payment,status:"Paid"});renderRecent();renderSales();toast("Sale recorded successfully.");}
 if(type==="expense"){expenses.unshift([data.name,data.category,money(+data.amount),"₹"]);renderExpenses();toast("Expense added successfully.");}
 if(type==="customer"){customers.unshift({name:data.name,email:data.email,phone:data.phone,orders:0,spent:0});renderCustomers();toast("Customer added successfully.");}
 closeModal();e.target.reset();
});
const replies=[
 [/sales|revenue|increase|grow/i,"To encourage sales growth, consider highlighting your best-selling products, creating a simple repeat-customer offer and sharing useful product updates with customers. Review which ideas lead to actual purchases before investing more."],
 [/restock|stock|inventory|product/i,"Based on the sample inventory, Wireless Mouse has 4 units and Notebook A5 has 7 units. These are the two lowest-stock items shown. Review recent demand and supplier lead times before placing a replenishment order."],
 [/profit|expense|cost|margin/i,"Your sample dashboard shows revenue of ₹2,48,560 and expenses of ₹86,420, leaving an estimated net profit of ₹1,62,140. Review recurring operating costs and compare category spending month by month to identify savings."],
 [/customer|retention|repeat/i,"You can encourage repeat purchases with helpful follow-ups, clear product information and a simple loyalty benefit. Track repeat orders over time to see whether these activities are working."],
 [/hello|hi|hey/i,"Hi! I can help you explore the sample sales, inventory and expense information in this BizPilot demo. Try asking about revenue, restocking or profit."]
];
function addMessage(text,isUser=false){
 const wrap=document.createElement("div");wrap.className=`message ${isUser?"user-message":""}`;
 const avatar=document.createElement("div");avatar.className="message-avatar";avatar.textContent=isUser?"HM":"✧";
 const bubble=document.createElement("div");bubble.className="message-bubble";
 const p=document.createElement("p");p.textContent=text;bubble.append(p);wrap.append(avatar,bubble);$("#chatMessages").append(wrap);$("#chatMessages").scrollTop=$("#chatMessages").scrollHeight;
}
function askAssistant(q){if(!q.trim())return;addMessage(q,true);const match=replies.find(r=>r[0].test(q));const answer=match?match[1]:"I can help with the sample data shown in this demo. Try asking about increasing sales, products that need restocking, monthly profit or customer retention.";setTimeout(()=>addMessage(answer),250)}
$("#chatForm").addEventListener("submit",e=>{e.preventDefault();const input=$("#chatInput");askAssistant(input.value);input.value=""});
$$("[data-question]").forEach(b=>b.addEventListener("click",()=>askAssistant(b.dataset.question)));
$("#downloadReportBtn").addEventListener("click",()=>{
 const rows=[["Month","Revenue (INR)","Profit (INR)"],["Jan",42000,24000],["Feb",55000,31000],["Mar",49000,29000],["Apr",68000,38000],["May",61000,35000],["Jun",78000,46000],["Jul",72000,43000],["Aug",89000,52000],["Sep",76000,44000],["Oct",95000,58000],["Nov",84000,49000],["Dec",100000,63000]];
 const csv=rows.map(r=>r.join(",")).join("\n"),blob=new Blob([csv],{type:"text/csv"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="bizpilot-monthly-report.csv";a.click();URL.revokeObjectURL(url);toast("Your sample report has been downloaded.");
});
renderRecent();renderInventory();renderSales();renderCustomers();renderExpenses();renderBars();
loadDashboardData();