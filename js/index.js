// <=========Global==========>

var NameSiteInput = document.getElementById("name-site")
var WebsiteSiteInput = document.getElementById("Websitesite")

var SiteList = []

var ErrorMsg = document.getElementById("ErrorMsg")
var CloseBtn = document.getElementById("closeBtn")

// <=========Global==========>


// <=======شرط==========>

if( localStorage.getItem( "NameSite" ) !== null ){
    SiteList = JSON.parse(localStorage.getItem( "NameSite" ));
    displaysite();
}




// <====add site======>

function addsite() {

    if( NameCorrect() &&  UrlCorrect()){
        var site ={
        name : NameSiteInput.value,
        website :WebsiteSiteInput.value,
    } 

    SiteList.push(site)

    localStorage.setItem(  "NameSite"  ,  JSON.stringify(SiteList) )

    displaysite()


// <====clear===>

    clear()
    }
    else{
        ErrorMsg.classList.remove("d-none")
    }
}

// ====================================

// <===clear form =====>

function clear(){
    NameSiteInput.value = "";
    WebsiteSiteInput.value = "";
}

// ====================================

// <====علشان اعرض===========>

function displaysite(){
    cartona = "";

    for(var i = 0 ; i < SiteList.length ; i++ ){

        cartona += `
                    <tr>
                        <th scope="row">${i+1}</th>
                        <td>${SiteList[i].name}</td>
                        <td>
                            <button onclick="visitSite('${SiteList[i].website}')" type="button" class="btn btn-vist">
                                <i class="fa-solid fa-eye pe-2"></i>
                                Visit
                            </button>
                        </td>
                        <td>
                            <button onclick="DeleteSite(${i})" type="button" class="btn btn-delete ">
                                <i class="fa-solid fa-trash-can"></i>
                                Delete
                            </button>
                        </td>
                    </tr>
        `
    }
    document.getElementById("SiteList").innerHTML=cartona;
}

// ====================================

// <====علشان احذف===========>

function DeleteSite( index ){
    
    SiteList.splice( index , 1);

    localStorage.setItem(  "NameSite"  ,  JSON.stringify(SiteList) )
    
    displaysite()
}

// ====================================

// <====علشان ازور===========>

function visitSite(url) {

    var urlregex = /https?:\/\/(www\.)?[a-zA-Z0-9\-._~:/?#[\]@!$&'()*+,;=%]+/;
    
    if (urlregex.test(url)) {
        url = 'https://' + url;
    }

    window.open(url);

}

// ====================================

// <========تحقق صح ولا غلط  Name========>

function NameCorrect(){
    var value = NameSiteInput.value.trim();
    var NameRegex =/^[A-Za-z0-9 ]{3,}$/;
    
    if (NameRegex.test(value)) {
        NameSiteInput.classList.add("is-valid");
        NameSiteInput.classList.remove("is-invalid");

        return true
    } else {
        NameSiteInput.classList.add("is-invalid");
        NameSiteInput.classList.remove("is-valid");

        return false
    }
}

// ====================================

// <======== تحقق صح ولا غلط URL ========>

function UrlCorrect(){
    var value = WebsiteSiteInput.value.trim();
    var urlregex = /^https?:\/\/(www\.)?[a-zA-Z0-9\-]+\.[a-z]{2,}$/;

    if (urlregex.test(value)) {
        WebsiteSiteInput.classList.add("is-valid");
        WebsiteSiteInput.classList.remove("is-invalid");

        return true
    } else {
        WebsiteSiteInput.classList.add("is-invalid");
        WebsiteSiteInput.classList.remove("is-valid");

        return false
    }
}

// ====================================


// <===== colse ErrorMsg =====>
CloseBtn.addEventListener("click", function () {
    document.getElementById("ErrorMsg").classList.add("d-none");
});












































