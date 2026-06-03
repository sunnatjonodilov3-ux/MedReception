// Navbat uchun test ma'lumotlari
const queueData = [
    { id: 'A12', name: 'Aliyev Vali', doctor: 'Kardiolog', time: '10:00', status: 'qabulda', statusText: 'Qabulda' },
    { id: 'B04', name: 'Karimova Nargiza', doctor: 'Nevrolog', time: '10:15', status: 'kutmoqda', statusText: 'Kutmoqda' },
    { id: 'C08', name: 'Toshmatov Gani', doctor: 'Xirurg', time: '09:30', status: 'tulov', statusText: 'To\'lov kerak' },
    { id: 'A11', name: 'Umarov Sanjar', doctor: 'Kardiolog', time: '09:00', status: 'tugadi', statusText: 'Tugadi' }
];

// 1. Menyulararo harakatlanish (Navigation)
const navButtons = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.section');

navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        // Barcha faol sinflarni olib tashlash
        navButtons.forEach(b => b.classList.remove('active'));
        sections.forEach(s => s.classList.remove('active'));
        
        // Bosilgan menyuni faollashtirish
        btn.classList.add('active');
        const targetId = btn.getAttribute('data-target');
        document.getElementById(targetId).classList.add('active');
    });
});

// 2. Navbat ma'lumotlarini ekranga chiqarish (Render Queue)
function renderQueue() {
    const liveQueue = document.getElementById('liveQueue');
    const queueTableBody = document.getElementById('queueTableBody');
    
    liveQueue.innerHTML = '';
    queueTableBody.innerHTML = '';

    queueData.forEach(item => {
        // Dashboard dagi jonli navbat uchun
        const queueItem = document.createElement('div');
        queueItem.style.padding = '10px 0';
        queueItem.style.borderBottom = '1px solid #eee';
        queueItem.innerHTML = `
            <strong>${item.id}</strong> - ${item.name} 
            <span class="badge ${item.status}" style="float: right;">${item.statusText}</span>
        `;
        liveQueue.appendChild(queueItem);

        // To'liq navbat jadvali uchun
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><strong>${item.id}</strong></td>
            <td>${item.name}</td>
            <td>${item.doctor}</td>
            <td>${item.time}</td>
            <td><span class="badge ${item.status}">${item.statusText}</span></td>
        `;
        queueTableBody.appendChild(tr);
    });
}

// 3. Modal oyna (HTML5 Dialog API bilan ishlash)
const modal = document.getElementById('patientModal');
const addPatientBtn = document.getElementById('addPatientBtn');
const closeModalBtn = document.getElementById('closeModalBtn');
const patientForm = document.getElementById('patientForm');

addPatientBtn.addEventListener('click', () => {
    modal.showModal(); // Modalni ochish
});

closeModalBtn.addEventListener('click', () => {
    modal.close(); // Modalni yopish
});

patientForm.addEventListener('submit', (e) => {
    // Form ma'lumotlarini saqlash logikasi shu yerda bo'ladi
    showToast("Yangi bemor ro'yxatga olindi va profil ochildi!");
});

// 4. Toast xabarnomasini ko'rsatish
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    
    // Hujjatda ko'rsatilganidek 2.4 soniyadan so'ng yopiladi
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2400);
}

// Dastur ishga tushganda funksiyalarni chaqirish
document.addEventListener('DOMContentLoaded', () => {
    renderQueue();
});