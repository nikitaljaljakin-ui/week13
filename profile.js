// Week 13: the CV data comes from profile.json instead of being written in the HTML

const fNameSpan = document.querySelector('#fName');
const lNameSpan = document.querySelector('#lName');
const ageSpan = document.querySelector('#age');
const roleP = document.querySelector('#role');
const aboutP = document.querySelector('#about-text');
const locationLi = document.querySelector('#location');
const tagsList = document.querySelector('#tags');
const skillsList = document.querySelector('#skills-list');
const languagesList = document.querySelector('#languages-list');

// puts every item of an array into a <ul> as <li> elements
function fillList(list, items) {
    for (let i = 0; i < items.length; i++) {
        let li = document.createElement('li');
        li.textContent = items[i];
        list.appendChild(li);
    }
}

window.addEventListener('load', () => {

    fetch('profile.json')
        .then(response => response.json())
        .then(data => {

            fNameSpan.textContent = data.fName;
            lNameSpan.textContent = data.lName;
            ageSpan.textContent = data.age;
            roleP.textContent = data.role;
            aboutP.textContent = data.about;
            locationLi.textContent = data.location;
            document.title = data.fName + ' ' + data.lName + ' – ' + data.role;

            // contact links
            const email = document.querySelector('#email');
            email.href = 'mailto:' + data.email;
            email.textContent = data.email;

            const phone = document.querySelector('#phone');
            phone.href = 'tel:' + data.phone.replace(/\s/g, '');
            phone.textContent = data.phone;

            const linkedin = document.querySelector('#linkedin');
            linkedin.href = 'https://' + data.linkedin;
            linkedin.textContent = data.linkedin;

            // the same e-mail / LinkedIn also appear in the form row and the footer icons
            const emailLinks = document.querySelectorAll('.email-link');
            for (let i = 0; i < emailLinks.length; i++) {
                emailLinks[i].href = 'mailto:' + data.email;
                if (emailLinks[i].tagName === 'A' && !emailLinks[i].hasAttribute('aria-label')) {
                    emailLinks[i].textContent = data.email;
                }
            }
            document.querySelector('.linkedin-link').href = 'https://' + data.linkedin;

            // arrays -> lists
            fillList(tagsList, data.tags);
            fillList(skillsList, data.skills);
            fillList(languagesList, data.languages);
        })
        .catch(error => console.error('Could not load profile.json:', error));

});
