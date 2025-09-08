'use strict';

const btn = document.querySelector('.btn-country');
const countriesContainer = document.querySelector('.countries');

// NEW COUNTRIES API URL (use instead of the URL shown in videos):
// https://restcountries.com/v2/name/portugal

// NEW REVERSE GEOCODING API URL (use instead of the URL shown in videos):
// https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}

///////////////////////////////////////
// https://countries-api-836d.onrender.com/countries/

const renderCountry = data => {
  const currenciesList = Object.keys(data.currencies).map(
    code => data.currencies[code].name
  );
  console.log(currenciesList);
  const html = `
        <article class="country">
          <img class="country__img" src="${data.flags.png}" />
          <div class="country__data">
            <h3 class="country__name">${data.name.common}</h3>
            <h4 class="country__region">${data.region}</h4>
            <p class="country__row"><span>👫</span>${data.population}</p>
            <p class="country__row"><span>🗣️</span>${
              data.languages[Object.keys(data.languages)]
            }</p>
            <p class="country__row"><span>💰</span>${currenciesList.map(
              currency => `<b class="cur_span">${currency}</b>`
            )}</p>
          </div>
        </article>
        `;
  countriesContainer.insertAdjacentHTML('beforeend', html);
  countriesContainer.style.opacity = 1;
};

const getCountry = code => {
  const xmlhttp = new XMLHttpRequest();
  xmlhttp.open('GET', `https://restcountries.com/v3.1/alpha/${code}`);
  xmlhttp.send();

  xmlhttp.addEventListener('load', function () {
    const data = JSON.parse(this.responseText)[0];
    renderCountry(data);
  });
};

const getCountryAndNeighbors = country => {
  const xmlhttp = new XMLHttpRequest();
  xmlhttp.open('GET', `https://restcountries.com/v3.1/name/${country}`);
  xmlhttp.send();

  xmlhttp.addEventListener('load', function () {
    const data = JSON.parse(this.responseText)[0];
    renderCountry(data);

    const neighbors = data?.borders;
    neighbors.map(code => getCountry(code));
  });
};

getCountryAndNeighbors('portugal');
