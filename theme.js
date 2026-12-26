const items= document.querySelectorAll('#portfolio-carousel .item');
const popup=document.getElementById('popup');
const popupTitle=document.getElementById('popup-title');


items.forEach(item => {
    item.addEventListener('click', function(e){
        e.preventDefault();
        
        
        document.getElementById('popup-title').innerText = title;

        const titleLink = querySelector('.portfolio-title a');
        const title = titleLink.innerText;
        const targetUrl =titleLink.getAttribute('href');
        
        popupTitle.innerText=title;
        popup.style.display = 'block';


        popup.onclick = function() {
            window.location.href = targetUrl;

        };

    });

    
    
    
    
    
});
