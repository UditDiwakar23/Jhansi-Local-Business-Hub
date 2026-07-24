// ================================
// Search Businesses
// ================================

const searchBox = document.getElementById("searchBox");

if (searchBox) {

    searchBox.addEventListener("keyup", function () {

        let value = this.value.toLowerCase();

        let businesses = document.querySelectorAll(".business");

        businesses.forEach(function (business) {

            let text = business.textContent.toLowerCase();

            if (text.includes(value)) {

                business.style.display = "";

            } else {

                business.style.display = "none";

            }

        });

    });

}

// ================================
// Back To Top Button
// ================================

let topBtn = document.getElementById("topBtn");

if (topBtn) {

window.onscroll = function () {

if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {

topBtn.style.display = "block";

} else {

topBtn.style.display = "none";

}

};

topBtn.onclick = function () {

window.scrollTo({

top: 0,

behavior: "smooth"

});

};

}