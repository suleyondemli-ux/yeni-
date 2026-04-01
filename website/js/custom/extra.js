window.addEventListener("DOMContentLoaded",event=>{
    var navbarMobile=function(){
        const nCollapsible=document.body.querySelector("#mainNavbar");
    if(!nCollapsible){
        return;

    }
    if(window.screenY === 0){
        nCollapsible.classList.add("navbar.mobile");
        
    }else{
        nCollapsible.classList.add("navbar-mobile");
    
    };
    navbarMobile();
    document.addEventListener("scroll",navbarMobile);
    conts myNavbar=documents.body.querySelector("mainNavbar");
    if(myNavbar){
        new bootstrap.ScrollSpy(document body,{
            target:"#mainNavbar",
            offset:74
        });
    }
    });
