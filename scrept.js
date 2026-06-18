//head

const headhome = document.getElementById("home");
const cantainer = document.getElementById("cantainer");

headhome.addEventListener("click", () => {
    cantainer.scrollIntoView({ behavior: "smooth" });
});


const headabout = document.getElementById("about");
const about = document.getElementById("about");

headabout .addEventListener("click", () => {
    about.scrollIntoView({ behavior: "smooth" });
});


const headcomplaint = document.getElementById("complaint");
const complaintform1 = document.getElementById("complaint-form");

headcomplaint .addEventListener("click", () => {
    complaintform1.scrollIntoView({ behavior: "smooth" });
});

const headtrack = document.getElementById("track");
const trackk = document.getElementById("deshbord");

headtrack .addEventListener("click", () => {
    trackk.scrollIntoView({ behavior: "smooth" });
});


const complaintBtn = document.getElementById("btn-1");
const complaintForm = document.getElementById("complaint-form");

complaintBtn.addEventListener("click", () => {
    complaintForm.scrollIntoView({ behavior: "smooth" });
});

const trackbtn = document.getElementById("btn-2");
const deshbord = document.getElementById("deshbord");

trackbtn.addEventListener("click",() =>{
deshbord.scrollIntoView({ behavior: "smooth"});
});

const form = document.querySelector("#complaint-form");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.querySelector('#name').value;
    const mobile = document.querySelector('#mob').value;
    const department = document.querySelector("#Department").value;
    const Location = document.querySelector('#Location').value;
    const description = document.querySelector('#Description').value;

const noDataRow = document.getElementById('no-data-row');
    if (noDataRow) {
        noDataRow.remove();
    }

    // 2. Aaj ki date aur ek random ID generate karna
    const currentDate = new Date().toLocaleDateString();
    const randomId = "#" + Math.floor(1000 + Math.random() * 9000);

    // 3. Table ya uske tbody ko select karna
    // Aapke HTML me tbody bahar hai, isliye hum safety ke liye table element ke andar hi insert karenge
    const table = document.getElementById('complaint-table');

    // 4. Naya Row (tr) banana
    const newRow = document.createElement('tr');

    // 5. Naye Row me aapke dashboard ke design ke mutabik columns (td) daalna
    newRow.innerHTML = `
        <td><strong>${randomId}</strong><br>${currentDate}</td>
        <td><strong>${name}</strong><br>${mob}</td>
        <td><strong>[${Department} Dept]</strong><br>${Description}<br><small>📍 ${location}</small></td>
        <td><span style="color: #666; font-size: 12px;">No Image</span></td>
        <td><span style="background: #ffeeba; color: #856404; padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: bold;">pending</span></td>
        <td><button style="padding: 2px 6px; cursor: pointer;">Action</button></td>
    `;

    // 6. Naye row ko table ke headers ke theek baad (sabse upar) add karna
    table.appendChild(newRow);

    // 7. Form ko submit hone ke baad khali (reset) kar dena
    document.querySelector('#complaint-form form').reset();
});
   

   