document.addEventListener('DOMContentLoaded', () => {
    const container = document.querySelector('.background-squares');
    const numSquares = 50;
    const form = document.querySelector('.form');
    const formRect = form.getBoundingClientRect();
    const safeMargin = 50; // منطقة أمان إضافية حول الفورم

    for (let i = 0; i < numSquares; i++) {
        const square = document.createElement('div');
        square.classList.add('square');

        const size = Math.random() * 60 + 10;
        square.style.width = `${size}px`;
        square.style.height = `${size}px`;

        const margin = 20;
        const maxWidth = window.innerWidth - size - margin;
        const maxHeight = window.innerHeight - size - margin;

        let x, y;
        // تأكد المربع بعيد عن الفورم + منطقة الأمان
        do {
            x = Math.random() * maxWidth + margin;
            y = Math.random() * maxHeight + margin;
        } while (
            x + size > formRect.left - safeMargin && x < formRect.right + safeMargin &&
            y + size > formRect.top - safeMargin && y < formRect.bottom + safeMargin
        );

        square.style.left = `${x}px`;
        square.style.top = `${y}px`;

        container.appendChild(square);

        // حركة المربع بشكل سلس
        const speedX = (Math.random() - 0.5) * 0.3; // سرعة صغيرة
        const speedY = (Math.random() - 0.5) * 0.3;

        function animate() {
            let currentX = parseFloat(square.style.left);
            let currentY = parseFloat(square.style.top);

            currentX += speedX;
            currentY += speedY;

            // ارتداد عند حدود الشاشة
            if (currentX <= 0 || currentX >= window.innerWidth - size) square.style.left = `${currentX - speedX}px`;
            else square.style.left = `${currentX}px`;

            if (currentY <= 0 || currentY >= window.innerHeight - size) square.style.top = `${currentY - speedY}px`;
            else square.style.top = `${currentY}px`;

            // تحقق مرة أخرى من منطقة الأمان حول الفورم
            if (
                currentX + size > formRect.left - safeMargin && currentX < formRect.right + safeMargin &&
                currentY + size > formRect.top - safeMargin && currentY < formRect.bottom + safeMargin
            ) {
                // إذا دخل المربع منطقة الفورم، ارجعه للخارج
                currentX = (currentX < formRect.left) ? currentX : formRect.right + safeMargin;
                currentY = (currentY < formRect.top) ? currentY : formRect.bottom + safeMargin;
                square.style.left = `${currentX}px`;
                square.style.top = `${currentY}px`;
            }

            requestAnimationFrame(animate);
        }

        animate();
    }
});
const users = JSON.parse(localStorage.getItem('users')) || [];

function login() {
    const email = document.getElementById('email').value.trim().toLowerCase();
    const password = document.getElementById('password').value.trim();

    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        sessionStorage.setItem('role', user.role);
        sessionStorage.setItem('fullname', user.fullname);
        window.location.href = "jobs.html";
    } else {
        alert("البريد أو كلمة المرور خاطئة");
    }
}


