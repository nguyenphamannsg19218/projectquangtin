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
    const situation = document.getElementById('situation').value;

    if (!email || !situation) {
        alert('Vui lòng điền đầy đủ thông tin liên hệ và nội dung câu hỏi.');
        return;
    }

    // Simulate form submission
    const formData = {
        name: name,
        email: email,
        situation: situation,
        timestamp: new Date().toLocaleString('vi-VN')
    };

    console.log('Câu hỏi được gửi:', formData);

    // Show success message
    alert('✅ Cảm ơn bạn! Câu hỏi của bạn đã được ghi nhận.\n\nChúng tôi sẽ liên hệ với bạn trong vòng 24-48 giờ.\n\nHotline: 1900-1234');

    // Reset form
    event.target.reset();
}

// Mobile menu smooth scroll
document.addEventListener('DOMContentLoaded', function() {
    const userAgent = navigator.userAgent;
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent);

    if (isMobile) {
        document.body.style.fontSize = '16px'; // Prevent zoom on input focus iOS
    }
});
