function convertTemperature() {
    const tempInput = document.getElementById("tempInput");
    const result = document.getElementById("result");
    const temp = Number(tempInput.value);

    if (tempInput.value === "") {
        result.innerText = "Please enter a temperature";
        return;
    }

    result.innerText = `Temperature: ${temp}°C`;

    if (temp < 0) {
        document.body.style.backgroundImage =
            "url('https://images.unsplash.com/photo-1608889175250-c3b0c1667b46?q=80&w=3840')";
    } 
    else if (temp > 50) {
        document.body.style.backgroundImage =
            "url('https://images.unsplash.com/photo-1501973801540-537f08ccae7b?q=80&w=3840')";
    } 
    else {
        document.body.style.backgroundImage =
            "url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=3840')";
    }
}