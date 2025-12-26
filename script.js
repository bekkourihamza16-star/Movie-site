// تفعيل أزرار التشغيل
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function() {
        const buttonType = this.classList[1]; // btn-watch, btn-download, etc.
        
        if (buttonType === 'btn-watch') {
            alert('🎬 جاري تشغيل الفيلم...\nسيتم تحويلك إلى مشغل الفيديو.');
        } else if (buttonType === 'btn-download') {
            alert('📥 جاري تحميل الفيلم...\nالرجاء الانتظار.');
        } else if (buttonType === 'btn-trailer') {
            alert('🎥 جاري تشغيل الإعلان التشويقي...');
        }
    });
});

// تفعيل مربع البحث
const searchInput = document.querySelector('.search-input');
searchInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        const searchTerm = this.value.trim();
        if (searchTerm) {
            alert(`🔍 جاري البحث عن: "${searchTerm}"`);
            this.value = ''; // مسح مربع البحث
        }
    }
});

// إضافة تأثير للبطاقات عند المرور
const movieCards = document.querySelectorAll('.movie-card');
movieCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// تفعيل النقر على البطاقات
movieCards.forEach(card => {
    card.addEventListener('click', function() {
        const movieTitle = this.querySelector('h3').textContent;
        alert(`🎞️ سينتقل بك إلى صفحة فيلم: ${movieTitle}`);
    });
});

// إضافة تأثيرات للصور عند التحميل
window.addEventListener('load', function() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.5s ease';
        
        // محاكاة تحميل الصورة
        setTimeout(() => {
            img.style.opacity = '1';
        }, 300);
    });
});