



//active tab button section
let activeTabBtn = "All";

//machine function
function refreshSite() {
    const jobCards = document.querySelectorAll('.job-card');
    const emptyCard = document.getElementById('empty-card');
    
    let interCount = 0;
    let rejectCount = 0;
    let activeCard = 0;

    jobCards.forEach(function(jCard) {
        const stateTog = jCard.querySelector('.not-applied').innerText.trim();

        if (stateTog === "INTERVIEW") interCount++;
        if (stateTog === "REJECTED") rejectCount++;

        //active tab card to show
        if (activeTabBtn === "All" || stateTog === activeTabBtn) {
            jCard.style.display = "block";
            activeCard++;
        } else {
            jCard.style.display = "none";
        }
    });

    document.getElementById('all-count').innerText = jobCards.length;
    document.getElementById('interview-count').innerText = interCount;
    document.getElementById('rejected-count').innerText = rejectCount;
    document.getElementById('total-count').innerText = activeCard + " jobs";

    //if no card then empty card
    if (activeCard === 0) {
        emptyCard.style.display = "block";
    } else {
        emptyCard.style.display = "none";
    }
}


function buttonWiz() {
    const jobCards = document.querySelectorAll('.job-card');

    jobCards.forEach(function(card) {
        const notBtn = card.querySelector('.not-applied');
        const interBtn = card.querySelector('.inter-btn');
        const rejectBtn = card.querySelector('.reject-btn');
        const deleteBtn = card.querySelector('.delete-btn');

        //status btn text replace
        if (interBtn) {
            interBtn.onclick = function() {
                notBtn.innerText = "INTERVIEW";
                refreshSite();
            };
        }

        if (rejectBtn) {
            rejectBtn.onclick = function() {
                notBtn.innerText = "REJECTED";
                refreshSite();
            };
        }

        //delete btn remove card
        const deleteBtnAction = card.querySelector('.delete-btn'); 
        if (deleteBtnAction) {
            deleteBtnAction.onclick = function() {
                card.remove(); 
                refreshSite(); 
            };
        }
    });
}

const tabs = document.querySelectorAll('.stat-tog');

tabs.forEach(function(tab) {
    tab.onclick = function() {
        activeTabBtn = tab.getAttribute('data-filter');

        tabs.forEach(function(t) {
            t.classList.remove('bg-blue-600'); 
            t.classList.add('bg-white'); 
        });

        tab.classList.remove('bg-white');
        tab.classList.add('bg-blue-600');

        refreshSite();
    };
});

buttonWiz();
refreshSite();
