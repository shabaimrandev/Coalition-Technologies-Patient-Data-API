// let username = 'coalition';
// let password = 'skills-test';
// let auth = btoa(`${username}:${password}`);

// // Authenticate (dummy API)
// fetch('https://my-app.com/auth', {
// 	headers: {
// 		'Authorization': `Basic ${auth}`
// 	}
// }).then(function (response) {
// 	if (response.ok) {
// 		return response.json();
// 	}
// 	throw response;
// }).then(function (data) {
// 	console.log(data);
// }).catch(function (error) {
// 	console.warn(error);
// });


// var myHeaders = new Headers();
// myHeaders.append("Authorization", `Bearer ${auth}`);

// var requestOptions = {
//     method: 'GET',
//     headers: myHeaders,
//     redirect: 'follow'
// };

// fetch("https://fedskillstest.coalitiontechnologies.workers.dev", requestOptions)
//     .then(response => response.text())
//     .then(result => console.log(result))
//     .catch(error => console.log('error', error));


let username = 'coalition';
let password = 'skills-test';
let auth = btoa(`${username}:${password}`);

async function fetchPatients() {
	try {
		const response = await fetch('https://fedskillstest.coalitiontechnologies.workers.dev', {
			method: 'GET',
			headers: {
				'Content-Type': 'application/json',
				'Authorization': `${auth}`
			}
		});

		if (!response.ok) throw new Error(`HTTP error: ${response.status}`);

		const data = await response.json();
		renderPatients(data);

	} catch (error) {
		console.error('Failed to fetch patients:', error);
	}
}

function renderPatients(patients) {
	const container = document.getElementById('patients-container');
	container.innerHTML = patients.map(p => `
		<div class="patient-card">
		<h3>${p.name}</h3>
		<p>DOB: ${p.dateOfBirth}</p>
		<p>ID: ${p.id}</p>
		</div>
	`).join('');
}

fetchPatients();
