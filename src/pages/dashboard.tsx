import { useState } from "react";

export default function Dashboard(){

const [leads,setLeads]=useState([
{
name:"Rahul",
email:"rahul@gmail.com",
status:"Qualified",
source:"Instagram"
}
]);

const [name,setName]=useState("");
const [email,setEmail]=useState("");

const addLead=()=>{

setLeads([
...leads,
{
name,
email,
status:"New",
source:"Website"
}
]);

setName("");
setEmail("");

};

return(

<div style={{padding:"20px"}}>

<h1>Smart Leads Dashboard</h1>

<div>

<input
placeholder="Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<input
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<button onClick={addLead}>
Add Lead
</button>

</div>

<table
border={1}
cellPadding={10}
style={{marginTop:"20px"}}
>

<thead>

<tr>

<th>Name</th>
<th>Email</th>
<th>Status</th>
<th>Source</th>

</tr>

</thead>

<tbody>

{
leads.map((lead,index)=>(

<tr key={index}>

<td>{lead.name}</td>

<td>{lead.email}</td>

<td>{lead.status}</td>

<td>{lead.source}</td>

</tr>

))
}

</tbody>

</table>

</div>

);

}