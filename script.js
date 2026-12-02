const defaultLinks = [
    {
        name: 'MyStrengthBook',
        url: 'https://mystrengthbook.com/',
        category: 'training'
    },
    {
        name: 'Google Sheets',
        url: 'https://sheets.google.com',
        category: 'spreadsheets'
    },
    {
        name: 'USAPL Database',
        url: 'https://usapl.liftingdatabase.com/',
        category: 'websites'
    },
    {
        name: 'Open Powerlifting',
        url: 'https://www.openpowerlifting.org/',
        category: 'websites'
    },
    {
        name: 'USA Powerlifting',
        url: 'https://www.usapowerlifting.com',
        category: 'websites'
    },
    {
        name: 'LiftingCast',
        url: 'https://liftingcast.com/',
        category: 'websites'
    },
    {
        name: 'USAPL Registration',
        url: 'https://register.usapowerlifting.com/',
        category: 'websites'
    },
    {
        name: 'USAPL Calendar',
        url: 'https://www.usapowerlifting.com/events',
        category: 'websites'
    },
];

const icons = {
    training: 'fa-dumbbell',
    spreadsheets: 'fa-table',
    websites: 'fa-globe'
};

let links = JSON.parse(localStorage.getItem('links')) || defaultLinks;

function renderLinks() {
    document.querySelectorAll('.link-row').forEach((row) => {
        row.replaceChildren();
    });

    links.forEach((link, index) => {
        const row = document.querySelector(`.link-row[data-category="${link.category}"]`);

        const card = document.createElement('a');
        card.href = link.url;
        card.className = 'link-card';
        card.target = '_blank';
        card.rel = 'noopener noreferrer';

        const icon = document.createElement('i');
        icon.className = `fa-solid ${icons[link.category]}`;
        icon.setAttribute('aria-hidden', 'true');

        const item = document.createElement('div');
        item.className = 'link-item';

        const deleteButton = document.createElement('button');
        deleteButton.className = 'delete-link';
        deleteButton.setAttribute('aria-label', `Delete ${link.name}`);
        deleteButton.innerHTML = '<i class="fa-solid fa-xmark" aria-hidden="true"></i>';

        deleteButton.addEventListener('click', () => {
            if (confirm(`Delete "${link.name}"?`)) {
                links = links.filter((item, i) => i !== index);
                saveLinks();
                renderLinks();
            }
        });

        card.appendChild(icon);
        card.append(link.name);

        item.appendChild(card);
        item.appendChild(deleteButton);
        row.appendChild(item);
    });
}

renderLinks();

function saveLinks() {
    localStorage.setItem('links', JSON.stringify(links));
}

const form = document.querySelector('#add-link-form');
form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.querySelector('#link-name').value.trim();
    const url = document.querySelector('#link-url').value.trim();
    const category = document.querySelector('#link-category').value;

    const newLink = { name: name, url: url, category: category };

    links.push(newLink);
    saveLinks();
    renderLinks();

    form.reset();
});

//---- Rounding for ~est. 1RM ----//
function roundToPlate(weight, unit) {
    const increment = unit === 'kg' ? 2.5 : 5;
    return Math.round(weight / increment) * increment;
}

//---- % chart ----//
const percentages = [95, 90, 85, 80, 75, 70, 65, 60];

//---- 1RM Calculator ---- //

const oneRmForm = document.querySelector('#onerm-form');

oneRmForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const weight = Number(document.querySelector('#onerm-weight').value);
    const reps = Number(document.querySelector('#onerm-reps').value);
    const unit = document.querySelector('#onerm-unit').value;
    const oneRm = weight * (1 + reps / 30);
    const increment = unit === 'kg' ? 2.5 : 5;
    const rounded = roundToPlate(oneRm, unit);
    document.querySelector('#onerm-result').textContent = `Estimated 1RM: ${rounded} ${unit}`;

    const percentBody = document.querySelector('#percent-body');
    percentBody.replaceChildren();

    percentages.forEach((percent) => {
        const row = document.createElement('tr');
        const percentCell = document.createElement('td');
        percentCell.textContent = `${percent}%`;
        const weight = roundToPlate(oneRm * percent / 100, unit);
        const weightCell = document.createElement('td');
        weightCell.textContent = `${weight} ${unit}`;
    });

    document.querySelector('#percent-table').hidden = false;
});

//---- views ----//

function showView(name) {
    if (!document.getElementById(name)) {
        name = 'links';
    }

    document.querySelectorAll('.view').forEach((view) => {
        view.hidden = view.id !== name;
    });

    document.querySelector('.window').scrollTop = 0;

    document.querySelectorAll('.dock a').forEach((link) => {
        if (link.getAttribute('href') === `#${name}`) {
            link.setAttribute('aria-current', 'page');
        } else {
            link.removeAttribute('aria-current');
        }
    });
}

showView(location.hash.slice(1) || 'links');

window.addEventListener('hashchange', () => {
    showView(location.hash.slice(1) || 'links');
});