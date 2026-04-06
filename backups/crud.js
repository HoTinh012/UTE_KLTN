function createModal(id, title, formHtml, onSave) {
    let modal = document.getElementById(id);
    if (!modal) {
        modal = document.createElement('div');
        modal.id = id;
        modal.className = 'fixed inset-0 z-50 flex items-center justify-center hidden bg-slate-900/50 backdrop-blur-sm transition-opacity';
        document.body.appendChild(modal);
    }
    
    modal.innerHTML = `
        <div class="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden transform transition-all">
            <div class="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <h3 class="text-lg font-bold text-slate-900">${title}</h3>
                <button type="button" class="text-slate-400 hover:text-rose-500 transition-colors" onclick="document.getElementById('${id}').classList.add('hidden')">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>
            </div>
            <div class="p-6">
                ${formHtml}
                <div class="mt-6 flex justify-end gap-3">
                    <button type="button" class="px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50" onclick="document.getElementById('${id}').classList.add('hidden')">Hủy</button>
                    <button type="button" id="btn-save-${id}" class="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 shadow-sm">Lưu dữ liệu</button>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById(`btn-save-${id}`).onclick = () => {
        onSave();
        modal.classList.add('hidden');
    };
    
    modal.classList.remove('hidden');
}

// 1. User Management (Thêm / Sửa người dùng)
window.showAddUserModal = function() {
    const formHtml = `
        <div class="space-y-4">
            <div>
                <label class="block text-sm font-medium text-slate-700 mb-1">Email</label>
                <input type="email" id="user-email" class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" placeholder="nguyenvana@hcmute.edu.vn">
            </div>
            <div class="grid grid-cols-2 gap-4">
                <div>
                    <label class="block text-sm font-medium text-slate-700 mb-1">Vai trò</label>
                    <select id="user-role" class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
                        <option value="Student">Sinh viên</option>
                        <option value="Lecturer">Giảng viên</option>
                        <option value="TBM">Trưởng bộ môn</option>
                    </select>
                </div>
                <div>
                    <label class="block text-sm font-medium text-slate-700 mb-1">Ngành</label>
                    <select id="user-major" class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
                        <option value="QLCN">QLCN</option>
                        <option value="ECom">ECom</option>
                        <option value="Log">Log</option>
                        <option value="IntBus">IntBus</option>
                    </select>
                </div>
            </div>
            <div>
                <label class="block text-sm font-medium text-slate-700 mb-1">Hệ đào tạo (Không bắt buộc)</label>
                <input type="text" id="user-hedaotao" class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" placeholder="CLC / Đại trà">
            </div>
        </div>
    `;
    
    createModal('modal-add-user', 'Thêm Người Dùng Mới', formHtml, () => {
        const email = document.getElementById('user-email').value;
        const role = document.getElementById('user-role').value;
        const major = document.getElementById('user-major').value;
        const hedaotao = document.getElementById('user-hedaotao').value;
        
        if (email) {
            window.mockData.Data.unshift({ Email: email, Role: role, Major: major, HeDaoTao: hedaotao });
            window.saveData(); // Save and re-render
        }
    });
};

// 2. Period Management (Thêm đợt)
window.showAddPeriodModal = function() {
    const formHtml = `
        <div class="space-y-4">
            <div>
                <label class="block text-sm font-medium text-slate-700 mb-1">Tên Đợt (VD: Đợt 1 HK1 26-27)</label>
                <input type="text" id="period-name" class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
            </div>
            <div class="grid grid-cols-2 gap-4">
                <div>
                    <label class="block text-sm font-medium text-slate-700 mb-1">Loại đề tài</label>
                    <select id="period-type" class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
                        <option value="KLTN">KLTN</option>
                        <option value="BCTT">BCTT</option>
                    </select>
                </div>
                <div>
                    <label class="block text-sm font-medium text-slate-700 mb-1">Ngành áp dụng</label>
                    <select id="period-major" class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
                        <option value="QLCN">QLCN</option>
                        <option value="ECom">ECom</option>
                        <option value="Log">Log</option>
                        <option value="IntBus">IntBus</option>
                    </select>
                </div>
            </div>
            <div class="flex items-center mt-2">
                <input type="checkbox" id="period-active" class="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500" checked>
                <label for="period-active" class="ml-2 block text-sm text-gray-900">Kích hoạt tức thì (Active: Yes)</label>
            </div>
        </div>
    `;
    
    createModal('modal-add-period', 'Tạo Đợt Đăng Ký Mới', formHtml, () => {
        const name = document.getElementById('period-name').value;
        const type = document.getElementById('period-type').value;
        const major = document.getElementById('period-major').value;
        const active = document.getElementById('period-active').checked ? 'Yes' : 'No';
        
        if (name) {
            window.mockData.Dot.unshift({ StartReg: 46110, EndReg: 46119, Loaidetai: type, Major: major, Dot: name, Active: active });
            window.saveData(); // Save and re-render
        }
    });
};

// 3. Thesis / Workflow actions (Chuẩn 100% Ảnh 2: Nhánh rẽ & Chuyển tiếp)
window.showWorkflowModal = function(emailSV, tendetai, flowType, currentStatus) {
    if (!window.currentUser) return alert("Vui lòng đăng nhập!");

    const role = window.currentUser.Role;
    const isOwner = window.currentUser.Email.toLowerCase() === emailSV.toLowerCase();
    
    // Tìm kiếm đề tài CHÍNH XÁC theo cả Email và Loại hình (BCTT/KLTN)
    const topic = window.mockData.TenDetai.find(t => t.EmailSV.toLowerCase() === emailSV.toLowerCase() && t.FlowType === flowType);
    
    // Kiểm tra xem GV hiện tại có được phân công cho SV này ở giai đoạn này không
    const assignments = window.mockData.Trangthaidetai.filter(a => a.EmailSV.toLowerCase() === emailSV.toLowerCase() && a.FlowType === flowType);
    const isAssigned = assignments.some(a => a.EmailGV.toLowerCase() === window.currentUser.Email.toLowerCase());
    
    let nextStepContent = "";
    let canAction = false;
    let nextStatus = "";
    let actionLabel = "Xác nhận thực hiện";
    let isDecisionStep = false; // Các bước có nút Duyệt/Từ chối

    // Quyền thực hiện (Logic thắt chặt)
    const isLecturerAllowed = (role === 'Lecturer' && isAssigned);
    const isTBMAllowed = (role === 'TBM'); // TBM có thể duyệt thay ở bất cứ bước nào
    const isStudentAllowed = (role === 'Student' && isOwner);

    // LUỒNG BCTT - Ảnh 1
    if (flowType === "BCTT") {
        switch (currentStatus) {
            case "Đăng ký BCTT":
                isDecisionStep = true;
                nextStepContent = `
                    <p class="text-sm mb-3"><b>Bước tiếp theo:</b> GV xác nhận đề tài (Có quyền yêu cầu chỉnh sửa tên).</p>
                    <div class="space-y-2">
                        <label class="block text-xs font-bold text-slate-500 uppercase">Tên đề tài (GV có thể sửa)</label>
                        <input type="text" id="wf-rename" class="w-full px-3 py-2 border rounded-xl text-sm" value="${tendetai}">
                    </div>
                `;
                if (isLecturerAllowed || isTBMAllowed) canAction = true;
                nextStatus = "Xác nhận đề tài";
                break;
            case "Xác nhận đề tài":
                nextStepContent = `<p class="text-sm"><b>Bước tiếp theo:</b> Thực hiện báo cáo TT. SV cần upload Báo cáo & Giấy xác nhận.</p>`;
                if (isStudentAllowed) canAction = true;
                nextStatus = "Thực hiện báo cáo TT";
                actionLabel = "SV: Upload Báo cáo/Giấy XN";
                break;
            case "Thực hiện báo cáo TT":
                isDecisionStep = true;
                nextStepContent = `<p class="text-sm"><b>Bước tiếp theo:</b> Hoàn tất BCTT. GV duyệt kết quả cuối cùng.</p>`;
                if (isLecturerAllowed || isTBMAllowed) canAction = true;
                nextStatus = "Hoàn tất BCTT";
                break;
            case "Hoàn tất BCTT":
                nextStepContent = `
                    <div class="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl text-center">
                        <i data-lucide="check-circle" class="w-8 h-8 text-emerald-500 mx-auto mb-2"></i>
                        <p class="text-emerald-700 font-bold">Xác nhận Hoàn tất thực tập!</p>
                        <p class="text-[10px] text-emerald-600 mt-1 italic">SV đã có thể Đăng ký KLTN ở Ảnh 2 sơ đồ.</p>
                    </div>
                `;
                break;
        }
    } 
    // LUỒNG KLTN - Ảnh 2 & 3
    else {
        switch (currentStatus) {
            case "Đăng ký KLTN":
                isDecisionStep = true;
                nextStepContent = `<p class="text-sm"><b>GVHD Duyệt:</b> Giảng viên hướng dẫn xem xét đề tài KLTN.</p>`;
                if (isLecturerAllowed || isTBMAllowed) canAction = true;
                nextStatus = "GVHD Duyệt";
                break;
            case "GVHD Duyệt":
                isDecisionStep = true;
                nextStepContent = `
                    <p class="text-sm mb-3"><b>TBM Quyết định:</b> Thay đổi Người hướng dẫn / phản biện (nếu có).</p>
                    <div class="space-y-3">
                        <div>
                            <label class="block text-xs font-bold text-slate-500 mb-1">Giảng viên hướng dẫn</label>
                            <input type="text" id="wf-new-gvhd" class="w-full px-3 py-2 border rounded-xl text-sm" placeholder="Nhập Email GVHD mới (nếu muốn đổi)">
                        </div>
                        <div>
                            <label class="block text-xs font-bold text-slate-500 mb-1">Phân công Phản biện</label>
                            <input type="text" id="wf-new-gvpb" class="w-full px-3 py-2 border rounded-xl text-sm" placeholder="Nhập Email GVPB">
                        </div>
                    </div>
                `;
                if (isTBMAllowed) canAction = true;
                nextStatus = "TBM Phân công PB";
                break;
            case "TBM Phân công PB":
                isDecisionStep = true;
                nextStepContent = `<p class="text-sm"><b>GV Phản biện xác nhận:</b> Đồng ý/Từ chối phản biện đề tài này.</p>`;
                if (isLecturerAllowed || isTBMAllowed) canAction = true;
                nextStatus = "Thực hiện đề tài";
                break;
            case "Thực hiện đề tài":
                nextStepContent = `
                    <p class="text-sm mb-3"><b>Bước tiếp theo:</b> Hoàn tất KLTN. SV nộp tập tin báo cáo và Tóm tắt nội dung.</p>
                    <div class="space-y-2">
                        <label class="block text-xs font-bold text-slate-500">TÓM TẮT NỘI DUNG ĐỀ TÀI (Hệ thống tự ghi nhận)</label>
                        <textarea id="wf-summary" class="w-full px-3 py-2 border rounded-xl text-sm min-h-[100px]" placeholder="Nhập tóm tắt ngắn gọn nội dung đề tài..."></textarea>
                    </div>
                `;
                if (isStudentAllowed) canAction = true;
                nextStatus = "Hoàn tất KLTN";
                actionLabel = "SV: Upload Báo cáo & Tóm tắt";
                break;
            case "Hoàn tất KLTN":
                isDecisionStep = true;
                nextStepContent = `
                    <p class="text-sm mb-3"><b>GV Kiểm tra:</b> Upload Turnitin & Xác nhận đạo văn.</p>
                    <div class="space-y-2">
                        <label class="block text-xs font-bold text-slate-500">TỶ LỆ TURNITIN (%)</label>
                        <input type="number" id="wf-turnitin" class="w-full px-3 py-2 border rounded-xl text-sm" placeholder="VD: 15">
                    </div>
                    <p class="text-[10px] text-rose-500 mt-2 italic">* Nếu chọn TỪ CHỐI, đề tài sẽ Kết thúc (End - Học lại).</p>
                `;
                if (isLecturerAllowed || isTBMAllowed) canAction = true;
                nextStatus = "Upload Turnitin";
                break;
            case "Upload Turnitin":
                isDecisionStep = true;
                nextStepContent = `
                    <p class="text-sm mb-3"><b>TBM Quyết định:</b> Phân công thành viên Hội đồng & Lịch bảo vệ.</p>
                    <div class="grid grid-cols-1 gap-3">
                        <div class="grid grid-cols-2 gap-3">
                            <input type="text" id="wf-hd-chairman" class="w-full px-3 py-2 border rounded-xl text-sm" placeholder="Email Chủ tịch HĐ">
                            <input type="text" id="wf-hd-secretary" class="w-full px-3 py-2 border rounded-xl text-sm" placeholder="Email Thư ký">
                        </div>
                        <input type="text" id="wf-hd-member" class="w-full px-3 py-2 border rounded-xl text-sm" placeholder="Email Ủy viên">
                        
                        <div class="p-3 bg-slate-50 rounded-xl border border-dotted border-slate-300 space-y-2 mt-2">
                            <label class="block text-[10px] font-bold text-slate-500 uppercase">Thông tin lịch bảo vệ</label>
                            <input type="date" id="wf-hd-date" class="w-full px-3 py-2 border rounded-xl text-sm">
                            <div class="grid grid-cols-2 gap-2">
                                <input type="time" id="wf-hd-time" class="w-full px-3 py-2 border rounded-xl text-sm">
                                <input type="text" id="wf-hd-loc" class="w-full px-3 py-2 border rounded-xl text-sm" placeholder="Phòng/Địa điểm">
                            </div>
                        </div>
                    </div>
                `;
                if (isTBMAllowed) canAction = true;
                nextStatus = "TBM Phân công Hội đồng";
                break;
            case "TBM Phân công Hội đồng":
                const hosoSec = (window.mockData.Hoso || []).find(h => h.EmailSV.toLowerCase() === emailSV.toLowerCase());
                nextStepContent = `
                    <p class="text-sm mb-3"><b>GV Chấm điểm:</b> Nhập điểm HD, PB và điểm Hội đồng.</p>
                    <div class="space-y-4">
                        ${role === 'Lecturer' ? `
                        <div class="p-3 bg-indigo-50 border border-indigo-100 rounded-xl">
                            <p class="text-[10px] font-bold text-indigo-400 uppercase mb-2">Bảng điểm tổng hợp (Thư ký)</p>
                            <div class="grid grid-cols-2 gap-2 text-[10px] font-medium text-slate-600">
                                <div>GVHD: <b class="text-slate-900">${hosoSec?.Score_HD || '-'}</b></div>
                                <div>GVPB: <b class="text-slate-900">${hosoSec?.Score_PB || '-'}</b></div>
                                <div>Chủ tịch: <b class="text-slate-900">${hosoSec?.Score_Council || '-'}</b></div>
                                <div class="text-indigo-600">Tổng: <b class="text-indigo-800">${hosoSec?.Score_Final || '-'}</b></div>
                            </div>
                        </div>
                        ` : ''}
                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label class="block text-[10px] font-bold text-slate-500 mb-1 tracking-tight">ĐIỂM GVHD</label>
                                <input type="number" id="wf-score-hd" value="${hosoSec?.Score_HD || ''}" class="w-full px-3 py-2 border rounded-xl text-sm" step="0.1">
                            </div>
                            <div>
                                <label class="block text-[10px] font-bold text-slate-500 mb-1 tracking-tight">ĐIỂM GVPB</label>
                                <input type="number" id="wf-score-pb" value="${hosoSec?.Score_PB || ''}" class="w-full px-3 py-2 border rounded-xl text-sm" step="0.1">
                            </div>
                        </div>
                        <div>
                            <label class="block text-[10px] font-bold text-rose-500 mb-1 tracking-tight uppercase">Điểm Hội đồng (Chủ tịch/Thư ký nhập)</label>
                            <input type="number" id="wf-score-council" value="${hosoSec?.Score_Council || ''}" class="w-full px-3 py-2 border rounded-xl text-sm bg-rose-50 border-rose-100" step="0.1">
                        </div>
                        <div>
                            <label class="block text-[10px] font-bold text-slate-500 mb-1">BIÊN BẢN HỘI ĐỒNG</label>
                            <input type="text" id="wf-bienban" class="w-full px-3 py-2 border rounded-xl text-sm" value="${hosoSec?.Bienban || `BB_HoiDong_${emailSV.split('@')[0]}.pdf`}">
                        </div>
                    </div>
                `;
                if (isLecturerAllowed || isTBMAllowed) canAction = true;
                nextStatus = "Nhập điểm & BB HĐ";
                actionLabel = "Xác nhận & Lưu điểm";
                break;
            case "Nhập điểm & BB HĐ":
                nextStepContent = `<p class="text-sm"><b>SV Tiếp thu:</b> Upload bài chỉnh sửa sau hội đồng (Lưu trữ Minh chứng).</p>`;
                if (isStudentAllowed) canAction = true;
                nextStatus = "Upload bài chỉnh sửa";
                actionLabel = "SV: Nộp bản sửa cuối";
                break;
            case "Upload bài chỉnh sửa":
                isDecisionStep = true;
                const hosoCurrent = (window.mockData.Hoso || []).find(h => h.EmailSV.toLowerCase() === emailSV.toLowerCase());
                const isHDConfirmed = hosoCurrent?.Confirm_HD === true;
                
                nextStepContent = `
                    <p class="text-sm mb-3"><b>Xác nhận cuối:</b> GVHD và Chủ tịch HĐ đồng kiểm tra bản sửa.</p>
                    <div class="flex flex-col gap-3 p-4 bg-indigo-50/50 rounded-2xl border border-indigo-100">
                        <label class="flex items-center gap-3 p-2 bg-white rounded-xl border border-slate-200">
                            <input type="checkbox" id="wf-confirm-hd" ${isHDConfirmed ? 'checked' : ''} ${role === 'Lecturer' ? '' : 'disabled'} class="rounded-lg border-indigo-300 w-5 h-5 text-indigo-600 focus:ring-indigo-500">
                            <div class="flex-1">
                                <span class="text-xs font-bold text-slate-700 block">GV Hướng dẫn xác nhận</span>
                                <span class="text-[10px] text-slate-400">${isHDConfirmed ? 'Đã xác nhận bài sửa' : 'Đang chờ GVHD kiểm tra...'}</span>
                            </div>
                        </label>
                        
                        <label class="flex items-center gap-3 p-2 bg-white rounded-xl border border-slate-200 ${!isHDConfirmed ? 'opacity-50 grayscale' : ''}">
                            <input type="checkbox" id="wf-confirm-chair" ${!isHDConfirmed ? 'disabled' : ''} class="rounded-lg border-indigo-300 w-5 h-5 text-indigo-600 focus:ring-indigo-500">
                            <div class="flex-1">
                                <span class="text-xs font-bold text-slate-700 block">Chủ tịch HĐ xác nhận</span>
                                <span class="text-[10px] text-slate-400">${isHDConfirmed ? 'GVHD đã duyệt. Chủ tịch có thể chốt.' : 'Cần GVHD duyệt trước.'}</span>
                            </div>
                        </label>
                    </div>
                `;
                if (isLecturerAllowed || isTBMAllowed) canAction = true;
                nextStatus = "Xác nhận cuối";
                break;
            case "Xác nhận cuối":
                nextStepContent = `
                    <div class="p-6 bg-emerald-900 text-white rounded-2xl text-center space-y-3">
                        <i data-lucide="award" class="w-12 h-12 text-yellow-400 mx-auto animate-bounce"></i>
                        <h4 class="text-lg font-extrabold uppercase">Hoàn tất Quy trình</h4>
                        <p class="text-xs text-emerald-100 italic">Sinh viên đã hoàn thành khóa luận tốt nghiệp!</p>
                    </div>
                `;
                break;
        }
    }

    const decisionHtml = isDecisionStep ? `
        <div class="flex gap-4 p-3 bg-slate-50 border border-slate-100 rounded-xl mt-4">
            <label class="flex items-center gap-2 cursor-pointer flex-1 justify-center p-2 bg-white rounded-lg border hover:border-emerald-500 transition-all">
                <input type="radio" name="wf-decision" value="approve" checked class="w-4 h-4 text-emerald-500">
                <span class="text-xs font-bold text-emerald-700">DUYỆT</span>
            </label>
            <label class="flex items-center gap-2 cursor-pointer flex-1 justify-center p-2 bg-white rounded-lg border hover:border-rose-500 transition-all">
                <input type="radio" name="wf-decision" value="reject" class="w-4 h-4 text-rose-500">
                <span class="text-xs font-bold text-rose-700">TỪ CHỐI</span>
            </label>
        </div>
    ` : "";

    const topicEntry = window.mockData.TenDetai.find(t => t.EmailSV.toLowerCase() === emailSV.toLowerCase() && t.FlowType === flowType);
    const svUser = window.mockData.Data.find(u => u.Email.toLowerCase() === emailSV.toLowerCase());
    const gvhdEntry = window.mockData.Data.find(u => u.Email.toLowerCase() === (topicEntry?.EmailGV || '').toLowerCase());

    const summaryCardHtml = `
        <div class="p-4 rounded-2xl border ${flowType === 'BCTT' ? 'bg-emerald-50 border-emerald-100' : 'bg-indigo-50 border-indigo-100'} mb-4">
            <div class="flex justify-between items-start mb-3">
                <div>
                    <p class="text-[10px] font-bold ${flowType === 'BCTT' ? 'text-emerald-500' : 'text-indigo-500'} uppercase tracking-widest mb-1">Thông tin xét duyệt ${flowType}</p>
                    <h4 class="text-sm font-extrabold text-slate-800 leading-tight">${topicEntry?.Tendetai || 'Chưa có tên đề tài'}</h4>
                </div>
                <span class="px-2 py-0.5 rounded text-[9px] font-bold uppercase ${flowType === 'BCTT' ? 'bg-emerald-500 text-white' : 'bg-indigo-600 text-white'}">${flowType}</span>
            </div>
            <div class="grid grid-cols-2 gap-y-3 gap-x-4 text-[11px]">
                <div>
                    <p class="text-slate-400 font-medium mb-0.5">Sinh viên</p>
                    <p class="text-slate-900 font-bold">${svUser?.Name || emailSV}</p>
                    <p class="text-[9px] text-slate-500 font-mono">${svUser?.MSSV || '-'}</p>
                </div>
                <div>
                    <p class="text-slate-400 font-medium mb-0.5">GV Hướng dẫn chính</p>
                    <p class="text-slate-900 font-bold">${gvhdEntry ? `${gvhdEntry.HocVi} ${gvhdEntry.Name}` : '-'}</p>
                    <p class="text-[9px] text-slate-500 font-mono">${gvhdEntry?.MSGV || '-'}</p>
                </div>
                <div>
                    <p class="text-slate-400 font-medium mb-0.5">Lĩnh vực/Mảng</p>
                    <p class="text-slate-700 font-bold">${topicEntry?.MangDetai || '-'}</p>
                </div>
                <div>
                    <p class="text-slate-400 font-medium mb-0.5">Đợt - Năm học</p>
                    <p class="text-slate-700 font-bold">${topicEntry?.DotHK || '-'} (${topicEntry?.NH || '-'})</p>
                </div>
                ${flowType === 'BCTT' ? `
                <div class="col-span-2 pt-2 border-t border-emerald-100/50">
                    <p class="text-slate-400 font-medium">Công ty thực tập</p>
                    <p class="text-emerald-800 font-bold">${topicEntry?.TenCongTy || '-'}</p>
                </div>
                ` : ''}
            </div>
        </div>
    `;

    const formHtml = `
        <div class="space-y-4">
            ${summaryCardHtml}

            <div class="p-4 bg-slate-900 text-white border border-slate-700 rounded-2xl">
                <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">TRẠNG THÁI HIỆN TẠI</p>
                <div class="flex items-center justify-between">
                    <p class="text-white font-extrabold text-lg">${currentStatus}</p>
                    <span class="px-2 py-1 bg-slate-800 rounded text-[10px] font-bold text-slate-400">Step Action</span>
                </div>
            </div>
            
            <div class="py-2 text-slate-600">
                <div class="flex items-start gap-3 mb-4 p-3 bg-blue-50/50 rounded-xl border border-blue-100/50">
                    <i data-lucide="info" class="w-4 h-4 text-blue-500 shrink-0 mt-0.5"></i>
                    <div class="text-xs text-blue-700 leading-relaxed">${nextStepContent}</div>
                </div>
            </div>

            ${decisionHtml}

            ${!canAction && nextStatus ? `
                <div class="p-3 bg-rose-50 border border-rose-100 rounded-xl flex gap-3 items-center">
                    <i data-lucide="shield-alert" class="text-rose-500 w-5 h-5 shrink-0"></i>
                    <p class="text-xs text-rose-600 font-medium italic">Bạn chưa đúng Vai trò hoặc quyền hạn để thực hiện bước này.</p>
                </div>
            ` : ""}
        </div>
    `;
    
    createModal('modal-workflow', flowType + ': Xử lý tiến độ', formHtml, () => {
        if (!canAction) return;

        const decision = isDecisionStep ? document.querySelector('input[name="wf-decision"]:checked').value : 'approve';
        
        if (topic) {
            if (decision === 'reject') {
                if (currentStatus === "Hoàn tất KLTN") { // Nhánh rẽ Ảnh 3: GV không duyệt -> END
                    topic.Status = "KẾT THÚC (TRƯỢT)";
                    window.showToast("Thông báo: Đề tài đã bị dừng (KẾT THÚC) do không đạt yêu cầu.");
                } else {
                    topic.Status = (flowType === "BCTT") ? "Đăng ký BCTT" : "Đăng ký KLTN";
                    window.showToast("Thông báo: Đề tài đã bị từ chối và quay lại bước Đăng ký.");
                }
            } else {
                // Đảm bảo có Hoso cho SV này
                if (!window.mockData.Hoso) window.mockData.Hoso = [];
                let hoso = window.mockData.Hoso.find(h => h.EmailSV === emailSV);
                if (!hoso) {
                    hoso = { EmailSV: emailSV, EmailGV: window.currentUser.Email };
                    window.mockData.Hoso.push(hoso);
                }

                // Lưu các trường đặc thù theo từng bước
                if (document.getElementById('wf-summary')) hoso.Summary = document.getElementById('wf-summary').value;
                if (document.getElementById('wf-turnitin')) hoso.Turnitin_Rate = document.getElementById('wf-turnitin').value;
                
                // Logic Phân công GVHD/GVPB (Khôi phục logic Ảnh 2)
                if (nextStatus === "TBM Phân công PB") {
                    const newGvhd = document.getElementById('wf-new-gvhd') ? document.getElementById('wf-new-gvhd').value : "";
                    const newGvpb = document.getElementById('wf-new-gvpb') ? document.getElementById('wf-new-gvpb').value : "";
                    
                    if (newGvhd) {
                        const hd = window.mockData.Trangthaidetai.find(a => a.EmailSV.toLowerCase() === emailSV.toLowerCase() && a.Role === 'HD');
                        if (hd) hd.EmailGV = newGvhd;
                    }
                    if (newGvpb) {
                        // Kiểm tra xem đã có GVPB chưa để tránh trùng lặp
                        const existingPB = window.mockData.Trangthaidetai.find(a => a.EmailSV.toLowerCase() === emailSV.toLowerCase() && a.Role === 'PB');
                        if (existingPB) {
                            existingPB.EmailGV = newGvpb;
                        } else {
                            window.mockData.Trangthaidetai.push({ 
                                EmailSV: emailSV, 
                                EmailGV: newGvpb, 
                                Role: 'PB', 
                                Location: 'Online', 
                                End: 'No',
                                FlowType: "KLTN" // GVPB chỉ có ở KLTN
                            });
                        }
                    }
                }

                if (nextStatus === "TBM Phân công Hội đồng") {
                    hoso.Council = {
                        Chairman: document.getElementById('wf-hd-chairman').value,
                        Secretary: document.getElementById('wf-hd-secretary').value,
                        Member: document.getElementById('wf-hd-member').value,
                        Date: document.getElementById('wf-hd-date').value,
                        Time: document.getElementById('wf-hd-time').value,
                        Location: document.getElementById('wf-hd-loc').value
                    };
                }

                if (nextStatus === "Nhập điểm & BB HĐ") {
                    hoso.Score_HD = parseFloat(document.getElementById('wf-score-hd').value) || 0;
                    hoso.Score_PB = parseFloat(document.getElementById('wf-score-pb').value) || 0;
                    hoso.Score_Council = parseFloat(document.getElementById('wf-score-council').value) || 0;
                    hoso.Score_Final = ((hoso.Score_HD + hoso.Score_PB + hoso.Score_Council) / 3).toFixed(2);
                    hoso.Bienban = document.getElementById('wf-bienban').value;
                }

                if (nextStatus === "Xác nhận cuối") {
                    const c1 = document.getElementById('wf-confirm-hd')?.checked;
                    const c2 = document.getElementById('wf-confirm-chair')?.checked;
                    
                    if (role === 'Lecturer' && c1) {
                        hoso.Confirm_HD = true;
                        window.showToast("GVHD đã xác nhận bài sửa thành công!");
                    }
                    
                    if (c2) {
                        if (!hoso.Confirm_HD) return alert("Cần GVHD xác nhận bài sửa trước khi Chủ tịch chốt!");
                        hoso.Confirm_Chair = true;
                        hoso.ChinhSua = `Final_Fix_${emailSV.split('@')[0]}.zip`;
                        topic.Status = nextStatus; // Chỉ chuyển trạng thái khi Chủ tịch chốt
                    } else if (role === 'Lecturer') {
                        // GV kêu sv sửa tiếp (không chuyển status, chỉ lưu confirm_hd)
                        window.saveData();
                        return; 
                    }
                }

                if (currentStatus === "Đăng ký BCTT" && document.getElementById('wf-rename')) {
                    const newTitle = document.getElementById('wf-rename').value;
                    if (newTitle) topic.Tendetai = newTitle;
                }

                topic.Status = nextStatus;
                window.showToast("Thông báo: Trạng thái đã được cập nhật thành công.");
            }
            window.saveData();
        }
    });

    const saveBtn = document.getElementById('btn-save-modal-workflow');
    if (saveBtn) {
        saveBtn.textContent = actionLabel;
        if (!canAction) saveBtn.classList.add('hidden');
    }
    if (typeof lucide !== 'undefined') lucide.createIcons();
};

// 4. Quota Edit
window.showEditQuotaModal = function(email, major, currQuota) {
    const formHtml = `
        <div class="space-y-4">
            <div>
                <label class="block text-sm font-medium text-slate-700 mb-1">Giảng viên</label>
                <input type="text" value="${email}" disabled class="w-full px-3 py-2 border border-slate-300 rounded-lg bg-slate-50 text-slate-500 cursor-not-allowed">
            </div>
            <div>
                <label class="block text-sm font-medium text-slate-700 mb-1">Cập nhật Quota (${major})</label>
                <input type="number" id="quota-value" value="${currQuota}" class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
            </div>
        </div>
    `;
    
    createModal('modal-edit-quota', 'Cập Nhật Quota Giảng Viên', formHtml, () => {
        const newVal = document.getElementById('quota-value').value;
        if (newVal) {
            // Cập nhật lại Quota trong mockData
            const quotaObj = window.mockData.Quota.find(q => q.Email === email && q.Major === major);
            if (quotaObj) {
                quotaObj.Quota = parseInt(newVal);
                window.saveData();
            }
        }
    });
};

// 5. Viewing Details (Chi tiết đề tài)
window.showDetailModal = function(emailSV, flowType) {
    // Tìm kiếm đề tài chính xác theo Email và FlowType
    const topic = window.mockData.TenDetai.find(t => t.EmailSV.toLowerCase() === emailSV.toLowerCase() && t.FlowType === flowType);
    if (!topic) return;

    // Lấy thông tin hồ sơ (Điểm, Turnitin, Tóm tắt)
    const hoso = (window.mockData.Hoso || []).find(h => h.EmailSV.toLowerCase() === emailSV.toLowerCase());
    
    const hdList = window.mockData.Trangthaidetai.filter(t => t.EmailSV.toLowerCase() === emailSV.toLowerCase() && t.FlowType === flowType);
    let hdHtml = hdList.map(h => {
        const gv = window.mockData.Data.find(u => u.Email.toLowerCase() === h.EmailGV.toLowerCase());
        return `
        <div class="flex justify-between items-center py-2 border-b border-slate-50 last:border-0 hover:bg-slate-50 px-2 rounded-lg transition-colors">
            <div>
                <p class="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">${h.Role}</p>
                <p class="text-xs font-bold text-slate-800">${gv ? `${gv.HocVi} ${gv.Name}` : h.EmailGV}</p>
            </div>
            <span class="text-[9px] font-mono text-slate-400 bg-slate-100 px-1 rounded">${gv?.MSGV || '-'}</span>
        </div>
        `;
    }).join('');
    if (!hdHtml) hdHtml = '<p class="text-slate-400 italic text-xs p-2">Chưa phân công giảng viên</p>';

    const statusColor = topic.Status === "END" || topic.Status === "Xác nhận cuối" ? 'bg-emerald-500 text-white' : 
                       topic.Status === "KẾT THÚC (TRƯỢT)" ? 'bg-rose-500 text-white' : 'bg-indigo-600 text-white';

    const formHtml = `
        <div class="space-y-6 max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar">
            <!-- Header Status -->
            <div class="${statusColor} p-4 rounded-2xl shadow-sm flex items-center justify-between">
                <div>
                    <h4 class="text-white/80 text-[10px] font-bold uppercase tracking-widest">Trạng thái hiện tại</h4>
                    <p class="text-white text-lg font-black">${topic.Status}</p>
                </div>
                <i data-lucide="activity" class="w-8 h-8 text-white/20"></i>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <!-- Project info -->
                <div class="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm space-y-3">
                    <h5 class="text-xs font-bold text-slate-400 uppercase flex items-center gap-2"><i data-lucide="info" class="w-3 h-3"></i> Thông tin đề tài</h5>
                    <div>
                        <p class="text-slate-900 font-bold leading-snug">${topic.Tendetai}</p>
                        <div class="flex gap-2 mt-2">
                            <span class="px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded text-[10px] font-bold">${topic.Loaidetai}</span>
                            <span class="px-2 py-0.5 bg-slate-50 text-slate-500 rounded text-[10px] font-medium">${topic.DotHK}</span>
                        </div>
                    </div>
                    <div class="pt-3 border-t border-slate-50">
                        <p class="text-[10px] font-bold text-slate-400 uppercase mb-1">Tóm tắt nội dung</p>
                        <p class="text-xs text-slate-600 italic line-clamp-3">${hoso?.Summary || "Chưa cập nhật..."}</p>
                    </div>
                </div>

                <!-- Assignment info -->
                <div class="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm space-y-3">
                    <h5 class="text-xs font-bold text-slate-400 uppercase flex items-center gap-2"><i data-lucide="users" class="w-3 h-3"></i> Thành phần hướng dẫn</h5>
                    <div class="space-y-1">${hdHtml}</div>
                    
                    ${hoso?.Council ? `
                    <div class="pt-3 border-t border-slate-50">
                        <p class="text-[10px] font-bold text-rose-500 uppercase mb-1">Hội đồng bảo vệ</p>
                        <div class="text-[10px] text-slate-600 space-y-1 font-medium bg-rose-50/30 p-2 rounded-lg">
                            <div class="flex justify-between"><span>CT:</span> <b>${hoso.Council.Chairman}</b></div>
                            <div class="flex justify-between"><span>TK:</span> <b>${hoso.Council.Secretary}</b></div>
                            <div class="flex justify-between"><span>UV:</span> <b>${hoso.Council.Member}</b></div>
                            <div class="pt-1 mt-1 border-t border-rose-100 flex items-center gap-2 text-rose-700">
                                <i data-lucide="calendar" class="w-3 h-3"></i> ${hoso.Council.Date || '?'} | 
                                <i data-lucide="clock" class="w-3 h-3"></i> ${hoso.Council.Time || '?'} | 
                                <i data-lucide="map-pin" class="w-3 h-3"></i> ${hoso.Council.Location || '?'}
                            </div>
                        </div>
                    </div>
                    ` : ''}
                </div>
            </div>

            <!-- Results & Documents -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="bg-indigo-50/50 p-4 rounded-2xl border border-indigo-100/50">
                    <h5 class="text-xs font-bold text-indigo-400 uppercase mb-3 flex items-center gap-2"><i data-lucide="award" class="w-3 h-3"></i> Kết quả & Điểm số</h5>
                    <div class="space-y-2">
                        <div class="flex justify-between items-center text-xs">
                            <span class="text-slate-500">Tỷ lệ Turnitin:</span>
                            <span class="font-bold text-orange-600">${hoso?.Turnitin_Rate || '0'}%</span>
                        </div>
                        <div class="grid grid-cols-3 gap-2 py-2 border-y border-indigo-100/30">
                            <div class="text-center">
                                <span class="text-[9px] text-slate-400 block">GVHD</span>
                                <span class="font-bold text-slate-800">${hoso?.Score_HD || '-'}</span>
                            </div>
                            <div class="text-center">
                                <span class="text-[9px] text-slate-400 block">GVPB</span>
                                <span class="font-bold text-slate-800">${hoso?.Score_PB || '-'}</span>
                            </div>
                            <div class="text-center">
                                <span class="text-[9px] text-slate-400 block">HĐ</span>
                                <span class="font-bold text-slate-800">${hoso?.Score_Council || '-'}</span>
                            </div>
                        </div>
                        <div class="flex justify-between items-center pt-2">
                            <span class="text-xs font-black text-slate-900">ĐIỂM TỔNG KẾT:</span>
                            <span class="text-lg font-black text-emerald-600">${hoso?.Score_Final || '-'}</span>
                        </div>
                    </div>
                </div>

                <div class="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm h-full">
                    <h5 class="text-xs font-bold text-slate-400 uppercase mb-3 flex items-center gap-2"><i data-lucide="file-text" class="w-3 h-3"></i> Tài liệu minh chứng</h5>
                    <div class="space-y-2">
                        <a href="#" class="flex items-center gap-3 p-2 bg-slate-50 rounded-xl hover:bg-indigo-50 transition-colors group">
                            <i data-lucide="file" class="w-4 h-4 text-slate-400 group-hover:text-indigo-500 transition-colors"></i>
                            <span class="text-xs text-slate-600 group-hover:text-indigo-600 font-medium">${hoso?.Bienban || "Chưa nộp biên bản"}</span>
                        </a>
                        <a href="#" class="flex items-center gap-3 p-2 bg-slate-50 rounded-xl hover:bg-emerald-50 transition-colors group">
                            <i data-lucide="check-circle" class="w-4 h-4 text-slate-400 group-hover:text-emerald-500 transition-colors"></i>
                            <span class="text-xs text-slate-600 group-hover:text-emerald-600 font-medium">${hoso?.ChinhSua || "Chưa nộp bản sửa cuối"}</span>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    `;

    createModal('modal-view-detail', 'Chi Tiết Tiến Độ Hồ Sơ', formHtml, () => {});
    if (typeof lucide !== 'undefined') lucide.createIcons();
};

// 6. Sửa User Modal
window.showEditUserModal = function(email) {
    const user = window.mockData.Data.find(u => u.Email === email);
    if (!user) return;

    const formHtml = `
        <div class="space-y-4">
            <div>
                <label class="block text-sm font-medium text-slate-700 mb-1">Email (Không thể sửa)</label>
                <input type="email" id="edit-user-email" disabled value="${user.Email}" class="w-full px-3 py-2 border border-slate-300 rounded-lg bg-slate-50 cursor-not-allowed">
            </div>
            <div class="grid grid-cols-2 gap-4">
                <div>
                    <label class="block text-sm font-medium text-slate-700 mb-1">Vai trò</label>
                    <select id="edit-user-role" class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
                        <option value="Student" ${user.Role === 'Student' ? 'selected' : ''}>Sinh viên</option>
                        <option value="Lecturer" ${user.Role === 'Lecturer' ? 'selected' : ''}>Giảng viên</option>
                        <option value="TBM" ${user.Role === 'TBM' ? 'selected' : ''}>Trưởng bộ môn</option>
                    </select>
                </div>
                <div>
                    <label class="block text-sm font-medium text-slate-700 mb-1">Ngành</label>
                    <select id="edit-user-major" class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
                        <option value="QLCN" ${user.Major === 'QLCN' ? 'selected' : ''}>QLCN</option>
                        <option value="ECom" ${user.Major === 'ECom' ? 'selected' : ''}>ECom</option>
                        <option value="Log" ${user.Major === 'Log' ? 'selected' : ''}>Log</option>
                        <option value="IntBus" ${user.Major === 'IntBus' ? 'selected' : ''}>IntBus</option>
                    </select>
                </div>
            </div>
            <div>
                <label class="block text-sm font-medium text-slate-700 mb-1">Hệ đào tạo</label>
                <input type="text" id="edit-user-hedaotao" value="${user.HeDaoTao || ''}" class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
            </div>
        </div>
    `;
    
    createModal('modal-edit-user', 'Chỉnh Sửa Thông Tin Người Dùng', formHtml, () => {
        user.Role = document.getElementById('edit-user-role').value;
        user.Major = document.getElementById('edit-user-major').value;
        user.HeDaoTao = document.getElementById('edit-user-hedaotao').value;
        window.saveData();
    });
};

// 7. Xuất Excel / CSV (Export Data)
window.exportToCSV = function(tableTarget) {
    let dataList = [];
    let filename = '';

    if (tableTarget === 'users') {
        dataList = window.mockData.Data;
        filename = 'Users_Data.csv';
    } else if (tableTarget === 'theses') {
        dataList = window.mockData.TenDetai;
        filename = 'Theses_Data.csv';
    } else {
        alert('Table export chưa cấu hình!');
        return;
    }

    if (!dataList || dataList.length === 0) {
        alert("Không có dữ liệu để xuất");
        return;
    }

    // Lấy tiêu đề cột
    const keys = Object.keys(dataList[0]);
    
    // Gộp CSV
    let csvContent = "data:text/csv;charset=utf-8,\uFEFF"; 
    csvContent += keys.join(",") + "\n";

    dataList.forEach(row => {
        let rowData = keys.map(k => `"${(row[k] || '').toString().replace(/"/g, '""')}"`).join(",");
        csvContent += rowData + "\n";
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};

// 8. Đăng ký đề tài mới (Chuẩn Flowchart - Mảng đề tài, Công ty, Đợt)
window.showRegisterThesisModal = function() {
    if (!window.currentUser) return;

    // Tìm GV đã hướng dẫn BCTT trước đó (nếu có)
    const oldAssignment = window.mockData.Trangthaidetai.find(a => a.EmailSV.toLowerCase() === window.currentUser.Email.toLowerCase() && a.FlowType === 'BCTT');
    const oldGvhd = oldAssignment ? oldAssignment.EmailGV : "";

    const lecturers = window.mockData.Data.filter(u => u.Role === 'Lecturer');
    
    // Hàm tạo danh sách options (có ưu tiên GVHD cũ và chuyên môn)
    const getLectOptions = (filterField = "") => {
        let list = [...lecturers];
        if (filterField) {
            // Sắp xếp GV có chuyên môn lên đầu
            list.sort((a, b) => {
                const aMatch = (a.Major || "").toLowerCase().includes(filterField.toLowerCase());
                const bMatch = (b.Major || "").toLowerCase().includes(filterField.toLowerCase());
                return bMatch - aMatch;
            });
        }
        return list.map(l => {
            const isOld = l.Email === oldGvhd ? " (GVHD cũ)" : "";
            const fieldInfo = l.Major ? ` [${l.Major}]` : "";
            const selected = l.Email === oldGvhd ? "selected" : "";
            return `<option value="${l.Email}" ${selected}>${l.Email.split('@')[0]}${isOld}${fieldInfo}</option>`;
        }).join('');
    };

    const formHtml = `
        <div class="space-y-4 text-left">
            <div class="p-3 bg-indigo-50 border border-indigo-100 rounded-xl mb-4">
                <p class="text-[10px] font-bold text-indigo-600 uppercase tracking-widest mb-1">Gợi ý hệ thống</p>
                <p class="text-xs text-indigo-800">${oldGvhd ? `Chúng tôi nhận thấy <b>${oldGvhd}</b> đã hướng dẫn bạn ở đợt BCTT.` : 'Chào mừng bạn đăng ký đợt mới.'}</p>
            </div>

            <div>
                <label class="block text-sm font-bold text-slate-700 mb-1">Loại hình</label>
                <select id="reg-type" class="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-medium">
                    <option value="BCTT">Đăng ký BCTT (Thực tập)</option>
                    <option value="KLTN" ${oldGvhd ? 'selected' : ''}>Đăng ký KLTN (Khóa luận)</option>
                </select>
            </div>
            
            <div class="grid grid-cols-2 gap-4">
                <div>
                    <label class="block text-sm font-bold text-slate-700 mb-1">Tên đề tài</label>
                    <input type="text" id="reg-title" class="w-full px-4 py-2 border border-slate-200 rounded-xl outline-none" placeholder="Nhập tên đề tài">
                </div>
                <div>
                    <label class="block text-sm font-bold text-slate-700 mb-1">Mảng đề tài (Lĩnh vực)</label>
                    <input type="text" id="reg-mang" oninput="window.updateLecturerFilter(this.value)" class="w-full px-4 py-2 border border-slate-200 rounded-xl outline-none" placeholder="VD: AI, Logistics, Ecommerce">
                </div>
            </div>

            <div class="grid grid-cols-2 gap-4">
                <div>
                    <label class="block text-sm font-bold text-slate-700 mb-1">Tên công ty</label>
                    <input type="text" id="reg-congty" class="w-full px-4 py-2 border border-slate-200 rounded-xl outline-none" placeholder="Tên công ty thực tập">
                </div>
                <div>
                    <label class="block text-sm font-bold text-slate-700 mb-1">Đợt đăng ký</label>
                    <select id="reg-dot" class="w-full px-4 py-2 border border-slate-200 rounded-xl outline-none font-medium">
                        <option value="Đợt 1 HK1 26-27">Đợt 1 HK1 26-27</option>
                        <option value="Đợt 2 HK1 26-27">Đợt 2 HK1 26-27</option>
                    </select>
                </div>
            </div>

            <div>
                <label class="block text-sm font-bold text-slate-700 mb-1">Giảng viên hướng dẫn (Đã tự lọc theo mảng)</label>
                <select id="reg-gvhd" class="w-full px-4 py-2 border border-slate-200 rounded-xl outline-none">
                    ${getLectOptions()}
                </select>
            </div>
        </div>
    `;

    // Hàm global để cập nhật danh sách GV khi SV gõ lĩnh vực
    window.updateLecturerFilter = function(val) {
        const select = document.getElementById('reg-gvhd');
        if (select) {
            select.innerHTML = getLectOptions(val);
        }
    };

    createModal('modal-register-thesis', 'Form Đăng Ký Hệ Thống', formHtml, () => {
        const type = document.getElementById('reg-type').value;
        const title = document.getElementById('reg-title').value;
        const mang = document.getElementById('reg-mang').value;
        const congty = document.getElementById('reg-congty').value;
        const dot = document.getElementById('reg-dot').value;
        const gvhd = document.getElementById('reg-gvhd').value;

        if (!title) return alert("Vui lòng nhập tên đề tài!");

        window.mockData.TenDetai.push({
            EmailSV: window.currentUser.Email,
            Tendetai: title,
            MangDetai: mang || "Chưa xác định",
            TenCongTy: congty || "N/A",
            DotHK: dot,
            Loaidetai: type,
            Status: (type === "BCTT") ? "Đăng ký BCTT" : "Đăng ký KLTN",
            FlowType: type
        });

        window.mockData.Trangthaidetai.push({
            EmailSV: window.currentUser.Email,
            EmailGV: gvhd,
            Role: "HD",
            Location: "Online",
            End: "No",
            FlowType: type
        });

        window.saveData();
        alert("Đã đăng ký thành công!");
    });
    if (typeof lucide !== 'undefined') lucide.createIcons();
};
