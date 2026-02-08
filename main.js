
document.addEventListener('DOMContentLoaded', () => {
    const container = document.querySelector('.background-squares');
    const numSquares = 100;

    const div1 = document.querySelector('.div1');
    const div2 = document.querySelector('.div2');
    const div1Rect = div1.getBoundingClientRect();
    const div2Rect = div2.getBoundingClientRect();

    for (let i = 0; i < numSquares; i++) {
        const square = document.createElement('div');
        square.classList.add('square', 'animate');

        const size = Math.random() * 60 + 10;
        square.style.width = `${size}px`;
        square.style.height = `${size}px`;

        const margin = 20; // المسافة من حواف الصفحة
        const maxWidth = window.innerWidth - size - margin;
        const maxHeight = window.innerHeight - size - margin;

        let x, y;

        // loop للتأكد أن المربع بعيد عن div1 و div2
        do {
            x = Math.random() * maxWidth + margin;
            y = Math.random() * maxHeight + margin;
        } while (
            (x + size > div1Rect.left && x < div1Rect.right && y + size > div1Rect.top && y < div1Rect.bottom) ||
            (x + size > div2Rect.left && x < div2Rect.right && y + size > div2Rect.top && y < div2Rect.bottom)
        );

        square.style.left = `${x}px`;
        square.style.top = `${y}px`;

        // مدة الحركة عشوائية
        square.style.animationDuration = `${Math.random() * 5 + 3}s`;
        square.style.animationDelay = `${Math.random() * 5}s`;

        container.appendChild(square);
    }
});

