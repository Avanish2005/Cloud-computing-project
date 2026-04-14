const SUPABASE_URL = "https://ggacemlddabiyuaqtrrt.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdnYWNlbWxkZGFiaXl1YXF0cnJ0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYxNTM1MDEsImV4cCI6MjA5MTcyOTUwMX0.lsuS0I66GCdyiV8QywZdcS9PGml7RVORGe0ae7hpHmE";

// Add Student
async function addStudent() {
  const name = document.getElementById("name").value;
  const roll = document.getElementById("roll").value;

  const res = await fetch(`${SUPABASE_URL}/rest/v1/students`, {
    method: "POST",
    headers: {
      "apikey": SUPABASE_KEY,
      "Authorization": `Bearer ${SUPABASE_KEY}`,
      "Content-Type": "application/json",
      "Prefer": "return=minimal"
    },
    body: JSON.stringify({
      name: name,
      roll_no: roll
    })
  });

  if (res.ok) {
    alert("Student Added ✅");
  } else {
    alert("Error ❌");
    console.log(await res.text());
  }
}

// Add Marks
async function addMarks() {
  const student_id = document.getElementById("student_id").value;
  const subject = document.getElementById("subject").value;
  const marks = document.getElementById("marks").value;

  const res = await fetch(`${SUPABASE_URL}/rest/v1/marks`, {
    method: "POST",
    headers: {
      "apikey": SUPABASE_KEY,
      "Authorization": `Bearer ${SUPABASE_KEY}`,
      "Content-Type": "application/json",
      "Prefer": "return=minimal"
    },
    body: JSON.stringify({
      student_id: Number(student_id),
      subject: subject,
      marks: Number(marks)
    })
  });

  if (res.ok) {
    alert("Marks Added ✅");
  } else {
    alert("Error ❌");
    console.log(await res.text());
  }
}

// Load Data
async function loadData() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/marks`, {
    headers: {
      "apikey": SUPABASE_KEY,
      "Authorization": `Bearer ${SUPABASE_KEY}`
    }
  });

  const data = await res.json();
  const table = document.getElementById("table");

  table.innerHTML = `
    <tr>
      <th>Student ID</th>
      <th>Subject</th>
      <th>Marks</th>
    </tr>
  `;

  data.forEach(item => {
    const row = table.insertRow();
    row.insertCell(0).innerText = item.student_id;
    row.insertCell(1).innerText = item.subject;
    row.insertCell(2).innerText = item.marks;
  });
}