const url =
	'https://api.openweathermap.org/data/2.5/weather';
const apiKey =
	'f00c38e0279b7bc85480c3fe775d518c';

$(document).ready(function () {
	weatherFn('bhopal');
});

async function weatherFn(cName) {
	const temp =
		`${url}?q=${cName}&appid=${apiKey}&units=metric`;
	try {
		const res = await fetch(temp);
		const data = await res.json();
		if (res.ok) {
			weatherShowFn(data);
		} else {
			alert('City not found. Please try again.');
		}
	} catch (error) {
		console.error('Error fetching weather data:', error);
	}
}

function weatherShowFn(data) {
	$('#city-name').text(data.name);
	$('#date').text(moment().
		format('MMMM Do YYYY, h:mm:ss a'));
	$('#temperature').html(`${Math.round(data.main.temp)}&deg;C`);
	$('#description').
		text(data.weather[0].description);
	$('#wind-speed').
		html(`Wind Speed: ${data.wind.speed} m/s`);
	$('#weather-info').fadeIn();
}
const images = [
    "https://images.unsplash.com/photo-1502082553048-f009c37129b9", // sunny
    "https://images.unsplash.com/photo-1501594907352-04cda38ebc29", // rainy
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee", // night
    "https://images.unsplash.com/photo-1483664852095-d6cc6870702d"  // snow
];

let index = 0;

function changeBackground() {
    document.body.style.backgroundImage = `url('${images[index]}')`;
    index = (index + 1) % images.length; // loop
}

// change every 5 seconds
setInterval(changeBackground, 5000);

// set first image immediately
changeBackground();
