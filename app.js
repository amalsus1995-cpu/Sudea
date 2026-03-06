
function submitApplication(){

let requestNumber = Date.now();

let applicants = JSON.parse(localStorage.getItem("applicants")) || [];

let newApplicant = {

requestNumber:requestNumber,
name:document.getElementById("name").value,
phone:document.getElementById("phone").value,
city:document.getElementById("city").value,
status:"قيد المراجعة"

};

applicants.push(newApplicant);

localStorage.setItem("applicants",JSON.stringify(applicants));
localStorage.setItem("lastRequest",requestNumber);

window.location="success.html";

}

function checkStatus(){

let number=document.getElementById("requestNumber").value;

let applicants=JSON.parse(localStorage.getItem("applicants"))||[];

let found=applicants.find(a=>a.requestNumber==number);

if(found){

document.getElementById("result").innerText=found.status;

}else{

document.getElementById("result").innerText="رقم الطلب غير موجود";

}

}

function loadApplicants(){

let applicants=JSON.parse(localStorage.getItem("applicants"))||[];

let html="";

applicants.forEach((a,i)=>{

html+=`

<tr>

<td>${a.requestNumber}</td>
<td>${a.name}</td>
<td>${a.phone}</td>
<td>${a.city}</td>
<td>${a.status}</td>

<td>

<button onclick="accept(${i})">قبول</button>
<button onclick="reject(${i})">رفض</button>

</td>

</tr>

`;

});

let table=document.getElementById("table");
if(table){table.innerHTML=html;}

}

function accept(i){

let applicants=JSON.parse(localStorage.getItem("applicants"));
applicants[i].status="تم القبول";

localStorage.setItem("applicants",JSON.stringify(applicants));
loadApplicants();

}

function reject(i){

let applicants=JSON.parse(localStorage.getItem("applicants"));
applicants[i].status="تم الرفض";

localStorage.setItem("applicants",JSON.stringify(applicants));
loadApplicants();

}

loadApplicants();
