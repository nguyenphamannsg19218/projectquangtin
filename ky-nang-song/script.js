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
    const skillarea = document.getElementById('skillarea').value;
    const situation = document.getElementById('situation').value;
    const attempted = document.getElementById('attempted').value;

    if (!email || !skillarea || !situation) {
        alert('Vui lòng điền đầy đủ thông tin liên hệ, kỹ năng và tình huống.');
        return;
    }

    const formData = {
        name: name,
        email: email,
        skillarea: skillarea,
        situation: situation,
        attempted: attempted,
        timestamp: new Date().toLocaleString('vi-VN')
    };

    console.log('Câu hỏi được gửi:', formData);

    alert('✅ Cảm ơn bạn! Câu hỏi về kỹ năng sống của bạn đã được ghi nhận.\n\nChúng tôi sẽ cung cấp chương trình rèn luyện cụ thể trong vòng 24-48 giờ.\n\nHotline: 1900-4000');

    event.target.reset();
}

document.addEventListener('DOMContentLoaded', function() {
    const userAgent = navigator.userAgent;
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent);

    if (isMobile) {
        document.body.style.fontSize = '16px';
    }
});