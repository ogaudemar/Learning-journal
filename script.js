document.getElementById("headliner").addEventListener('click', function(){
    window.location.href = "/article.html";
})

document.getElementById("view-more").addEventListener('click', function(){
    document.getElementById("more-4").classList.toggle('hidden')
    document.getElementById("more-5").classList.toggle('hidden')
    document.getElementById("more-6").classList.toggle('hidden')
    document.getElementById("view-more").style.display = 'none'
})