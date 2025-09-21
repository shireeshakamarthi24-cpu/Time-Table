// Sample timetable data (table format: Mon-Sat, 6 periods)
let timetables = {
  CSE: {
    3: [
      ["Mon", "ML", "OS", "ESPS", "QTA", "ML/FSD Lab", "—"],
      ["Tue", "IoT", "SE", "T/OS Lab", "SE", "ML", "—"],
      ["Wed", "ESPS", "ML", "OS", "IoT", "Sports", "—"],
      ["Thu", "SE", "ML", "OS/FSD Lab", "—", "IoT", "OS"],
      ["Fri", "QTA", "SE", "T/ML Lab", "OS", "QTA", "—"],
      ["Sat", "OS", "ESPS", "QTA", "IoT", "ML", "ESPS"]
    ],
    1: [["Mon","Eng","Math","Physics","Chem","C Prog","—"],
        ["Tue","Math","Eng","C Prog","Physics","Chem","—"],
        ["Wed","Physics","Math","C Prog","Lab","—","—"],
        ["Thu","Chem","Math","Physics","Eng","Lab","—"],
        ["Fri","C Prog","Eng","Physics","Math","Chem","—"],
        ["Sat","Eng","Physics","Math","C Prog","—","—"]],
    2: [["Mon","DS","DBMS","Math","OS","SE","—"],
        ["Tue","Math","DS","DBMS","Lab","—","—"],
        ["Wed","OS","SE","Math","DS","—","—"],
        ["Thu","DBMS","OS","Math","Lab","—","—"],
        ["Fri","SE","Math","DS","OS","DBMS","—"],
        ["Sat","Math","SE","OS","DBMS","DS","—"]],
    4: [["Mon","AI","Cloud","Elective","Elective","Project","—"],
        ["Tue","Cloud","AI","Elective","Lab","—","—"],
        ["Wed","Elective","Project","AI","Cloud","—","—"],
        ["Thu","AI","Cloud","Elective","Lab","—","—"],
        ["Fri","Cloud","AI","Project","Elective","—","—"],
        ["Sat","Elective","AI","Cloud","Project","—","—"]]
  },
  // Other departments (ECE, EEE, ME, CE) → simple demo data
  ECE: {
    1: [["Mon","Math","Circuits","Physics","Chem","—","—"],
        ["Tue","Physics","Math","Signals","Lab","—","—"],
        ["Wed","Circuits","Math","Signals","—","—","—"],
        ["Thu","Math","Signals","Physics","Lab","—","—"],
        ["Fri","Signals","Physics","Math","Circuits","—","—"],
        ["Sat","Math","Circuits","Signals","Physics","—","—"]],
    2: [["Mon","Signals","Comm","Math","DSP","—","—"],
        ["Tue","Comm","Math","Signals","Lab","—","—"],
        ["Wed","Math","DSP","Signals","Comm","—","—"],
        ["Thu","Comm","Lab","Signals","Math","—","—"],
        ["Fri","Signals","DSP","Comm","Math","—","—"],
        ["Sat","DSP","Signals","Comm","Math","—","—"]],
    3: [["Mon","DSP","VLSI","Signals","Comm","Lab","—"],
        ["Tue","Signals","DSP","Comm","VLSI","—","—"],
        ["Wed","Comm","VLSI","DSP","Signals","—","—"],
        ["Thu","VLSI","Comm","DSP","Lab","—","—"],
        ["Fri","DSP","Signals","Comm","VLSI","—","—"],
        ["Sat","Signals","Comm","VLSI","DSP","—","—"]],
    4: [["Mon","Wireless","Robotics","DSP","Lab","—","—"],
        ["Tue","Robotics","Wireless","DSP","Comm","—","—"],
        ["Wed","Wireless","DSP","Robotics","Lab","—","—"],
        ["Thu","Robotics","DSP","Wireless","Comm","—","—"],
        ["Fri","DSP","Wireless","Robotics","Comm","—","—"],
        ["Sat","Wireless","Robotics","DSP","Comm","—","—"]]
  },
  // Add similar structures for EEE, ME, CE if needed
};

// Login logic (same as before)
document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", function(e) {
      e.preventDefault();
      let user = document.getElementById("username").value;
      let pass = document.getElementById("password").value;

      if (user === "faculty" && pass === "1234") {
        localStorage.setItem("role", "faculty");
        window.location.href = "dashboard.html";
      } else if (user === "student" && pass === "1234") {
        localStorage.setItem("role", "student");
        window.location.href = "dashboard.html";
      } else {
        document.getElementById("errorMsg").innerText = "Invalid credentials!";
      }
    });
  }

  if (document.getElementById("roleTitle")) {
    const role = localStorage.getItem("role");
    document.getElementById("roleTitle").innerText = 
      role === "faculty" ? "Welcome Faculty - Modify Timetables" : "Welcome Student - View Timetables";

    if (role === "faculty") {
      document.getElementById("facultyTools").style.display = "block";
    }
  }
});

// Render timetable as table
function renderTable(data) {
  let table = "<table><tr><th>Day</th><th>Period 1</th><th>Period 2</th><th>Period 3</th><th>Period 4</th><th>Period 5</th><th>Period 6</th></tr>";
  data.forEach(row => {
    table += "<tr>";
    row.forEach(cell => {
      table += `<td>${cell}</td>`;
    });
    table += "</tr>";
  });
  table += "</table>";
  return table;
}

// Show timetable
function showTimetable() {
  const dept = document.getElementById("departmentSelect").value;
  const year = document.getElementById("yearSelect").value;
  const display = document.getElementById("timetableDisplay");

  if (dept && year) {
    let key = `${dept}_${year}`;
    let saved = localStorage.getItem(key);
    if (saved) {
      let parsed = JSON.parse(saved);
      display.innerHTML = `<h3>${dept} - Year ${year}</h3>${renderTable(parsed)}`;
    } else {
      display.innerHTML = `<h3>${dept} - Year ${year}</h3>${renderTable(timetables[dept][year])}`;
    }
  } else {
    display.innerHTML = `<p>Please select both department and year.</p>`;
  }
}

// Save timetable (faculty only, CSV input → table)
function saveTimetable() {
  const dept = document.getElementById("departmentSelect").value;
  const year = document.getElementById("yearSelect").value;
  const newData = document.getElementById("newTimetable").value.trim();

  if (dept && year && newData !== "") {
    let rows = newData.split("\n").map(r => r.split(","));
    let key = `${dept}_${year}`;
    localStorage.setItem(key, JSON.stringify(rows));
    alert("Timetable updated successfully!");
    showTimetable();
  } else {
    alert("Please select department, year and enter timetable data!");
  }
}
