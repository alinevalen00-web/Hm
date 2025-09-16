document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('contactName').value;
            const email = document.getElementById('contactEmail').value;
            const message = document.getElementById('contactMessage').value;

            if (name && email && message) {
                console.log('Nama:', name);
                console.log('Email:', email);
                console.log('Pesan:', message);
                
                alert('Pesan Anda berhasil dikirim! Kami akan segera menghubungi Anda.');
                
                contactForm.reset();
            } else {
                alert('Mohon lengkapi semua bidang formulir.');
            }
        });
    }

    // Anda bisa menambahkan JavaScript lainnya di sini
    // misalnya untuk efek scroll atau slider jika diinginkan.
});