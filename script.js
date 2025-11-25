// Sample program data
const programs = [
    { id: 1, name: "College Website with Advanced HTML", description: "Program to create your college website using advanced HTML tags", students: [] },
    { id: 2, name: "Countries Details with HTML", description: "Program to create several countries details in paragraph and display its details using HTML language", students: [] },
    { id: 3, name: "Bullets, Numbers and Tables", description: "Program to create bullets and numbers and table format using HTML", students: [] },
    { id: 4, name: "Frames and Frameset", description: "Program to create frames and frameset using HTML language", students: [] },
    { id: 5, name: "Bio Data Creation", description: "Program to create bio data using HTML", students: [] },
    { id: 6, name: "Registration Form (HTML & PHP)", description: "Program to create registration form for inter-collegiate function HTML & PHP language", students: [] },
    { id: 7, name: "Customer Details with Validation (PHP)", description: "Program to create customer details accept forms using validation concept in PHP language", students: [] },
    { id: 8, name: "Prime Number Finder (PHP)", description: "Program to find prime number for given between two numbers using PHP", students: [] }
];

// DOM elements
const tabs = document.querySelectorAll('.tab');
const tabContents = document.querySelectorAll('.tab-content');
const programSelectionForm = document.getElementById('programSelectionForm');
const programList = document.getElementById('programList');
const programDashboard = document.getElementById('programDashboard');
const adminBtn = document.getElementById('adminBtn');
const adminModal = document.getElementById('adminModal');
const closeAdminModal = document.getElementById('closeAdminModal');
const loginAdmin = document.getElementById('loginAdmin');
const adminPanel = document.getElementById('adminPanel');
const exportPrograms = document.getElementById('exportPrograms');
const exportStudents = document.getElementById('exportStudents');
const resetSystem = document.getElementById('resetSystem');

// Tab switching
tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const tabId = tab.getAttribute('data-tab');
        
        // Update active tab
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        // Update active tab content
        tabContents.forEach(content => content.classList.remove('active'));
        document.getElementById(`${tabId}-tab`).classList.add('active');
        
        // Refresh data when switching to dashboard
        if (tabId === 'dashboard') {
            updateDashboard();
        }
    });
});

// Program selection form submission
programSelectionForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Reset error messages
    document.querySelectorAll('.error-message').forEach(element => {
        element.style.display = 'none';
    });
    
    let isValid = true;
    
    // Validate program name
    const programName = document.getElementById('programName');
    if (!programName.value) {
        document.getElementById('programNameError').style.display = 'block';
        isValid = false;
    }
    
    // Validate student names
    const student1 = document.getElementById('student1');
    if (!student1.value.trim()) {
        document.getElementById('student1Error').style.display = 'block';
        isValid = false;
    }
    
    const student2 = document.getElementById('student2');
    if (!student2.value.trim()) {
        document.getElementById('student2Error').style.display = 'block';
        isValid = false;
    }
    
    // Check if both students have the same name
    if (student1.value.trim() && student2.value.trim() && 
        student1.value.trim().toLowerCase() === student2.value.trim().toLowerCase()) {
        alert('Student names cannot be the same. Please enter different students.');
        isValid = false;
    }
    
    if (isValid) {
        const programId = parseInt(programName.value);
        const program = programs.find(p => p.id === programId);
        
        // Check if program already has students
        if (program.students.length >= 2) {
            alert('This program already has 2 students assigned. Please select another program.');
            return;
        }
        
        // Check if students are already assigned to any program
        const student1Name = student1.value.trim();
        const student2Name = student2.value.trim();
        
        const isStudent1Assigned = programs.some(p => 
            p.students.some(s => s.name.toLowerCase() === student1Name.toLowerCase())
        );
        
        const isStudent2Assigned = programs.some(p => 
            p.students.some(s => s.name.toLowerCase() === student2Name.toLowerCase())
        );
        
        if (isStudent1Assigned) {
            alert(`Student "${student1Name}" is already assigned to a program. Each student can only be assigned to one program.`);
            return;
        }
        
        if (isStudent2Assigned) {
            alert(`Student "${student2Name}" is already assigned to a program. Each student can only be assigned to one program.`);
            return;
        }
        
        // Add students to program
        const student1Data = {
            name: student1Name,
            email: document.getElementById('studentEmail1').value.trim() || null
        };
        
        const student2Data = {
            name: student2Name,
            email: document.getElementById('studentEmail2').value.trim() || null
        };
        
        program.students.push(student1Data, student2Data);
        
        // Save to localStorage
        saveToLocalStorage();
        
        // Show success message
        alert(`Students successfully assigned to ${program.name}`);
        
        // Reset form
        this.reset();
        
        // Update program list
        updateProgramList();
        
        // Update dashboard if active
        if (document.getElementById('dashboard-tab').classList.contains('active')) {
            updateDashboard();
        }
    }
});

// Admin modal
adminBtn.addEventListener('click', () => {
    adminModal.style.display = 'flex';
});

closeAdminModal.addEventListener('click', () => {
    adminModal.style.display = 'none';
    adminPanel.style.display = 'none';
    document.getElementById('adminPassword').value = '';
    document.getElementById('adminPasswordError').style.display = 'none';
});

loginAdmin.addEventListener('click', () => {
    const password = document.getElementById('adminPassword').value;
    
    // Verify password using the hash function from pass.js
    if (verifyPassword(password)) {
        adminPanel.style.display = 'block';
        document.getElementById('adminPasswordError').style.display = 'none';
    } else {
        document.getElementById('adminPasswordError').style.display = 'block';
    }
});

// Export data functions
exportPrograms.addEventListener('click', () => {
    const programData = programs.map(program => {
        return {
            id: program.id,
            name: program.name,
            student1: program.students[0] ? program.students[0].name : 'Not assigned',
            student1Email: program.students[0] ? program.students[0].email : '',
            student2: program.students[1] ? program.students[1].name : 'Not assigned',
            student2Email: program.students[1] ? program.students[1].email : ''
        };
    });
    
    const csvContent = "data:text/csv;charset=utf-8," 
        + "Program ID,Program Name,Student 1,Student 1 Email,Student 2,Student 2 Email\n"
        + programData.map(p => 
            `${p.id},"${p.name}","${p.student1}","${p.student1Email}","${p.student2}","${p.student2Email}"`
        ).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "program_assignments.csv");
    document.body.appendChild(link);
    link.click();
});

exportStudents.addEventListener('click', () => {
    // Collect all students from all programs
    const allStudents = [];
    programs.forEach(program => {
        program.students.forEach(student => {
            allStudents.push({
                name: student.name,
                email: student.email || '',
                program: program.name
            });
        });
    });
    
    if (allStudents.length === 0) {
        alert('No students assigned to programs yet.');
        return;
    }
    
    const csvContent = "data:text/csv;charset=utf-8," 
        + "Student Name,Email,Program\n"
        + allStudents.map(s => `"${s.name}","${s.email}","${s.program}"`).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "student_assignments.csv");
    document.body.appendChild(link);
    link.click();
});

// Reset system
resetSystem.addEventListener('click', () => {
    if (confirm('Are you sure you want to reset the system? This will clear all program assignments.')) {
        programs.forEach(program => {
            program.students = [];
        });
        
        // Save to localStorage
        saveToLocalStorage();
        
        updateProgramList();
        updateDashboard();
        
        alert('System has been reset successfully.');
    }
});

// Helper functions
function updateProgramList() {
    programList.innerHTML = '';
    
    programs.forEach(program => {
        const programCard = document.createElement('div');
        programCard.className = 'program-card';
        
        const status = program.students.length >= 2 ? 'Full' : 'Available';
        const statusClass = program.students.length >= 2 ? 'status-full' : 'status-available';
        
        programCard.innerHTML = `
            <div class="program-title">${program.name}</div>
            <div class="program-description">${program.description}</div>
            <div class="program-meta">
                <div>Assigned: ${program.students.length}/2 students</div>
                <div class="program-status ${statusClass}">${status}</div>
            </div>
            ${program.students.length > 0 ? `
                <div class="student-list">
                    ${program.students.map(student => `
                        <div class="student-item">
                            <div>
                                <div class="student-name">${student.name}</div>
                                ${student.email ? `<div class="student-email">${student.email}</div>` : ''}
                            </div>
                            <div class="action-buttons">
                                <button class="action-btn delete-btn" data-program="${program.id}" data-student="${student.name}">Remove</button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            ` : ''}
        `;
        
        programList.appendChild(programCard);
    });
    
    // Add event listeners for remove buttons
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const programId = parseInt(this.getAttribute('data-program'));
            const studentName = this.getAttribute('data-student');
            const program = programs.find(p => p.id === programId);
            
            if (program && confirm(`Are you sure you want to remove ${studentName} from ${program.name}?`)) {
                program.students = program.students.filter(s => s.name !== studentName);
                
                // Save to localStorage
                saveToLocalStorage();
                
                updateProgramList();
                
                if (document.getElementById('dashboard-tab').classList.contains('active')) {
                    updateDashboard();
                }
            }
        });
    });
}

function updateDashboard() {
    // Update statistics
    const totalPrograms = programs.length;
    const assignedPrograms = programs.filter(p => p.students.length > 0).length;
    const assignedStudents = programs.reduce((total, program) => total + program.students.length, 0);
    const availableSlots = totalPrograms * 2 - assignedStudents;
    
    document.getElementById('totalPrograms').textContent = totalPrograms;
    document.getElementById('assignedPrograms').textContent = assignedPrograms;
    document.getElementById('assignedStudents').textContent = assignedStudents;
    document.getElementById('availableSlots').textContent = availableSlots;
    
    // Update program dashboard
    programDashboard.innerHTML = '';
    
    programs.forEach(program => {
        const programCard = document.createElement('div');
        programCard.className = 'program-card';
        
        const status = program.students.length >= 2 ? 'Full' : 'Available';
        const statusClass = program.students.length >= 2 ? 'status-full' : 'status-available';
        
        programCard.innerHTML = `
            <div class="program-title">Program ${program.id}: ${program.name}</div>
            <div class="program-description">${program.description}</div>
            <div class="program-meta">
                <div>Assigned: ${program.students.length}/2 students</div>
                <div class="program-status ${statusClass}">${status}</div>
            </div>
            <div class="student-list">
                ${program.students.length > 0 ? 
                    program.students.map(student => `
                        <div class="student-item">
                            <div>
                                <div class="student-name">${student.name}</div>
                                ${student.email ? `<div class="student-email">${student.email}</div>` : ''}
                            </div>
                        </div>
                    `).join('') 
                    : '<p>No students assigned yet.</p>'
                }
            </div>
        `;
        
        programDashboard.appendChild(programCard);
    });
}

// LocalStorage functions
function saveToLocalStorage() {
    localStorage.setItem('programData', JSON.stringify(programs));
}

function loadFromLocalStorage() {
    const savedData = localStorage.getItem('programData');
    if (savedData) {
        const parsedData = JSON.parse(savedData);
        programs.forEach((program, index) => {
            if (parsedData[index]) {
                program.students = parsedData[index].students;
            }
        });
    }
}

// Initialize the application
function init() {
    loadFromLocalStorage();
    updateProgramList();
    updateDashboard();
}

// Start the application
init();