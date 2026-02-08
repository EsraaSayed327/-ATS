document.addEventListener('DOMContentLoaded', () => {
    const container = document.querySelector('.background-squares');
    if (!container) return;

    const numSquares = 50;

    // جلب كل العناصر اللي عايزين نمنع المربعات تظهر عليها
    const protectedElements = document.querySelectorAll('header, section, footer');

    for (let i = 0; i < numSquares; i++) {
        const square = document.createElement('div');
        square.classList.add('square', 'animate');

        const size = Math.random() * 50 + 10;
        square.style.width = `${size}px`;
        square.style.height = `${size}px`;

        let x, y;
        let safe = false;

        while (!safe) {
            x = Math.random() * window.innerWidth;
            y = Math.random() * window.innerHeight;

            safe = true;

            // التأكد أن المربع لا يتداخل مع أي عنصر محتوى
            protectedElements.forEach(el => {
                const rect = el.getBoundingClientRect();
                if (x + size > rect.left &&
                    x < rect.right &&
                    y + size > rect.top &&
                    y < rect.bottom) {
                    safe = false;
                }
            });
        }

        square.style.left = `${x}px`;
        square.style.top = `${y}px`;

        square.style.animationDuration = `${Math.random() * 5 + 3}s`;
        square.style.animationDelay = `${Math.random() * 5}s`;

        container.appendChild(square);
    }
});

