/* ================================================
   PORTFOLIO ADMIN PANEL LOGIC — admin.js
   ================================================ */

'use strict';

// 1. Authentication
const PASSWORD = 'aakib2025';

function checkAuth() {
    if (sessionStorage.getItem('portfolio_admin_auth') === 'true') {
        document.getElementById('login-overlay').style.display = 'none';
        initAdmin();
    }
}

document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const pass = document.getElementById('login-password').value;
    if (pass === PASSWORD) {
        sessionStorage.setItem('portfolio_admin_auth', 'true');
        document.getElementById('login-overlay').style.display = 'none';
        initAdmin();
        showToast('Login successful', 'success');
    } else {
        showToast('Incorrect password', 'error');
    }
});

document.getElementById('btn-logout').addEventListener('click', () => {
    sessionStorage.removeItem('portfolio_admin_auth');
    location.reload();
});

checkAuth();

// 2. Navigation
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        
        const target = link.getAttribute('data-target');
        document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));
        document.getElementById(target).classList.add('active');
    });
});

// 3. UI Helpers
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// Data State
let currentData = {};

async function initAdmin() {
    currentData = await PortfolioData.load();
    populateForms();
    updateDashboardStats();
}

// 4. Form Population
function populateForms() {
    // About
    for (const key in currentData.about) {
        const input = document.getElementById(`about-${key}`);
        if (input) input.value = currentData.about[key];
    }
    
    // Social Links
    for (const key in currentData.socialLinks) {
        const input = document.getElementById(`social-${key}`);
        if (input) input.value = currentData.socialLinks[key];
    }
    
    // Roles
    renderRoles();
    
    // Experience
    renderExperience();
    
    // Skills
    renderSkills();
    
    // Projects
    renderProjects();
    
    // Education
    renderEducation();
}

function updateDashboardStats() {
    const statsGrid = document.getElementById('stats-grid');
    statsGrid.innerHTML = `
        <div class="stat-card"><h3>${currentData.experience.length}</h3><p>Experiences</p></div>
        <div class="stat-card"><h3>${currentData.skills.length}</h3><p>Skill Categories</p></div>
        <div class="stat-card"><h3>${currentData.projects.length}</h3><p>Projects</p></div>
        <div class="stat-card"><h3>${currentData.education.length}</h3><p>Education Entries</p></div>
        <div class="stat-card"><h3>${currentData.roles.length}</h3><p>Roles</p></div>
    `;
}

// --- Roles ---
function renderRoles() {
    const container = document.getElementById('roles-container');
    container.innerHTML = '';
    currentData.roles.forEach((role, i) => {
        const div = document.createElement('div');
        div.className = 'dynamic-item';
        div.innerHTML = `
            <input type="text" class="form-control role-input" value="${role}" data-index="${i}">
            <button type="button" class="btn btn-danger" onclick="removeRole(${i})">X</button>
        `;
        container.appendChild(div);
    });
}
window.addRole = function() { currentData.roles.push(''); renderRoles(); };
window.removeRole = function(i) { currentData.roles.splice(i, 1); renderRoles(); };

// --- Experience ---
function renderExperience() {
    const container = document.getElementById('experience-container');
    container.innerHTML = '';
    currentData.experience.forEach((exp, i) => {
        const card = document.createElement('div');
        card.className = 'item-card';
        card.innerHTML = `
            <div class="item-card-header">
                <h4>Experience #${i+1}</h4>
                <div class="item-card-actions">
                    <button type="button" class="btn btn-danger" onclick="removeExperience(${i})">Delete</button>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group"><label>Job Title</label><input type="text" class="form-control exp-title" value="${exp.jobTitle}"></div>
                <div class="form-group"><label>Company</label><input type="text" class="form-control exp-company" value="${exp.company}"></div>
            </div>
            <div class="form-row">
                <div class="form-group"><label>Duration</label><input type="text" class="form-control exp-duration" value="${exp.duration}"></div>
                <div class="form-group"><label>Side</label>
                    <select class="form-control exp-side">
                        <option value="left" ${exp.side === 'left' ? 'selected' : ''}>Left</option>
                        <option value="right" ${exp.side === 'right' ? 'selected' : ''}>Right</option>
                    </select>
                </div>
            </div>
            <div class="form-group">
                <label>Bullet Points (comma separated or multi-line)</label>
                <textarea class="form-control exp-points" rows="4">${exp.points.join('\n')}</textarea>
            </div>
            <div class="form-group">
                <label>Tech Tags (comma separated)</label>
                <input type="text" class="form-control exp-tags" value="${exp.techTags.join(', ')}">
            </div>
        `;
        container.appendChild(card);
    });
}
window.addExperience = function() {
    currentData.experience.push({ id: `exp-${Date.now()}`, jobTitle: '', company: '', duration: '', side: 'left', points: [], techTags: [] });
    renderExperience();
};
window.removeExperience = function(i) { currentData.experience.splice(i, 1); renderExperience(); };

// --- Skills ---
function renderSkills() {
    const container = document.getElementById('skills-container');
    container.innerHTML = '';
    currentData.skills.forEach((skill, i) => {
        const card = document.createElement('div');
        card.className = 'item-card';
        card.innerHTML = `
            <div class="item-card-header">
                <h4>Skill Category #${i+1}</h4>
                <div class="item-card-actions">
                    <button type="button" class="btn btn-danger" onclick="removeSkill(${i})">Delete</button>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group"><label>Category Name</label><input type="text" class="form-control skill-cat" value="${skill.category}"></div>
                <div class="form-group"><label>Icon (Emoji)</label><input type="text" class="form-control skill-icon" value="${skill.icon}"></div>
            </div>
            <div class="form-group">
                <label>Tags (comma separated)</label>
                <input type="text" class="form-control skill-tags" value="${skill.tags.join(', ')}">
            </div>
        `;
        container.appendChild(card);
    });
}
window.addSkill = function() {
    currentData.skills.push({ id: `skill-${Date.now()}`, category: '', icon: '', tags: [] });
    renderSkills();
};
window.removeSkill = function(i) { currentData.skills.splice(i, 1); renderSkills(); };

// --- Projects ---
function renderProjects() {
    const container = document.getElementById('projects-container');
    container.innerHTML = '';
    
    // Video options
    const videoOptions = ['<option value="">None</option>'];
    AVAILABLE_VIDEOS.forEach(v => {
        videoOptions.push(`<option value="${v}">${v}</option>`);
    });

    currentData.projects.forEach((proj, i) => {
        let vidHtml = '<select class="form-control proj-video">';
        videoOptions.forEach(opt => {
            if(proj.video && opt.includes('"' + proj.video + '"')) {
                vidHtml += opt.replace('">', '" selected>');
            } else {
                vidHtml += opt;
            }
        });
        vidHtml += '</select>';

        const card = document.createElement('div');
        card.className = 'item-card';
        card.innerHTML = `
            <div class="item-card-header">
                <h4>Project #${i+1}</h4>
                <div class="item-card-actions">
                    <button type="button" class="btn btn-danger" onclick="removeProject(${i})">Delete</button>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group"><label>Title</label><input type="text" class="form-control proj-title" value="${proj.title}"></div>
                <div class="form-group"><label>Type</label><input type="text" class="form-control proj-type" value="${proj.type}"></div>
            </div>
            <div class="form-group">
                <label>Description</label>
                <textarea class="form-control proj-desc">${proj.description}</textarea>
            </div>
            <div class="form-group">
                <label>Tags (comma separated)</label>
                <input type="text" class="form-control proj-tags" value="${proj.tags.join(', ')}">
            </div>
            <div class="form-row">
                <div class="form-group"><label>Video File</label>${vidHtml}</div>
                <div class="form-group"><label>Live URL</label><input type="url" class="form-control proj-url" value="${proj.liveUrl}"></div>
                <div class="form-group"><label>Live Badge Text</label><input type="text" class="form-control proj-badge" value="${proj.liveBadge}"></div>
            </div>
        `;
        container.appendChild(card);
    });
}
window.addProject = function() {
    currentData.projects.push({ id: `proj-${Date.now()}`, title: '', description: '', tags: [], type: '', video: '', liveUrl: '', liveBadge: '' });
    renderProjects();
};
window.removeProject = function(i) { currentData.projects.splice(i, 1); renderProjects(); };

// --- Education ---
function renderEducation() {
    const container = document.getElementById('education-container');
    container.innerHTML = '';
    currentData.education.forEach((edu, i) => {
        const card = document.createElement('div');
        card.className = 'item-card';
        card.innerHTML = `
            <div class="item-card-header">
                <h4>Education #${i+1}</h4>
                <div class="item-card-actions">
                    <button type="button" class="btn btn-danger" onclick="removeEducation(${i})">Delete</button>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group"><label>Degree</label><input type="text" class="form-control edu-degree" value="${edu.degree}"></div>
                <div class="form-group"><label>Institution</label><input type="text" class="form-control edu-inst" value="${edu.institution}"></div>
            </div>
            <div class="form-row">
                <div class="form-group"><label>Duration</label><input type="text" class="form-control edu-dur" value="${edu.duration}"></div>
                <div class="form-group"><label>Grade</label><input type="text" class="form-control edu-grade" value="${edu.grade}"></div>
                <div class="form-group"><label>Icon</label><input type="text" class="form-control edu-icon" value="${edu.icon}"></div>
            </div>
        `;
        container.appendChild(card);
    });
}
window.addEducation = function() {
    currentData.education.push({ id: `edu-${Date.now()}`, degree: '', institution: '', duration: '', grade: '', icon: '' });
    renderEducation();
};
window.removeEducation = function(i) { currentData.education.splice(i, 1); renderEducation(); };


// 5. Save Data Logic
function gatherData() {
    const newData = structuredClone(currentData);
    
    // About
    for (const key in newData.about) {
        const el = document.getElementById(`about-${key}`);
        if (el) {
            newData.about[key] = el.type === 'number' ? Number(el.value) : el.value;
        }
    }
    // Social
    for (const key in newData.socialLinks) {
        const el = document.getElementById(`social-${key}`);
        if (el) newData.socialLinks[key] = el.value;
    }
    
    // Roles
    const roleInputs = document.querySelectorAll('.role-input');
    newData.roles = Array.from(roleInputs).map(inp => inp.value.trim()).filter(Boolean);

    // Experience
    const expCards = document.querySelectorAll('#experience-container .item-card');
    expCards.forEach((card, i) => {
        newData.experience[i].jobTitle = card.querySelector('.exp-title').value;
        newData.experience[i].company = card.querySelector('.exp-company').value;
        newData.experience[i].duration = card.querySelector('.exp-duration').value;
        newData.experience[i].side = card.querySelector('.exp-side').value;
        newData.experience[i].points = card.querySelector('.exp-points').value.split('\\n').map(s => s.trim()).filter(Boolean);
        newData.experience[i].techTags = card.querySelector('.exp-tags').value.split(',').map(s => s.trim()).filter(Boolean);
    });

    // Skills
    const skillCards = document.querySelectorAll('#skills-container .item-card');
    skillCards.forEach((card, i) => {
        newData.skills[i].category = card.querySelector('.skill-cat').value;
        newData.skills[i].icon = card.querySelector('.skill-icon').value;
        newData.skills[i].tags = card.querySelector('.skill-tags').value.split(',').map(s => s.trim()).filter(Boolean);
    });

    // Projects
    const projCards = document.querySelectorAll('#projects-container .item-card');
    projCards.forEach((card, i) => {
        newData.projects[i].title = card.querySelector('.proj-title').value;
        newData.projects[i].type = card.querySelector('.proj-type').value;
        newData.projects[i].description = card.querySelector('.proj-desc').value;
        newData.projects[i].tags = card.querySelector('.proj-tags').value.split(',').map(s => s.trim()).filter(Boolean);
        newData.projects[i].video = card.querySelector('.proj-video').value;
        newData.projects[i].liveUrl = card.querySelector('.proj-url').value;
        newData.projects[i].liveBadge = card.querySelector('.proj-badge').value;
    });

    // Education
    const eduCards = document.querySelectorAll('#education-container .item-card');
    eduCards.forEach((card, i) => {
        newData.education[i].degree = card.querySelector('.edu-degree').value;
        newData.education[i].institution = card.querySelector('.edu-inst').value;
        newData.education[i].duration = card.querySelector('.edu-dur').value;
        newData.education[i].grade = card.querySelector('.edu-grade').value;
        newData.education[i].icon = card.querySelector('.edu-icon').value;
    });

    return newData;
}

document.getElementById('btn-save').addEventListener('click', async () => {
    const data = gatherData();
    if (await PortfolioData.save(data)) {
        currentData = data;
        updateDashboardStats();
        showToast('Changes saved successfully!', 'success');
    } else {
        showToast('Failed to save changes.', 'error');
    }
});

// 6. Reset Logic
document.getElementById('btn-reset').addEventListener('click', async () => {
    if(confirm('Are you sure you want to reset all data to default values? This cannot be undone.')) {
        await PortfolioData.reset();
        currentData = await PortfolioData.load();
        populateForms();
        updateDashboardStats();
        showToast('Data reset to defaults.', 'success');
    }
});

// 7. Export/Import
document.getElementById('btn-export').addEventListener('click', async () => {
    const data = await PortfolioData.exportJSON();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio_data_export.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Export successful!', 'success');
});

document.getElementById('import-file').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if(!file) return;
    
    const reader = new FileReader();
    reader.onload = async function(evt) {
        if(await PortfolioData.importJSON(evt.target.result)) {
            currentData = await PortfolioData.load();
            populateForms();
            updateDashboardStats();
            showToast('Data imported successfully!', 'success');
        } else {
            showToast('Invalid JSON file.', 'error');
        }
    };
    reader.readAsText(file);
    e.target.value = ''; // Reset input
});
