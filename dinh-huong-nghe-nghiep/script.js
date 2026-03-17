// Show/Hide Sections
function showSection(sectionId) {
    const sections = document.querySelectorAll('.content-section');
    const buttons = document.querySelectorAll('.nav-btn');

    sections.forEach(section => {
        section.classList.remove('active');
    });

    buttons.forEach(button => {
        button.classList.remove('active');
    });

    document.getElementById(sectionId).classList.add('active');
    event.target.classList.add('active');

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Form Submission
function submitQuestion(event) {
    event.preventDefault();

    const name = document.getElementById('name').value || 'Học sinh';
    const email = document.getElementById('email').value;
    const interests = document.getElementById('interests').value;
    const question = document.getElementById('question').value;
    const strength = document.getElementById('strength').value;

    if (!email || !interests) {
        alert('Vui lòng điền đầy đủ email hoặc số điện thoại và lĩnh vực quan tâm.');
        return;
    }

    const formData = {
        name: name,
        email: email,
        interests: interests,
        question: question,
        strength: strength,
        timestamp: new Date().toLocaleString('vi-VN')
    };

    console.log('Câu hỏi được gửi:', formData);

    alert('✅ Cảm ơn bạn! Câu hỏi định hướng của bạn đã được ghi nhận.\n\nTư vấn viên sẽ liên hệ với bạn để trao đổi chi tiết trong vòng 24-48 giờ.\n\nHotline: 1900-3000');

    event.target.reset();
}

document.addEventListener('DOMContentLoaded', function() {
    const userAgent = navigator.userAgent;
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent);

    if (isMobile) {
        document.body.style.fontSize = '16px';
    }
});