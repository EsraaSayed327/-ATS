

document.addEventListener('DOMContentLoaded', () => {
    const container = document.querySelector('.background-squares');
    const numSquares = 50;
    const form = document.querySelector('.form');
    const heading = document.querySelector('h1');
    const logo = document.querySelector('.img');

    // منطقة أمان حول الفورم والعنوان والشعار
    const safeMargin = 60;

    // نأخذ إحداثيات كل عنصر
    function getSafeZones() {
        return [
            form.getBoundingClientRect(),
            heading.getBoundingClientRect(),
            logo.getBoundingClientRect()
        ];
    }

    for (let i = 0; i < numSquares; i++) {
        const square = document.createElement('div');
        square.classList.add('square');
        const size = Math.random() * 60 + 10;
        square.style.width = `${size}px`;
        square.style.height = `${size}px`;

        let x, y;

        // وضع المربع بعيد عن جميع العناصر
        function placeSquare() {
            const zones = getSafeZones();
            let safe;
            do {
                x = Math.random() * (window.innerWidth - size - 20) + 10;
                y = Math.random() * (window.innerHeight - size - 20) + 10;
                safe = true;
                for (let zone of zones) {
                    if (
                        x + size > zone.left - safeMargin &&
                        x < zone.right + safeMargin &&
                        y + size > zone.top - safeMargin &&
                        y < zone.bottom + safeMargin
                    ) {
                        safe = false;
                        break;
                    }
                }
            } while (!safe);
        }

        placeSquare();

        square.style.left = `${x}px`;
        square.style.top = `${y}px`;
        container.appendChild(square);

        // سرعة الحركة عشوائية
        let speedX = (Math.random() - 0.5) * 0.3;
        let speedY = (Math.random() - 0.5) * 0.3;

        function animate() {
            x += speedX;
            y += speedY;

            // ارتداد عند حواف الشاشة
            if (x <= 0 || x >= window.innerWidth - size) speedX = -speedX;
            if (y <= 0 || y >= window.innerHeight - size) speedY = -speedY;

            // تحقق من منطقة الأمان عند كل إطار
            const zones = getSafeZones();
            for (let zone of zones) {
                if (
                    x + size > zone.left - safeMargin &&
                    x < zone.right + safeMargin &&
                    y + size > zone.top - safeMargin &&
                    y < zone.bottom + safeMargin
                ) {
                    // ارجع المربع للخارج بسرعة عكسية
                    speedX = -speedX;
                    speedY = -speedY;
                    x += speedX * 2;
                    y += speedY * 2;
                }
            }

            square.style.left = `${x}px`;
            square.style.top = `${y}px`;

            requestAnimationFrame(animate);
        }

        animate();
    }
});

let users = JSON.parse(localStorage.getItem('users')) || [];

function signup() {
    const fullname = document.getElementById('fullname').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const confirmPassword = document.getElementById('confirmPassword').value.trim();

    if (!fullname || !email || !password || !confirmPassword) {
        alert("يرجى ملء جميع الحقول");
        return;
    }

    if (password !== confirmPassword) {
        alert("كلمة المرور وتأكيدها غير متطابقين");
        return;
    }

    const existingUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existingUser) {
        alert("هذا البريد مسجل بالفعل");
        return;
    }

    const newUser = { fullname, email: email.toLowerCase(), password, role: "user" }; // تخزين البريد بالحروف الصغيرة
    users.push(newUser);

    localStorage.setItem('users', JSON.stringify(users)); // حفظ في LocalStorage

    alert("تم إنشاء الحساب بنجاح! يمكنك الآن تسجيل الدخول");
    window.location.href = "index3.html";
}
