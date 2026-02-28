
let total = document.getElementById("total-count");
let interviewCount = document.getElementById('interview-count');
let rejectCount = document.getElementById('reject-count');
let allcards = document.getElementById('all-cards');
const maincontainer = document.querySelector('main');
const filtersection = document.getElementById('filter-section');

let Interview = [];
let Reject = [];

function calculatecount() {
     const actualCard= allcards.querySelectorAll(".card:not(.no-jobs-section)")
    total.querySelector('span').innerText = actualCard.length;
    interviewCount.querySelector('span').innerText = Interview.length;
    rejectCount.querySelector('span').innerText = Reject.length;
    const availableJobsSpan = document.getElementById('all-jobs');
    if (actualCard.length === 0) {
        allcards.innerHTML = `
            <div class="card bg-base-100 card-xs shadow-sm mt-2 p-[120px] items-center border border-gray-100 no-jobs-section">
                <img class="h-[100px] w-[100px]" src="jobs.png" alt="">
                <p class="font-semibold text-[24px] text-[#002C5C]">No jobs available</p>
                <p class="text-[#64748B]">Check back soon for new job opportunities</p>
            </div>
        `;
    } 

if (availableJobsSpan) {
    if (!allcards.classList.contains('hidden')) {
        availableJobsSpan.innerText = `${actualCard.length} jobs`;
    } else if (!filtersection.classList.contains('hidden')) {
        const currentCount = filtersection.querySelector('img') ? 0 : filtersection.querySelectorAll('.card').length;
        availableJobsSpan.innerText = `${currentCount} of 8 jobs`;
    }
}
}
calculatecount();

function toggleStyle(selectedId) {
 const validIds = ['all', 'interview', 'reject'];
    for(let id of validIds){
        console.log(id);
        
         const element = document.getElementById('t-' + id);
          if (id===selectedId) {
        element.classList.remove('btn-soft');
    } else {
        element.classList.add('btn-soft');
    }} ;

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

    calculatecount();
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
        const applicationBadge = parentnode.querySelector('.aplication');
        applicationBadge.classList.remove('badge-soft', 'badge-error');
        applicationBadge.classList.add('badge-success');
        calculatecount();
    }

    else if (target.classList.contains('buton-reject')) {
        Interview = Interview.filter(item => item.jobs !== jobs);

        if (!Reject.find(item => item.jobs === jobs)) {
            Reject.push({ ...cardinfo, aplication: 'REJECTED' });
        }
        
        parentnode.querySelector('.aplication').innerText = 'REJECTED';
        const applicationBadge = parentnode.querySelector('.aplication');
        applicationBadge.classList.remove('badge-soft', 'badge-info'); 
        applicationBadge.classList.add('badge-error');
        calculatecount();
    }
});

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
                    <span class="aplication badge badge-soft ${status === 'INTERVIEW' ? 'badge-success' : 'badge-error'} py-3 px-4 rounded-md font-semibold">${item.aplication}</span>
                </div>
                <p class="description mt-4 text-gray-600 text-sm">${item.description}</p>
                 <div class="card-actions mt-6 gap-3">
              <button class="buton-interview btn btn-outline btn-success btn-sm px-6">INTERVIEW</button>
              <button class="buton-reject btn btn-outline btn-error btn-sm px-6">REJECTED</button>
              </div>
            `;
            filtersection.appendChild(div);
        });
    }
}