
let total = document.getElementById("total-count");
let interviewCount = document.getElementById('interview-count');
let rejectCount = document.getElementById('reject-count');
let allcards = document.getElementById('all-cards');
const maincontainer = document.querySelector('main');
const filtersection = document.getElementById('filter-section');

let Interview = [];
let Reject = [];

function calculatecount() {
    total.querySelector('span').innerText = allcards.children.length;
    interviewCount.querySelector('span').innerText = Interview.length;
    rejectCount.querySelector('span').innerText = Reject.length;
    const availableJobsSpan = document.querySelector('.flex.justify-between.mt-7 p span');
    if (availableJobsSpan) {
        availableJobsSpan.innerText = `${allcards.children.length} jobs`;
    }
}
calculatecount();

function toggleStyle(selectedId) {
    const buttonIds = ['all', 'interview', 'reject'];
    buttonIds.forEach(id => {
        const btn = document.getElementById(id);
        if (selectedId === id) {
            btn.classList.remove('btn-soft'); 
        } else {
            btn.classList.add('btn-soft'); 
        }
    });

    if (selectedId === 'interview') {
        allcards.classList.add('hidden');
        filtersection.classList.remove('hidden');
        renderData(Interview, 'INTERVIEW');
    } else if (selectedId === 'reject') {
        allcards.classList.add('hidden');
        filtersection.classList.remove('hidden');
        renderData(Reject, 'REJECTED');
    } else {
        allcards.classList.remove('hidden');
        filtersection.classList.add('hidden');
    }
}

maincontainer.addEventListener('click', function (event) {
    const target = event.target;
    const parentnode = target.closest('.card');
    if (!parentnode) return;

    if (target.closest('.btn-circle')) {
        const jobTitle = parentnode.querySelector('.jobs').innerText;
        parentnode.remove(); 
        Interview = Interview.filter(item => item.jobs !== jobTitle);
        Reject = Reject.filter(item => item.jobs !== jobTitle);
        calculatecount();
        return;
    }

    const jobs = parentnode.querySelector('.jobs').innerText;
    const role = parentnode.querySelector('.role').innerText;
    const workflow = parentnode.querySelector('.workflow').innerText;
    const description = parentnode.querySelector('.description').innerText;

    const cardinfo = { jobs, role, workflow, description };

    if (target.classList.contains('buton-interview')) {
        Reject = Reject.filter(item => item.jobs !== jobs);
        
        if (!Interview.find(item => item.jobs === jobs)) {
            Interview.push({ ...cardinfo, aplication: 'INTERVIEW' });
        }
        
        parentnode.querySelector('.aplication').innerText = 'INTERVIEW';
        parentnode.querySelector('.aplication').classList.replace('badge-info', 'badge-info'); // Styling milate
        calculatecount();
    }

    else if (target.classList.contains('buton-reject')) {
        Interview = Interview.filter(item => item.jobs !== jobs);

        if (!Reject.find(item => item.jobs === jobs)) {
            Reject.push({ ...cardinfo, aplication: 'REJECTED' });
        }
        
        parentnode.querySelector('.aplication').innerText = 'REJECTED';
        calculatecount();
    }
});

function renderData(dataList, status) {
    filtersection.innerHTML = '';
    dataList.forEach(item => {
        let div = document.createElement('div');
        div.className = "card w-full bg-base-100 shadow-sm border border-gray-200 p-6 mb-4";
        div.innerHTML = `
            <div class="flex justify-between items-start">
                <div>
                    <h2 class="jobs text-[18px] font-semibold text-[#002C5C]">${item.jobs}</h2>
                    <p class="role text-gray-500">${item.role}</p>
                    <div class="workflow flex gap-2 text-sm text-gray-400 mt-2">${item.workflow}</div>
                </div>
                <button class="btn btn-circle btn-ghost text-error">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                        <path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                    </svg>
                </button>
            </div>
            <div class="mt-4">
                <span class="aplication badge badge-soft ${status === 'INTERVIEW' ? 'badge-info' : 'badge-error'} py-3 px-4 rounded-md font-semibold">${item.aplication}</span>
            </div>
            <p class="description mt-4 text-gray-600 text-sm">${item.description}</p>
        `;
        filtersection.appendChild(div);
    });
}


function renderData(dataList, status) {
    filtersection.innerHTML = '';

    if (dataList.length === 0) {
        filtersection.innerHTML = `
            <div class="card bg-base-100 card-xs shadow-sm mt-2 p-[120px] items-center border border-gray-100">
                <img class="h-[100px] w-[100px]" src="jobs.png" alt="">
                <p class="font-semibold text-[24px] text-[#002C5C]">No jobs available</p>
                <p class="text-[#64748B]">Check back soon for new job opportunities</p>
            </div>
        `;
    } 

    else {
        dataList.forEach(item => {
            let div = document.createElement('div');
            div.className = "card w-full bg-base-100 shadow-sm border border-gray-200 p-6 mb-4";
            div.innerHTML = `
                <div class="flex justify-between items-start">
                    <div>
                        <h2 class="jobs text-[18px] font-semibold text-[#002C5C]">${item.jobs}</h2>
                        <p class="role text-gray-500">${item.role}</p>
                        <div class="workflow flex gap-2 text-sm text-gray-400 mt-2">${item.workflow}</div>
                    </div>
                </div>
                <div class="mt-4">
                    <span class="aplication badge badge-soft ${status === 'INTERVIEW' ? 'badge-info' : 'badge-error'} py-3 px-4 rounded-md font-semibold">${item.aplication}</span>
                </div>
                <p class="description mt-4 text-gray-600 text-sm">${item.description}</p>
            `;
            filtersection.appendChild(div);
        });
    }
}