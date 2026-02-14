// Attendance Calculation Logic
function calculateAttendance() {
    const attended = parseInt(document.getElementById('attended').value, 10);
    const total = parseInt(document.getElementById('total').value, 10);
    const resultDiv = document.getElementById('attendance-result');

    // Validate input
    if (isNaN(attended) || isNaN(total) || attended < 0 || total <= 0 || attended > total) {
        resultDiv.innerHTML = "❌ Please enter valid positive numbers!";
        resultDiv.style.color = "red";
        return;
    }

    // Calculate current attendance percentage
    const attendancePercentage = ((attended / total) * 100).toFixed(2);
    let message = `✅ Current Attendance: <strong>${attendancePercentage}%</strong><br>`;

    if (attendancePercentage >= 75) {
        const maxBunks = Math.floor((attended - (0.75 * total)) / 0.75);
        message += `🎉 You can bunk <strong>${maxBunks}</strong> more class${maxBunks === 1 ? '' : 'es'} and still maintain 75%!`;
    } else {
        const neededClasses = Math.ceil((0.75 * total - attended) / 0.25);
        message += `📚 You must attend <strong>${neededClasses}</strong> more class${neededClasses === 1 ? '' : 'es'} to reach 75%!`;
    }

    resultDiv.innerHTML = message;
    resultDiv.style.color = "#1a237e";
}

// Store subjects and attendance data
const mstSubjects = [];

// Select elements
const subjectInput = document.getElementById('mst-subject');
const attendedInput = document.getElementById('mst-attended');
const totalInput = document.getElementById('mst-total');
const addButton = document.getElementById('add-btn');
const calcButton = document.getElementById('calc-btn');
const tableBody = document.querySelector('#mst-table tbody');
const resultDiv = document.getElementById('mst-result');

// Add Subject Handler
addButton.addEventListener('click', () => {
    const subject = subjectInput.value.trim();
    const attended = parseInt(attendedInput.value, 10);
    const total = parseInt(totalInput.value, 10);

    // Validation
    if (!subject || isNaN(attended) || isNaN(total) || attended < 0 || total <= 0 || attended > total) {
        alert("❌ Please enter valid subject and attendance details.");
        return;
    }

    // Store Subject
    mstSubjects.push({ subject, attended, total });
    updateTable();

    // Clear Input
    subjectInput.value = '';
    attendedInput.value = '';
    totalInput.value = '';
});

// Update the Attendance Table
function updateTable() {
    tableBody.innerHTML = '';

    mstSubjects.forEach((item, index) => {
        const attendance = ((item.attended / item.total) * 100).toFixed(2);
        const row = `
            <tr>
                <td>${index + 1}</td>
                <td>${item.subject}</td>
                <td>${item.attended} / ${item.total} → ${attendance}%</td>
            </tr>
        `;
        tableBody.innerHTML += row;
    });
}

// Calculate Overall Attendance
calcButton.addEventListener('click', () => {
    if (mstSubjects.length === 0) {
        alert("❌ Add at least one subject to calculate.");
        return;
    }

    let totalAttended = 0;
    let totalClasses = 0;
    const below75 = [];

    mstSubjects.forEach(item => {
        totalAttended += item.attended;
        totalClasses += item.total;

        const attendance = (item.attended / item.total) * 100;
        if (attendance < 75) {
            below75.push({
                subject: item.subject,
                attendance: attendance.toFixed(2),
                needed: Math.ceil((0.75 * item.total) - item.attended)
            });
        }
    });

    // Overall Attendance Calculation
    const overallAttendance = ((totalAttended / totalClasses) * 100).toFixed(2);
    let summary = `<p>📊 <strong>Overall Attendance:</strong> ${totalAttended} / ${totalClasses} → ${overallAttendance}%</p>`;

    // Subjects Below 75%
    if (below75.length > 0) {
        summary += `<p>⚠️ <strong>Subjects Below 75%:</strong> ${below75.map(s => `${s.subject} (${s.attendance}%)`).join(', ')}</p>`;

        const neededClasses = below75.map(s => `${s.subject}: Attend ${s.needed} more class(es)`);
        summary += `<p>📈 <strong>Classes Needed:</strong> ${neededClasses.join(', ')}</p>`;
    } else {
        summary += `<p>✅ All subjects are above 75%!</p>`;
    }

    // Display Result
    resultDiv.innerHTML = summary;
});
// Toggle "How It Works" Sidebar
const howItWorksToggle = document.querySelector('a[title="How It Works"]');
const howItWorksSidebar = document.getElementById('how-it-works-sidebar');

howItWorksToggle.addEventListener('click', function (event) {
    event.preventDefault();
    howItWorksSidebar.classList.toggle('active');
});

// Close "How It Works" Sidebar when clicking outside or on the sidebar (small screens)
document.addEventListener('click', (e) => {
    if (!howItWorksSidebar.contains(e.target) && !howItWorksToggle.contains(e.target)) {
        howItWorksSidebar.classList.remove('active');
    }
});

// Close "How It Works" Sidebar when clicking on the sidebar itself (small screens)
howItWorksSidebar.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
        howItWorksSidebar.classList.remove('active');
    }
});

// About Us Sidebar Toggle
const aboutUsToggle = document.querySelector('a[title="About Us"]');
const aboutUsSidebar = document.getElementById('about-us-sidebar');

aboutUsToggle.addEventListener('click', (e) => {
    e.preventDefault();
    aboutUsSidebar.classList.toggle('open');
});

// Close About Us Sidebar when clicking outside or on the sidebar (small screens)
document.addEventListener('click', (e) => {
    if (!aboutUsSidebar.contains(e.target) && !aboutUsToggle.contains(e.target)) {
        aboutUsSidebar.classList.remove('open');
    }
});

// Close About Us Sidebar when clicking on the sidebar itself (small screens)
aboutUsSidebar.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
        aboutUsSidebar.classList.remove('open');
    }
});

// ... rest of your JavaScript code ...
// Attendance Prediction Logic (Combined Bunk & Attend)
document.getElementById('predict-btn').addEventListener('click', () => {
    const attended = parseInt(document.getElementById('attended').value, 10);
    const total = parseInt(document.getElementById('total').value, 10);
    const bunk = parseInt(document.getElementById('bunk-classes').value, 10);
    const attend = parseInt(document.getElementById('attend-classes').value, 10);
    const predictionDiv = document.getElementById('prediction-result');

    // Input Validation
    if (isNaN(attended) || isNaN(total) || attended < 0 || total <= 0) {
        predictionDiv.innerHTML = "❌ Enter valid attendance details!";
        predictionDiv.style.color = 'red';
        return;
    }

    if (isNaN(bunk) || isNaN(attend) || bunk < 0 || attend < 0) {
        predictionDiv.innerHTML = "❌ Enter valid numbers for prediction!";
        predictionDiv.style.color = "red";
        return;
    }

    // Calculate Predicted Attendance After Bunking & Attending
    const newAttended = attended + attend; // Adding attended classes
    const newTotal = total + bunk + attend; // Adding total classes
    const predictedAttendance = ((newAttended / newTotal) * 100).toFixed(2);

    // Display Prediction Result
    predictionDiv.innerHTML = `
        📊 If you bunk <strong>${bunk}</strong> class${bunk === 1 ? '' : 'es'} and attend <strong>${attend}</strong> class${attend === 1 ? '' : 'es'}:<br>
        Your predicted attendance will be <strong>${predictedAttendance}%</strong>.
    `;
    predictionDiv.style.color = "#1a237e";
});
// Limit input length
document.getElementById('attended').setAttribute('maxlength', 10);
document.getElementById('total').setAttribute('maxlength', 10);
document.getElementById('mst-subject').setAttribute('maxlength', 50);
document.getElementById('mst-attended').setAttribute('maxlength', 10);
document.getElementById('mst-total').setAttribute('maxlength', 10);
document.getElementById('bunk-classes').setAttribute('maxlength', 10);
document.getElementById('attend-classes').setAttribute('maxlength', 10);