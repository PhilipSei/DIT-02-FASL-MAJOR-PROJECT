// Mobile nav toggle
document.addEventListener('DOMContentLoaded', function(){
    const toggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    if(toggle) {
        toggle.addEventListener('click', function(){
            navLinks.classList.toggle('show');
        });
    }

    // Dropdown
    const dropdowns = document.querySelectorAll('.dropdown');
    dropdowns.forEach(dd => {
        const btn = dd.querySelector('.dropdown-btn');
        const content = dd.querySelector('.dropdown-content');
        btn.addEventListener('click', function(e){
            e.stopPropagation();
            content.style.display = content.style.display === 'block' ? 'none' : 'block';
        });
    });
    document.addEventListener('click', function(){ 
        document.querySelectorAll('.dropdown-content').forEach(c => c.style.display = 'none');
    });

    // Simple slider
    let index = 0;
    const slides = document.querySelector('.slides');
    const total = document.querySelectorAll('.slide').length;
    document.getElementById('next').addEventListener('click', function(){
        index = (index+1) % total;
        slides.style.transform = `translateX(-${index*100}%)`;
    });
    document.getElementById('prev').addEventListener('click', function(){
        index = (index-1 + total) % total;
        slides.style.transform = `translateX(-${index*100}%)`;
    });

    // Contact form fake submit
    const form = document.querySelector('form');
    if(form){
        form.addEventListener('submit', function(e){
            e.preventDefault();
            alert('Thank you! Your message was sent (demo).');
            form.reset();
        });
    }
});