const API_URL = 'https://fedskillstest.coalitiontechnologies.workers.dev';
const USERNAME = 'coalition';
const PASSWORD = 'skills-test';

function getAuthHeaders() {
	const auth = btoa(`${USERNAME}:${PASSWORD}`);
	return new Headers({ 'Authorization': `Basic ${auth}` });
}

function formatDate(dateStr) {
	const date = new Date(dateStr);
	return date.toLocaleDateString('en-US', {
		month: 'long',
		day: 'numeric',
		year: 'numeric'
	});
}

function renderMainContent(patient) {
	const container = document.getElementById('main-content-container');
	container.innerHTML = `
		<!-- Patient Info -->
		<div class="main-content">
			<div class="diagnosis-history">
				<div class="main-content-header">
					<strong>Diagnosis History</strong>
				</div>

				<div class="main-content-body">
					<div id="respiratory-rate">
						<img src="images/respiratory rate.svg" alt="Respiratory Rate Icon" width="84" height="84"><br>
						<span>Respiratory Rate</span><br>
						<strong>20 bpm</strong><br>
						<small>Normal</small>
					</div>

					<div id="temperature">
						<img src="images/temperature.svg" alt="Temperature Icon" width="84" height="84"><br>
						<span>Temperature</span><br>
						<strong>98.6 °F</strong><br>
						<small>Normal</small>
					</div>

					<div id="heart-bpm">
						<img src="images/HeartBPM.svg" alt="Heart BPM Icon" width="84" height="84"><br>
						<span>Heart Rate</span><br>
						<strong>78 bpm</strong><br>

						<img src="images/ArrowDown.svg">
						<small>Lower than average</small>
					</div>
				</div>
			</div>

			<br>

			<div class="diagnostic-list">
				<div class="diagnostic-list-header">
					<strong>Diagnostic List</strong>
				</div>

				<table>
					<thead>
						<tr>
							<th>Problem/Diagnosis</th>
							<th>Description</th>
							<th>Status</th>
						</tr>
					</thead>

					<tbody>
						${patient.diagnostic_list.map(item => `
							<tr>
								<td>${item.name}</td>
								<td>${item.description}</td>
								<td>${item.status}</td>
							</tr>
						`).join('')}
					</tbody>
				</table>
			</div>
		</div>
	`;
}

function renderPatientInfo(patient) {
	const container = document.getElementById('patient-info-container');
	container.innerHTML = `
		<div class="patient-info-section">
			<div class="patient-name-and-avatar">
				<img src="${patient.profile_picture}" alt="Patient Profile Picture" width="120" height="120"><br>
				<strong>${patient.name}</strong>
			</div>

			<div class="patient-avartar-and-info">
				<div class="patient-icon">
					<img src="images/calendar_today_FILL0_wght300_GRAD0_opsz24.svg" alt="Schedule Icon">
				</div>

				<div>
					<strong style="color: #707070;">Date of Birth</strong><br>
					<span>${formatDate(patient.date_of_birth)}</span>
				</div>
			</div>

			<div class="patient-avartar-and-info">
				<div class="patient-icon">
					<img src="images/icons/FemaleIcon.svg">
				</div>

				<div>
					<strong style="color: #707070;">Gender</strong><br>
					<span>${patient.gender}</span>
				</div>
			</div>

			<div class="patient-avartar-and-info">
				<div class="patient-icon">
					<img src="images/icons/PhoneIcon.svg">
				</div>

				<div>
					<strong style="color: #707070;">Contact Info.</strong><br>
					<span>${patient.phone_number}</span>
				</div>
			</div>

			<div class="patient-avartar-and-info">
				<div class="patient-icon">
					<img src="images/icons/PhoneIcon.svg">
				</div>

				<div>
					<strong style="color: #707070;">Emergency Contacts</strong><br>
					<span>${patient.emergency_contact}</span>
				</div>
			</div>

			<div class="patient-avartar-and-info">
				<div class="patient-icon">
					<img src="images/icons/InsuranceIcon.svg">
				</div>

				<div>
					<strong style="color: #707070;">Insurance Provider</strong><br>
					<span>${patient.insurance_type}</span>
				</div>
			</div>

			<button>Show All Information</button>
		</div>

		<div class="patient-extra-info">
			<div>
				<strong>Lab Results</strong>
			</div>

			${patient.lab_results.map(result => `
				<div class="lab-results">
					<div>
						<span style="color: #707070;">${result}</span>
					</div>
					<div style="margin-left: auto;">
						<img src="images/icons/download_FILL0_wght300_GRAD0_opsz24 (1).svg" alt="Download Icon" width="16" height="16">
					</div>
				</div>
			`).join('')}
		</div>
	`;
}

async function fetchPatient() {
	try {
		const response = await fetch(API_URL, {
			method: 'GET',
			headers: getAuthHeaders()
		});

		if (!response.ok) throw new Error(`HTTP ${response.status}`);

		const data = await response.json();
		const patient = data.find(p => p.name === 'Jessica Taylor');
		
		renderMainContent(patient);
		renderPatientInfo(patient);

	} catch (error) {
		console.error('Error:', error);
		
		const container = document.getElementById('patient-container');
		container.innerHTML = `<p style="color:red">Error: ${error.message}</p>`;
	}
}

fetchPatient();
