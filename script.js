const API_URL = 'https://fedskillstest.coalitiontechnologies.workers.dev';
const CACHE_KEY = 'patient_data';
const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes

function getAuthHeaders() {
	const USERNAME = prompt('Please enter your username: ');
	const PASSWORD = prompt('Please enter your password: ');

	if (!USERNAME || !PASSWORD) {
        throw new Error('Username and password are required.');
    }
	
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
    const last6Months = patient.diagnosis_history.slice(0, 6).reverse();
    const latest = patient.diagnosis_history[0];

	const container = document.getElementById('main-content-container');
	container.innerHTML = `
		<div class="main-content">
			<div class="diagnosis-history">
				<div>
					<strong class="card-title">Diagnosis History</strong>
				</div>

				<div class="blood-pressure-section">
					<div class="bp-header">
                        <strong>Blood Pressure</strong>
                        <div class="last-6-months">
							<span>Last 6 months</span>
							<img src="images/icons/expand_more_FILL0_wght300_GRAD0_opsz24.svg">
						</div>
                    </div>

                    <div class="bp-chart-and-legend">
                        <canvas id="bloodPressureChart"></canvas>

                        <div class="bp-legend">
                            <div class="systolic">
                                <span class="legend-dot systolic"></span>
                                <strong>Systolic</strong><br>
                                <h2>${latest.blood_pressure.systolic.value}</h2>
								<img src="images/ArrowUp.svg">
                                <small>${latest.blood_pressure.systolic.levels}</small>
                            </div>
                            <hr>
                            <div class="diastolic">
                                <span class="legend-dot diastolic"></span>
                                <strong>Diastolic</strong><br>
                                <h2>${latest.blood_pressure.diastolic.value}</h2>
								<img src="images/ArrowDown.svg">
                                <small>${latest.blood_pressure.diastolic.levels}</small>
                            </div>
                        </div>
                    </div>
				</div>

				<div class="resp-temp-heart-rate">
					<div id="respiratory-rate">
						<img src="images/respiratory rate.svg" alt="Respiratory Rate Icon" width="84" height="84"><br>
						<span>Respiratory Rate</span><br>
						<strong>${latest.respiratory_rate.value} bpm</strong><br>
						<small>${latest.respiratory_rate.levels}</small>
					</div>

					<div id="temperature">
						<img src="images/temperature.svg" alt="Temperature Icon" width="84" height="84"><br>
						<span>Temperature</span><br>
						<strong>${latest.temperature.value} °F</strong><br>
						<small>${latest.temperature.levels}</small>
					</div>

					<div id="heart-rate">
						<img src="images/HeartBPM.svg" alt="Heart BPM Icon" width="84" height="84"><br>
						<span>Heart Rate</span><br>
						<strong>${latest.heart_rate.value} bpm</strong><br>
						<img src="images/ArrowDown.svg">
						<small>${latest.heart_rate.levels}</small>
					</div>
				</div>
			</div>

			<br>

			<div class="diagnostic-list">
				<strong class="card-title">Diagnostic List</strong>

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

	renderChart(last6Months);
}

function renderChart(last6Months) {
    const labels = last6Months.map(d => `${d.month.slice(0, 3)}, ${d.year}`);
    const systolic = last6Months.map(d => d.blood_pressure.systolic.value);
    const diastolic = last6Months.map(d => d.blood_pressure.diastolic.value);

    new Chart(document.getElementById('bloodPressureChart'), {
        type: 'line',
        data: {
            labels,
            datasets: [
                {
                    label: 'Systolic',
                    data: systolic,
                    borderColor: '#C26EB4',
                    backgroundColor: 'transparent',
                    pointBackgroundColor: '#C26EB4',
                    pointRadius: 5,
                    tension: 0.4
                },
                {
                    label: 'Diastolic',
                    data: diastolic,
                    borderColor: '#7E6CAB',
                    backgroundColor: 'transparent',
                    pointBackgroundColor: '#7E6CAB',
                    pointRadius: 5,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: {
                    min: 60,
                    max: 180,
                    grid: { color: '#f0f0f0' }
                },
                x: {
                    grid: { display: false }
                }
            }
        }
    });
}

function renderPatientInfo(patient) {
	const container = document.getElementById('patient-info-container');
	container.innerHTML = `
		<div class="patient-info-section">
			<div class="patient-name-and-avatar">
				<img src="${patient.profile_picture}" alt="Patient Profile Picture" width="120" height="120"><br>
				<strong class="card-title">${patient.name}</strong>
			</div>

			<div class="patient-avartar-and-info">
				<div class="patient-icon calendar-icon">
					<img src="images/calendar_today_FILL0_wght300_GRAD0_opsz24.svg" alt="Schedule Icon">
				</div>

				<div>
					<strong class="jessica-info-title">Date of Birth</strong><br>
					<span class="jessica-info">${formatDate(patient.date_of_birth)}</span>
				</div>
			</div>

			<div class="patient-avartar-and-info">
				<div class="patient-icon">
					<img src="images/icons/FemaleIcon.svg">
				</div>

				<div>
					<strong class="jessica-info-title">Gender</strong><br>
					<span class="jessica-info">${patient.gender}</span>
				</div>
			</div>

			<div class="patient-avartar-and-info">
				<div class="patient-icon">
					<img src="images/icons/PhoneIcon.svg">
				</div>

				<div>
					<strong class="jessica-info-title">Contact Info.</strong><br>
					<span class="jessica-info">${patient.phone_number}</span>
				</div>
			</div>

			<div class="patient-avartar-and-info">
				<div class="patient-icon">
					<img src="images/icons/PhoneIcon.svg">
				</div>

				<div>
					<strong class="jessica-info-title">Emergency Contacts</strong><br>
					<span class="jessica-info">${patient.emergency_contact}</span>
				</div>
			</div>

			<div class="patient-avartar-and-info">
				<div class="patient-icon">
					<img src="images/icons/InsuranceIcon.svg">
				</div>

				<div>
					<strong class="jessica-info-title">Insurance Provider</strong><br>
					<span class="jessica-info">${patient.insurance_type}</span>
				</div>
			</div>

			<button>Show All Information</button>
		</div>

		<div class="patient-extra-info">
			<div>
				<strong class="card-title">Lab Results</strong>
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
        const cached = localStorage.getItem(CACHE_KEY);
        if (cached) {
            const { data, timestamp } = JSON.parse(cached);

            if (Date.now() - timestamp < CACHE_DURATION) {
                const patient = data.find(p => p.name === 'Jessica Taylor');
                renderMainContent(patient);
                renderPatientInfo(patient);

                return;
            }
        }

		const response = await fetch(API_URL, {
			method: 'GET',
			headers: getAuthHeaders()
		});

		if (response.status === 401) {
			const message = "Access Denied: Incorrect username or password.";
			alert(message);
			localStorage.removeItem(CACHE_KEY);

			const container1 = document.getElementById('main-content-container');
			const container2 = document.getElementById('patient-info-container');
			
			container1.innerHTML = `<p style="color:red">${message}</p>`;
			container2.innerHTML = `<p style="color:red">${message}</p>`;

			return;
		}

		if (!response.ok) throw new Error(`HTTP ${response.status}`);

		const data = await response.json();

		localStorage.setItem(CACHE_KEY, JSON.stringify({
            data,
            timestamp: Date.now()
        }));

		const patient = data.find(p => p.name === 'Jessica Taylor');
		renderMainContent(patient);
		renderPatientInfo(patient);

	} catch (error) {
		console.error('Error:', error);

		const container1 = document.getElementById('main-content-container');
		const container2 = document.getElementById('patient-info-container');
		
		container1.innerHTML = `<p style="color:red">Error: ${error.message}</p>`;
		container2.innerHTML = `<p style="color:red">Error: ${error.message}</p>`;
	}
}

fetchPatient();
