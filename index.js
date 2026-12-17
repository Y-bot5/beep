console.log("Initialised \`index.js\`");

const submitForm = document.getElementById("submitForm");

submitForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);
    const waveLength = formData.get("wavelength");
    const waveType = formData.get("wavetype");
    const playDuration = formData.get("playduration");

    window.location.href = `http://150.25.25.200:2525/?waveLength=${waveLength}&waveType=${waveType}&playDuration=${playDuration}`
})
