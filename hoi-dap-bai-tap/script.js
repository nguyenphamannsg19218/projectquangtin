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
    const subject = document.getElementById('subject').value;
    const question = document.getElementById('question').value;
    const attempts = document.getElementById('attempts').value;
    const difficulty = document.getElementById('difficulty').value;

    if (!email || !subject || !question || !difficulty) {
        alert('Vui lòng điền đầy đủ thông tin và câu hỏi bài tập.');
        return;
    }

    const formData = {
        name: name,
        email: email,
        subject: subject,
        question: question,
        attempts: attempts,
        difficulty: difficulty,
        timestamp: new Date().toLocaleString('vi-VN')
    };

    console.log('Câu hỏi được gửi:', formData);

    alert('✅ Cảm ơn bạn! Câu hỏi của bạn đã được ghi nhận.\n\nChúng tôi sẽ phân tích bài tập và gửi hướng dẫn từng bước trong vòng 12-24 giờ.\n\nEmail: support@learnhelp.vn');

    event.target.reset();
}

document.addEventListener('DOMContentLoaded', function() {
    const userAgent = navigator.userAgent;
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent);

    if (isMobile) {
        document.body.style.fontSize = '16px';
    }
});