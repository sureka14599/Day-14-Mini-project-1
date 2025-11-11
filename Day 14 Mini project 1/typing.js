 let startTime, endTime;
    let currentSentence = "";

    async function fetchSentence() {
      const response = await fetch("https://api.quotable.io/random");
      const data = await response.json();
      return data.content;
    }

    async function startTest() {
      document.getElementById("result").textContent = "";
      document.getElementById("inputArea").value = "";
      document.getElementById("inputArea").disabled = false;

      currentSentence = await fetchSentence();
      document.getElementById("sentence").textContent = currentSentence;

      startTime = new Date().getTime();

      document.getElementById("inputArea").focus();
    }

    document.getElementById("inputArea").addEventListener("input", function () {
      const typedText = this.value;

      if (typedText.trim() === currentSentence.trim()) {
        endTime = new Date().getTime();
        const timeTaken = (endTime - startTime) / 1000; 
        const wordCount = currentSentence.split(" ").length;
        const wpm = Math.round((wordCount / timeTaken) * 60);

        document.getElementById("result").textContent = `✅ Your typing speed is ${wpm} WPM`;
        document.getElementById("inputArea").disabled = true;
      }
    });