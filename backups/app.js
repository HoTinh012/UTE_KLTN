const defaultData = {
  "Data": [
    { "Email": "323553@student.hcmute.edu.vn", "Role": "Student", "Name": "Nguyễn Văn A", "MSSV": "123887", "Major": "QLCN", "HeDaoTao": ["CLC", "Đại trà"] },
    { "Email": "Thiennd@hcmute.edu.vn", "Role": "Lecturer", "Name": "Nguyễn Đình Thiên", "MSGV": "GV001", "HocVi": "ThS.", "Major": "QLCN", "HeDaoTao": ["Đại trà"] },
    { "Email": "123@@hcmute.edu.vn", "Role": "TBM", "Name": "Ban Trưởng Bộ Môn", "MSGV": "TBM01", "HocVi": "TS.", "Major": "QLCN", "HeDaoTao": ["CLC", "Đại trà"] },
    { "Email": "thienise@gmail.com", "Role": "Lecturer", "Name": "Lê Thị Hồng", "MSGV": "GV002", "HocVi": "ThS.", "Major": "QLCN", "HeDaoTao": ["CLC"] },
    { "Email": "23124121@student.hcmute.edu.vn", "Role": "Student", "Name": "Phạm Văn D", "MSSV": "23124121", "Major": "QLCN", "HeDaoTao": ["CLC"] },
    { "Email": "23124173@student.hcmute.edu.vn", "Role": "Student", "Name": "Trần Thị B", "MSSV": "23124173", "Major": "QLCN", "HeDaoTao": ["CLC"] }
  ],
  "Dot": [
    { "StartReg": 46110, "EndReg": 46119, "Loaidetai": "KLTN", "Major": "QLCN", "Dot": "Đợt 1 HK1 26-27", "Active": "Yes", "NH": "2026-2027", "HK": "1" },
    { "StartReg": 46110, "EndReg": 46119, "Loaidetai": "BCTT", "Major": "QLCN", "Dot": "Đợt 2 HK1 26-27", "Active": "Yes", "NH": "2026-2027", "HK": "1" }
  ],
  "Trangthaidetai": [],
  "TenDetai": [],
  "Bienban": [],
  "Quota": [
    { "Email": "Thiennd@hcmute.edu.vn", "Major": "QLCN", "HeDaoTao": "DaiTra", "Quota": 10 },
    { "Email": "thienise@gmail.com", "Major": "QLCN", "HeDaoTao": "CLC", "Quota": 10 }
  ],
  "Major": ["QLCN", "ECom", "Logistics", "AI"],
  "Hoso": []
};

// Cập nhật Schema & Đồng bộ dữ liệu (Sync logic)
function syncSchemas() {
    if (window.mockData.TenDetai) {
        window.mockData.TenDetai.forEach(t => {
            if (!t.NH) t.NH = "2026-2027";
            if (!t.HK) t.HK = "1";
            if (!t.Status) t.Status = "START";
            if (!t.FlowType) t.FlowType = (t.Loaidetai === "BCTT") ? "BCTT" : "KLTN";
            
            // Đảm bảo EmailGV hướng chính nằm trong TenDetai (Để SV/GV query nhanh)
            if (!t.EmailGV) {
                const assign = (window.mockData.Trangthaidetai || []).find(st => st.EmailSV === t.EmailSV && st.FlowType === t.FlowType);
                if (assign) t.EmailGV = assign.EmailGV;
            }
        });
    }

    if (window.mockData.Trangthaidetai) {
        window.mockData.Trangthaidetai.forEach(st => {
            if (!st.Location) st.Location = "Online";
            // Bổ sung thông tin từ TenDetai vào Trangthai (để khớp ERD hình ảnh)
            const topic = (window.mockData.TenDetai || []).find(t => t.EmailSV === st.EmailSV && t.FlowType === st.FlowType);
            if (topic) {
                st.TenDetai = topic.Tendetai;
                st.Loai = topic.FlowType;
                st.TrangThai = topic.Status;
            }
        });
    }
}

// Chế độ "Sạch": Tự động Reset nếu phát hiện dữ liệu test cũ (VD: Email 123887)
const storedData = JSON.parse(localStorage.getItem('kltn_mockData'));
if (storedData && storedData.Data && (storedData.Data.some(u => u.Email === '123887@student.hcmute.edu.vn') || !storedData.Data.some(u => u.Email === '23124173@student.hcmute.edu.vn'))) {
    localStorage.removeItem('kltn_mockData');
    window.location.reload();
}

window.mockData = JSON.parse(localStorage.getItem('kltn_mockData')) || defaultData;
syncSchemas(); // Chạy sync ngay sau khi load

// Session Management
window.currentUser = JSON.parse(localStorage.getItem('kltn_currentUser')) || null;

// Hàm save dữ liệu
window.saveData = function() {
    localStorage.setItem('kltn_mockData', JSON.stringify(window.mockData));
    if (typeof renderData === 'function') renderData();
};

window.showToast = function(message) {
    let toast = document.getElementById('toast-noti');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast-noti';
        toast.className = 'fixed bottom-8 right-8 z-[200] max-w-xs bg-indigo-900 text-white p-4 rounded-2xl shadow-2xl transform translate-y-20 opacity-0 transition-all duration-300 flex items-center gap-3 border border-indigo-500/30';
        document.body.appendChild(toast);
    }
    toast.innerHTML = `<i data-lucide="bell-ring" class="w-5 h-5 text-indigo-400"></i> <div class="text-xs font-semibold">${message}</div>`;
    if (typeof lucide !== 'undefined') lucide.createIcons();
    
    toast.classList.remove('translate-y-20', 'opacity-0');
    setTimeout(() => {
        toast.classList.add('translate-y-20', 'opacity-0');
    }, 3000);
};

window.login = function(email) {
    const user = window.mockData.Data.find(u => u.Email.toLowerCase() === email.toLowerCase());
    if (user) {
        window.currentUser = user;
        localStorage.setItem('kltn_currentUser', JSON.stringify(user));
        document.getElementById('login-overlay').classList.add('opacity-0', 'pointer-events-none');
        setTimeout(() => document.getElementById('login-overlay').classList.add('hidden'), 500);
        updateProfileUI();
        applyRBAC();
        renderData();
    } else {
        alert("Email không tồn tại trong hệ thống!");
    }
};

window.logout = function() {
    window.currentUser = null;
    localStorage.removeItem('kltn_currentUser');
    location.reload();
};

function updateProfileUI() {
    if (!window.currentUser) return;
    
    // Sidebar Profile
    const sidebarName = document.getElementById('sidebar-user-name');
    const sidebarId = document.getElementById('sidebar-user-id');
    const sidebarRole = document.getElementById('sidebar-user-role');
    const sidebarAvatar = document.getElementById('sidebar-avatar');

    // Header Profile
    const headerName = document.getElementById('header-user-name');
    const headerId = document.getElementById('header-user-id');

    const name = window.currentUser.Name || window.currentUser.Email.split('@')[0];
    const roleStr = window.currentUser.Role === 'TBM' ? 'Trưởng bộ môn' : 
                   window.currentUser.Role === 'Lecturer' ? 'Giảng viên' : 'Sinh viên';
    const userId = window.currentUser.MSSV || window.currentUser.MSGV || '-';

    if (sidebarName) sidebarName.textContent = name;
    if (sidebarId) sidebarId.textContent = userId;
    if (sidebarRole) sidebarRole.textContent = roleStr;
    if (headerName) headerName.textContent = name;
    if (headerId) headerId.textContent = userId;

    if (sidebarAvatar) {
        sidebarAvatar.src = `https://api.dicebear.com/7.x/notionists/svg?seed=${window.currentUser.Email}`;
        sidebarAvatar.classList.remove('hidden');
    }
}

function applyRBAC() {
    if (!window.currentUser) return;
    const role = window.currentUser.Role;
    
    const navs = {
        'users': document.getElementById('nav-users'),
        'periods': document.getElementById('nav-periods'),
        'quotas': document.getElementById('nav-quotas'),
        'documents': document.getElementById('nav-documents'),
        'approvals': document.getElementById('nav-approvals'),
        'adminHeader': document.getElementById('admin-menu-header')
    };

    // Reset visibility
    Object.values(navs).forEach(n => n?.classList.add('hidden'));

    if (role === 'Student') {
        // Students only see Dashboard, Theses
    } else if (role === 'Lecturer') {
        if (navs.approvals) navs.approvals.classList.remove('hidden');
    } else {
        // TBM sees everything
        Object.values(navs).forEach(n => {
            if (n) {
                n.classList.remove('hidden');
                n.classList.add('flex'); // Sidebar buttons are flex
            }
        });
    }
    
    // Nút Đăng ký đề tài (Logic Ảnh 2: SV chưa có đề tài HOẶC đã CHỐT BCTT để lên KLTN)
    const registerBtn = document.getElementById('btn-show-register');
    if (registerBtn && window.currentUser.Role === 'Student') {
        const studentTheses = window.mockData.TenDetai.filter(t => t.EmailSV === window.currentUser.Email);
        
        let canRegister = false;
        if (studentTheses.length === 0) {
            canRegister = true;
        } else if (studentTheses.length === 1 && studentTheses[0].FlowType === 'BCTT' && studentTheses[0].Status === 'Hoàn tất BCTT') {
            canRegister = true;
        }

        if (canRegister) registerBtn.classList.remove('hidden');
        else registerBtn.classList.add('hidden');
    } else if (registerBtn) {
        registerBtn.classList.add('hidden');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initial Icon load using Lucide
    if (typeof lucide !== 'undefined') lucide.createIcons();

    // Check session
    if (window.currentUser) {
        document.getElementById('login-overlay').classList.add('hidden');
        updateProfileUI();
        applyRBAC();
    }

    // Login Events
    document.getElementById('btn-login').onclick = () => {
        const email = document.getElementById('login-email').value;
        window.login(email);
    };

    document.getElementById('btn-logout').onclick = () => window.logout();
    
    // Toggle Profile Dropdown
    document.getElementById('user-profile-group').onclick = (e) => {
        e.stopPropagation();
        document.getElementById('user-dropdown').classList.toggle('hidden');
    };
    window.onclick = () => document.getElementById('user-dropdown').classList.add('hidden');

    // 2. Tab Switching logic (HCMUTE Style)
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => {
                b.classList.remove('bg-white/20', 'text-white', 'font-black', 'active');
                b.classList.add('text-white/70', 'hover:bg-white/10', 'hover:text-white');
                const indicator = b.querySelector('.active-indicator');
                if (indicator) indicator.classList.add('hidden');
                
                const icon = b.querySelector('.icon');
                if(icon) {
                    icon.classList.remove('text-white');
                    icon.classList.add('text-blue-200');
                }
            });

            tabContents.forEach(content => content.classList.remove('active'));

            btn.classList.add('bg-white/20', 'text-white', 'font-black', 'active');
            btn.classList.remove('text-white/70', 'hover:bg-white/10', 'hover:text-white');
            const activeIndicator = btn.querySelector('.active-indicator');
            if (activeIndicator) activeIndicator.classList.remove('hidden');

            const activeIcon = btn.querySelector('.icon');
            if(activeIcon) {
                activeIcon.classList.add('text-white');
                activeIcon.classList.remove('text-blue-200');
            }

            const targetId = btn.getAttribute('data-target');
            const targetContent = document.getElementById(targetId);
            if (targetContent) targetContent.classList.add('active');
            
            // Re-render specifically for tab to ensure dynamic content is visible
            renderData();
        });
    });

    // Handle default tab on load
    if (window.currentUser) {
        const dashboardBtn = document.getElementById('nav-dashboard');
        if (dashboardBtn) dashboardBtn.click();
    }

    const searchInput = document.getElementById('global-search');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            renderData(e.target.value);
        });
    }

    renderData();
});

function renderDashboard() {
    const stats = {
        totalSV: window.mockData.Data.filter(u => u.Role === 'Student').length,
        totalGV: window.mockData.Data.filter(u => u.Role === 'Lecturer' || u.Role === 'TBM').length,
        totalTheses: (window.mockData.TenDetai || []).length,
        needAction: (window.mockData.TenDetai || []).filter(t => ["Đăng ký BCTT", "Đăng ký KLTN", "GVHD Duyệt"].includes(t.Status)).length,
        missingCouncil: (window.mockData.TenDetai || []).filter(t => t.FlowType === 'KLTN' && t.Status === 'TBM Phân công PB').length
    };

    // 1. Cập nhật Stat Cards
    const elTotalSV = document.getElementById('dash-total-sv');
    if (elTotalSV) elTotalSV.textContent = stats.totalSV;
    const elSVInfo = document.getElementById('dash-student-thesis-info');
    if (elSVInfo) elSVInfo.textContent = `Tham gia ${stats.totalTheses} Đề tài`;

    const elTotalGV = document.getElementById('dash-total-gv');
    if (elTotalGV) elTotalGV.textContent = stats.totalGV;
    const totalMaxQuota = window.mockData.Quota.reduce((acc, q) => acc + q.Quota, 0);
    const elGVInfo = document.getElementById('dash-gv-quota-info');
    if (elGVInfo) elGVInfo.textContent = `Tổng Quota tối đa: ${totalMaxQuota}`;
    const elGVFill = document.getElementById('dash-gv-fill-rate');
    if (elGVFill) elGVFill.textContent = `Lấp đầy: ${totalMaxQuota > 0 ? Math.round((stats.totalTheses / totalMaxQuota) * 100) : 0}%`;

    const elNeedAction = document.getElementById('dash-need-action');
    if (elNeedAction) elNeedAction.textContent = stats.needAction + stats.missingCouncil;
    const elActionDetails = document.getElementById('dash-action-details');
    if (elActionDetails) elActionDetails.textContent = `${stats.needAction} chờ duyệt | ${stats.missingCouncil} thiếu HĐ/PB`;

    // 2. Tiến độ theo Ngành (Major)
    const majorContainer = document.getElementById('dash-major-progress');
    if (majorContainer) {
        majorContainer.innerHTML = '';
        const majors = window.mockData.Major || ["QLCN", "ECom", "Logistics", "AI"];
        majors.forEach((m, idx) => {
            const count = (window.mockData.TenDetai || []).filter(t => t.Major === m).length;
            const target = 50; // Giả định target mỗi ngành là 50
            const percent = Math.min(100, Math.round((count / target) * 100));
            const colors = ["bg-indigo-500", "bg-blue-500", "bg-emerald-500", "bg-amber-500"];
            
            const div = document.createElement('div');
            div.innerHTML = `
                <div class="flex justify-between text-sm mb-1.5">
                  <span class="font-semibold text-slate-700">${m}</span>
                  <span class="text-slate-500">${count} / ${target} Đề tài <span class="font-bold text-slate-800">(${percent}%)</span></span>
                </div>
                <div class="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                  <div class="${colors[idx % colors.length]} h-2.5 rounded-full" style="width: ${percent}%"></div>
                </div>
            `;
            majorContainer.appendChild(div);
        });
    }

    // 3. Hoạt động & Bảng đề tài mới cập nhật
    const recentTable = document.getElementById('dash-recent-table');
    if (recentTable) {
        recentTable.innerHTML = '';
        const recentTheses = [...(window.mockData.TenDetai || [])].reverse().slice(0, 5);
        recentTheses.forEach(t => {
            const sv = window.mockData.Data.find(u => u.Email === t.EmailSV);
            const tr = document.createElement('tr');
            tr.className = 'border-b border-slate-50 hover:bg-slate-50 transition-colors group';
            tr.innerHTML = `
                <td class="py-4 px-6">
                    <div class="flex items-center gap-3">
                        <div class="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold text-xs">${(sv?.Name || 'S')[0]}</div>
                        <div>
                            <p class="font-semibold text-slate-900">${sv?.Name || t.EmailSV}</p>
                            <p class="text-xs text-slate-500">${t.EmailSV.split('@')[0]}</p>
                        </div>
                    </div>
                </td>
                <td class="py-4 px-6">
                    <div class="max-w-[250px]">
                        <p class="text-slate-900 font-medium truncate" title="${t.Tendetai}">${t.Tendetai}</p>
                        <div class="flex items-center gap-2 mt-1">
                            <span class="px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-[10px] font-bold tracking-wider">${t.FlowType}</span>
                            <span class="text-xs text-slate-400">${t.Major}</span>
                        </div>
                    </div>
                </td>
                <td class="py-4 px-6 text-slate-600 font-medium">${t.EmailGV ? t.EmailGV.split('@')[0] : 'Chưa có'}</td>
                <td class="py-4 px-6">
                    <span class="px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${["Hoàn thành", "Xác nhận cuối"].includes(t.Status) ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}">
                        ${t.Status}
                    </span>
                </td>
                <td class="py-4 px-6 text-right">
                    <button class="p-2 text-slate-400 hover:text-indigo-600" onclick="window.showDetailModal('${t.EmailSV}', '${t.FlowType}')">
                        <i data-lucide="eye" class="w-4 h-4"></i>
                    </button>
                </td>
            `;
            recentTable.appendChild(tr);
        });
    }

    if (typeof lucide !== 'undefined') lucide.createIcons();
}

function renderData(query = '') {
    renderDashboard();
    renderUsers(query);
    renderPeriods(query);
    renderTheses(query);
    renderQuotas(query);
    renderDocuments(query);
    if (typeof renderApprovals === 'function') renderApprovals(); 
    if (typeof lucide !== 'undefined') lucide.createIcons();
}

function renderUsers(query = '') {
    const tbody = document.querySelector('#users tbody');
    if (!tbody) return;
    tbody.innerHTML = '';
    const filtered = mockData.Data.filter(u => `${u.Email} ${u.Role} ${u.Major} ${u.Name} ${u.MSSV || u.MSGV}`.toLowerCase().includes(query.toLowerCase()));
    filtered.forEach(user => {
        const tr = document.createElement('tr');
        tr.className = 'border-b border-slate-50 hover:bg-slate-50 transition-colors';
        const roleStr = user.Role === 'Student' ? `<span class="px-2.5 py-1 rounded-md text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">Student</span>` : 
                        user.Role === 'Lecturer' ? `<span class="px-2.5 py-1 rounded-md text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">Lecturer</span>` : 
                        `<span class="px-2.5 py-1 rounded-md text-xs font-medium bg-purple-50 text-purple-700 border border-purple-200">${user.Role || 'Other'}</span>`;
        
        tr.innerHTML = `
            <td class="py-4 px-6">
                <p class="font-bold text-slate-900">${user.Name || 'Chưa cập nhật'}</p>
                <p class="text-[10px] text-slate-500">${user.Email || ''}</p>
            </td>
            <td class="py-4 px-6 text-slate-600 font-mono text-xs">${user.MSSV || user.MSGV || '-'}</td>
            <td class="py-4 px-6">${roleStr}</td>
            <td class="py-4 px-6 text-slate-600 font-medium">${user.Major || ''}</td>
            <td class="py-4 px-6 text-slate-600 text-xs">${Array.isArray(user.HeDaoTao) ? user.HeDaoTao.join(', ') : (user.HeDaoTao || '-')}</td>
            <td class="py-4 px-6 text-right">
                <button class="p-1.5 text-slate-400 hover:text-indigo-600" onclick="window.showEditUserModal('${user.Email}')"><i data-lucide="edit-2" class="w-4 h-4"></i></button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function renderPeriods(query = '') {
    const container = document.querySelector('#periods .grid');
    if (!container) return;
    container.innerHTML = '';
    const filtered = mockData.Dot.filter(d => `${d.Dot} ${d.Major} ${d.Loaidetai}`.toLowerCase().includes(query.toLowerCase()));
    filtered.forEach(dot => {
        const isActive = dot.Active === 'Yes';
        const cardStyle = isActive ? `bg-white rounded-2xl border-2 border-indigo-500 shadow-md p-6 relative overflow-hidden` : `bg-slate-50 rounded-2xl border border-slate-200 shadow-sm p-6 opacity-75`;
        const badge = isActive ? `<span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-indigo-100 text-indigo-700"><span class="w-1.5 h-1.5 rounded-full bg-indigo-500 mr-1.5 animate-pulse"></span> Active</span>` : `<span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-slate-200 text-slate-500">Đã đóng</span>`;
        
        const div = document.createElement('div');
        div.className = cardStyle;
        div.innerHTML = `
            ${isActive ? '<div class="absolute -right-6 -top-6 w-24 h-24 bg-indigo-50 rounded-full blur-2xl"></div>' : ''}
            <div class="flex justify-between items-start mb-4 relative z-10">
              ${badge}
              <button class="text-slate-400 hover:text-slate-600" onclick="window.showAddPeriodModal()"><i data-lucide="more-vertical" class="w-4 h-4"></i></button>
            </div>
            <h3 class="text-lg font-bold text-slate-900 mb-1">${dot.Dot}</h3>
            <p class="text-sm text-slate-500 font-medium mb-4">Loại: ${dot.Loaidetai} • Ngành: ${dot.Major}</p>
        `;
        container.appendChild(div);
    });
}

function renderTheses(query = '') {
    const tbody1 = document.querySelector('#dashboard table tbody');
    const tbody2 = document.querySelector('#theses table tbody');
    
    let filtered = mockData.TenDetai;

    // RBAC Filter
    if (window.currentUser) {
        if (window.currentUser.Role === 'Student') {
            filtered = filtered.filter(t => t.EmailSV === window.currentUser.Email);
        } else if (window.currentUser.Role === 'Lecturer') {
            // Lấy danh sách SV mà GV này đang HD hoặc PB
            const mySVEmails = mockData.Trangthaidetai
                .filter(st => st.EmailGV === window.currentUser.Email)
                .map(st => st.EmailSV);
            filtered = filtered.filter(t => mySVEmails.includes(t.EmailSV));
        }
    }

    if (query) {
        filtered = filtered.filter(t => `${t.EmailSV} ${t.Tendetai} ${t.DotHK} ${t.Loaidetai}`.toLowerCase().includes(query.toLowerCase()));
    }

    [tbody1, tbody2].forEach(tbody => {
        if(!tbody) return;
        tbody.innerHTML = '';
        filtered.forEach(topic => {
            const tr = document.createElement('tr');
            tr.className = 'border-b border-slate-50 hover:bg-slate-50 transition-colors group';
            
            // Look up HD
            const hdList = mockData.Trangthaidetai.filter(t => t.EmailSV === topic.EmailSV);
            const hdStr = hdList.map(h => `<span class="text-xs">[${h.Role}: ${h.EmailGV.split('@')[0]}]</span>`).join(' ');

            const statusLabel = topic.Status || "START";
            const statusColor = statusLabel.includes('DONE') ? 'bg-emerald-100 text-emerald-700' : 
                               statusLabel.includes('WAIT') ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-700';

            tr.innerHTML = `
              <td class="py-4 px-6">
                <div class="flex items-center gap-3">
                  <div>
                    <p class="font-semibold text-slate-900">${topic.EmailSV.split('@')[0]}</p>
                    <p class="text-xs text-slate-500">${topic.EmailSV}</p>
                  </div>
                </div>
              </td>
              <td class="py-4 px-6">
                <div class="max-w-[250px] whitespace-normal">
                  <p class="text-slate-900 font-medium">${topic.Tendetai}</p>
                  <div class="flex items-center gap-2 mt-1">
                    <span class="px-2 py-0.5 ${statusColor} rounded text-[10px] font-bold tracking-wider">${statusLabel}</span>
                    <span class="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-1.5 rounded">${topic.DotHK}</span>
                  </div>
                </div>
              </td>
              <td class="py-4 px-6 text-slate-600 font-medium text-xs whitespace-normal w-48">${hdStr || 'Chưa phân công'}</td>
              <td class="py-4 px-6 text-right">
                <button class="px-2 py-1 bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 rounded text-xs font-semibold mr-2" onclick="window.showDetailModal('${topic.EmailSV}', '${topic.FlowType}')">Chi tiết</button>
                <button class="px-3 py-1.5 bg-indigo-50 text-indigo-700 hover:bg-indigo-600 hover:text-white rounded-lg text-xs font-semibold shadow-sm" onclick="window.showWorkflowModal('${topic.EmailSV}', '${topic.Tendetai}', '${topic.FlowType}', '${topic.Status}')">Thao tác Workflow</button>
              </td>
            `;
            tbody.appendChild(tr);
        });
    });
}

function renderQuotas(query = '') {
    const tbody = document.querySelector('#quotas tbody');
    if (!tbody) return;
    tbody.innerHTML = '';
    
    const filtered = mockData.Quota.filter(q => `${q.Email} ${q.Major}`.toLowerCase().includes(query.toLowerCase()));
    filtered.forEach(q => {
        const fields = mockData.Major.filter(m => m.Email === q.Email).map(m => m.Field).join(', ');
        const tr = document.createElement('tr');
        tr.className = 'border-b border-slate-50 hover:bg-slate-50 transition-colors';
        tr.innerHTML = `
            <td class="py-4 px-6 font-medium text-slate-900">${q.Email}</td>
            <td class="py-4 px-6 text-slate-600">${q.Major}</td>
            <td class="py-4 px-6">
               <span class="px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-xs">${fields || 'Chưa rõ'}</span>
            </td>
            <td class="py-4 px-6">
               <span class="font-bold text-slate-700">${q.Quota}</span> (${q.HeDaoTao})
            </td>
            <td class="py-4 px-6"><button class="text-indigo-600 text-xs" onclick="window.showEditQuotaModal('${q.Email}', '${q.Major}', ${q.Quota})">Sửa</button></td>
        `;
        tbody.appendChild(tr);
    });
}

function renderDocuments(query = '') {
    const tbody = document.querySelector('#documents tbody');
    if (!tbody) return;
    tbody.innerHTML = '';
    
    const filtered = (window.mockData.Hoso || []).filter(h => h.EmailSV.toLowerCase().includes(query.toLowerCase()));

    filtered.forEach(h => {
        const tr = document.createElement('tr');
        tr.className = 'border-b border-slate-50 hover:bg-slate-50 transition-colors';
        
        tr.innerHTML = `
            <td class="py-4 px-6">
                <p class="font-semibold text-slate-900">${h.EmailSV}</p>
                <div class="mt-1 text-[10px] text-slate-500 bg-slate-50 p-2 rounded-lg italic border border-slate-100">
                    <b>Tóm tắt:</b> ${h.Summary || 'Chưa cập nhật...'}
                </div>
            </td>
            <td class="py-4 px-6">
                <div class="flex flex-col gap-1.5 p-3 bg-indigo-50/30 rounded-xl border border-indigo-100/50">
                    <div class="flex justify-between text-[10px] font-bold"><span class="text-slate-400">GVHD:</span> <span class="text-indigo-600">${h.Score_HD || '-'}</span></div>
                    <div class="flex justify-between text-[10px] font-bold"><span class="text-slate-400">GVPB:</span> <span class="text-indigo-600">${h.Score_PB || '-'}</span></div>
                    <div class="flex justify-between text-[10px] font-bold"><span class="text-slate-400">HỘI ĐỒNG:</span> <span class="text-rose-600">${h.Score_Council || '-'}</span></div>
                    <div class="h-px bg-slate-200/50 my-1"></div>
                    <div class="flex justify-between text-xs font-extrabold"><span class="text-slate-900">TỔNG:</span> <span class="text-emerald-700">${h.Score_Final || '-'}</span></div>
                </div>
            </td>
            <td class="py-4 px-6">
                <div class="flex flex-col gap-2">
                    <div class="flex flex-wrap gap-1">
                        <span class="px-1.5 py-0.5 rounded text-[9px] font-bold ${h.Confirm_HD ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-400'}">GVHD Duyệt sửa</span>
                        <span class="px-1.5 py-0.5 rounded text-[9px] font-bold ${h.Confirm_Chair ? 'bg-indigo-100 text-indigo-700 border border-indigo-200' : 'bg-slate-100 text-slate-400'}">CT Duyệt sửa</span>
                    </div>
                    <div class="flex flex-col gap-1">
                        <div class="text-[10px] text-orange-600 font-bold mb-1">Turnitin: ${h.Turnitin_Rate || '0'}%</div>
                        <a href="#" class="text-xs text-indigo-600 hover:underline flex items-center"><i data-lucide="file" class="w-3 h-3 mr-1"></i> ${h.Bienban || 'Chưa nộp BB'}</a>
                        <a href="#" class="text-xs text-emerald-600 hover:underline flex items-center"><i data-lucide="check-square" class="w-3 h-3 mr-1"></i> ${h.ChinhSua || 'Minh chứng bản sửa'}</a>
                    </div>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function renderApprovals() {
    const tbody = document.querySelector('#approvals tbody');
    if (!tbody) return;
    tbody.innerHTML = '';

    const role = window.currentUser.Role;
    const email = window.currentUser.Email.toLowerCase();

    // Các trạng thái cần GV phê duyệt
    const lecturerSteps = ["Đăng ký BCTT", "Thực hiện báo cáo TT", "Đăng ký KLTN", "TBM Phân công PB", "Hoàn tất KLTN", "Nhập điểm & BB HĐ", "Upload bài chỉnh sửa"];
    // Các trạng thái cần TBM phê duyệt
    const tbmSteps = ["GVHD Duyệt", "TBM Phân công PB", "Upload Turnitin", "TBM Phân công Hội đồng"];

    const pending = window.mockData.TenDetai.filter(t => {
        if (role === 'Lecturer') {
            const isAssigned = window.mockData.Trangthaidetai.some(st => 
                st.EmailSV.toLowerCase() === t.EmailSV.toLowerCase() && 
                st.EmailGV.toLowerCase() === email &&
                (st.FlowType === t.FlowType || !st.FlowType)
            );
            return lecturerSteps.includes(t.Status) && isAssigned;
        } else if (role === 'TBM') {
            return tbmSteps.includes(t.Status) || lecturerSteps.includes(t.Status);
        }
        return false;
    });

    const badge = document.getElementById('badge-approvals');
    if (badge) {
        if (pending.length > 0) {
            badge.textContent = pending.length;
            badge.classList.remove('hidden');
        } else {
            badge.classList.add('hidden');
        }
    }

    pending.forEach(t => {
        const tr = document.createElement('tr');
        tr.className = 'border-b border-slate-50 hover:bg-slate-50 transition-colors';
        tr.innerHTML = `
            <td class="py-4 px-6">
                <input type="checkbox" class="approval-checkbox rounded border-slate-300" data-email="${t.EmailSV}" data-flow="${t.FlowType}">
            </td>
            <td class="py-4 px-6 font-semibold text-slate-900">${t.EmailSV}</td>
            <td class="py-4 px-6 text-sm text-slate-600">${t.Tendetai}</td>
            <td class="py-4 px-6">
                <span class="px-2 py-1 bg-amber-50 text-amber-600 border border-amber-100 rounded text-[10px] font-bold uppercase">${t.Status}</span>
            </td>
            <td class="py-4 px-6 text-right">
                <button class="px-3 py-1.5 bg-indigo-600 text-white hover:bg-indigo-700 rounded-lg text-xs font-bold shadow-sm" onclick="window.showWorkflowModal('${t.EmailSV}', '${t.Tendetai}', '${t.FlowType}', '${t.Status}')">Xử lý Phê duyệt</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

window.toggleAllApprovals = function(checked) {
    document.querySelectorAll('.approval-checkbox').forEach(cb => cb.checked = checked);
};

window.batchApproveSelected = function() {
    const selected = document.querySelectorAll('.approval-checkbox:checked');
    if (selected.length === 0) return alert("Vui lòng chọn ít nhất một đề tài!");

    if (confirm(`Bạn có chắc muốn duyệt HÀNG LOẠT cho ${selected.length} đề tài đã chọn?`)) {
        selected.forEach(cb => {
            const email = cb.getAttribute('data-email');
            const flow = cb.getAttribute('data-flow');
            const topic = window.mockData.TenDetai.find(t => t.EmailSV === email && t.FlowType === flow);
            
            if (topic) {
                // Xác định nextStatus tự động dựa trên Status hiện tại (logic rút gọn từ crud.js)
                let nextStatus = "";
                if (topic.Status === "Đăng ký BCTT") nextStatus = "Xác nhận đề tài";
                else if (topic.Status === "Đăng ký KLTN") nextStatus = "GVHD Duyệt";
                else if (topic.Status === "GVHD Duyệt") nextStatus = "TBM Phân công PB";
                
                if (nextStatus) {
                    topic.Status = nextStatus;
                }
            }
        });
        window.saveData();
        window.showToast(`Đã duyệt hàng loạt ${selected.length} đề tài thành công!`);
    }
};
// Hàm Reset dữ liệu về trạng thái ban đầu (Clean 100%)
window.resetData = function() {
    if (confirm("Hành động này sẽ XÓA TẤT CẢ các đề tài test và đưa hệ thống về trạng thái ban đầu với 6 tài khoản chính thức. Bạn có chắc chắn không?")) {
        localStorage.removeItem('kltn_mockData');
        localStorage.removeItem('kltn_currentUser'); // Đăng xuất luôn để làm sạch session
        window.location.reload();
    }
};
