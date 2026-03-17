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
    const category = document.getElementById('category').value;
    const situation = document.getElementById('situation').value;

    if (!email || !category || !situation) {
        alert('Vui lòng điền đầy đủ thông tin liên hệ, lĩnh vực và nội dung câu hỏi.');
        return;
    }

    const formData = {
        name: name,
        email: email,
        category: category,
        situation: situation,
        timestamp: new Date().toLocaleString('vi-VN')
    };

    console.log('Câu hỏi được gửi:', formData);

    alert('✅ Cảm ơn bạn! Câu hỏi của bạn đã được ghi nhận.\n\nĐội tư vấn viên sẽ liên hệ với bạn trong vòng 24-48 giờ.\n\nHotline: 111');

    event.target.reset();
}

document.addEventListener('DOMContentLoaded', function() {
    const userAgent = navigator.userAgent;
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent);

    if (isMobile) {
        document.body.style.fontSize = '16px';
    }
});