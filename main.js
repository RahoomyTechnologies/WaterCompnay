const SPLASHSCREEN=()=>{

    let body=document.querySelector("body");

    body.innerHTML=`

        <img class="LoaderLogo" src="./Assets/logo.png"/>

        <p class="Slogon">Believe In Your Self.</p>
    
    `;

    setTimeout(() => {

        HOMEPAGE();
        
    }, 500);

}

const HOMEPAGE=()=>{

    let body=document.querySelector("body");

    body.innerHTML=`

        <img class="MainLogo" src="./Assets/logo.png"/>

        <header>

            <img class="LogoImage" src="./Assets/logo.png"/>

            <h1 class="LeftText" id="CompanyName" >Rahoomy</h1>

            <img class="MenuImage" src="./Assets/menu.png"/>

        </header>

        <div class="MainHolderDiv">

            <p class="Slogon">Believe In Your Self.</p>

            <h1 class="AboutUs">About Us!</h1>
            
            <p class="ShortDescription">Rahoomy is the Official Distributor of <b class="SpecialName">HillBrook Water </b> in Eastern Ugandan.</p>

        </div>
    
    `;

}

SPLASHSCREEN();