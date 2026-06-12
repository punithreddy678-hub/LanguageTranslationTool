async function translateText() {

    const text = document.getElementById("inputText").value;
    let source = document.getElementById("sourceLang").value;
    const target = document.getElementById("targetLang").value;

    if (!text.trim()) {
        alert("Please enter text");
        return;
    }

    // Auto detect fix
    if (source === "auto") {
        source = "en";
    }

    document.getElementById("loader").style.display = "block";

    try {
        const response = await fetch(
            `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${source}|${target}`
        );

        const data = await response.json();

        const translatedText = data?.responseData?.translatedText;

        if (!translatedText) {
            throw new Error("No translation found");
        }

        document.getElementById("outputText").value = translatedText;

        saveHistory(text, translatedText);

    } catch (error) {
        console.error(error);
        alert("Translation failed. Try again later.");
    }

    document.getElementById("loader").style.display = "none";
}
/* COPY */
function copyText(){
    navigator.clipboard.writeText(
        document.getElementById("outputText").value
    );
    alert("Copied!");
}

/* SPEAK */
function speakText(){
    const text = document.getElementById("outputText").value;
    const speech = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(speech);
}

/* VOICE INPUT */
function startVoice(){
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = "en-US";
    recognition.start();

    recognition.onresult = (e) => {
        document.getElementById("inputText").value =
        e.results[0][0].transcript;
    };
}

/* HISTORY */
function saveHistory(input, output){

    let history = JSON.parse(localStorage.getItem("history")) || [];

    history.unshift({input, output});

    localStorage.setItem("history", JSON.stringify(history));

    renderHistory();
}

function renderHistory(){

    let history = JSON.parse(localStorage.getItem("history")) || [];

    document.getElementById("historyBox").innerHTML =
    history.map(h => `
        <div class="history-item">
            <b>${h.input}</b><br>
            ${h.output}
        </div>
    `).join("");
}

window.onload = renderHistory;