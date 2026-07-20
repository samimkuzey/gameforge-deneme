const searchInput = document.querySelector(".search");

const cards = document.querySelectorAll(".card");

const discoverButton =
    document.querySelector("#discoverButton");

const epicSurvivalCard =
    document.querySelector("#epicSurvivalCard");


// ARAMA SİSTEMİ

searchInput.addEventListener(
    "keyup",
    function() {

        const searchText =
            searchInput.value.toLowerCase();

        cards.forEach(
            function(card) {

                const cardText =
                    card.innerText.toLowerCase();

                if (
                    cardText.includes(searchText)
                ) {

                    card.style.display =
                        "block";

                } else {

                    card.style.display =
                        "none";

                }

            }
        );

    }
);


// PROJELERİ KEŞFET BUTONU

discoverButton.addEventListener(
    "click",
    function() {

        document
            .querySelector(".projects")
            .scrollIntoView({
                behavior: "smooth"
            });

    }
);


// EPIC SURVIVAL KARTINA TIKLAMA

epicSurvivalCard.addEventListener(
    "click",
    function() {

        window.location.href =
            "project.html";

    }
);