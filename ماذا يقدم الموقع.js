document.addEventListener('DOMContentLoaded', () => {
    const container = document.querySelector('.background-squares');
    if (!container) return;

    const numSquares = 30; // عدد المربعات
    const safeMarginX = 300; // مسافة أفقية بعيدة عن محتوى الوسط
    const safeMarginY = 200; // مسافة رأسية بعيدة عن محتوى الوسط

    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;

    for (let i = 0; i < numSquares; i++) {
        const square = document.createElement('div');
        square.classList.add('square', 'animate');

        let x, y;

        // توليد مواقع على الأطراف فقط
        if (Math.random() > 0.5) {
            // أطراف أفقية (يمين أو يسار)
            x = Math.random() < 0.5 ? Math.random() * safeMarginX : screenWidth - Math.random() * safeMarginX;
            y = Math.random() * screenHeight;
        } else {
            // أطراف رأسية (أعلى أو أسفل)
            x = Math.random() * screenWidth;
            y = Math.random() < 0.5 ? Math.random() * safeMarginY : screenHeight - Math.random() * safeMarginY;
        }

        square.style.left = x + 'px';
        square.style.top = y + 'px';

        // حجم عشوائي للمربعات
        const size = 15 + Math.random() * 25;
        square.style.width = size + 'px';
        square.style.height = size + 'px';

        // مدة مختلفة لكل مربع
        square.style.animationDuration = 3 + Math.random() * 3 + 's';

        container.appendChild(square);
    }
});
