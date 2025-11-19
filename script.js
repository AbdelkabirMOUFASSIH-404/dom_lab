const message = document.getElementById("message");
    const changeTextBtn = document.getElementById("changeText");
    const changeColorBtn = document.getElementById("changeColor");
    const output = document.getElementById("output");
    const nameInput = document.getElementById("nameInput");
    const toggleThemeBtn = document.getElementById("toggleTheme");
    const clickCounterBtn = document.getElementById("clickCounter");
    const resetAllBtn = document.getElementById("resetAll");
    const counterValue = document.getElementById("counterValue");


    let clickCount = 0;
    let isDarkTheme = false;
    const originalMessage = message.textContent;
    const originalColor = message.style.color;

 
    changeTextBtn.addEventListener("click", () => {
      message.textContent = "Le texte a été modifié !";
      output.textContent = "Texte changé avec succès.";
    });

    changeColorBtn.addEventListener("click", () => {
      const colors = ["red", "green", "blue", "orange", "purple"];
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      message.style.color = randomColor;
      output.textContent = `Couleur changée en ${randomColor}.`;
    });

    nameInput.addEventListener("keyup", (event) => {
      output.textContent = `Vous avez tapé : ${event.target.value}`;
    });

    const newBtn = document.createElement("button");
    newBtn.textContent = "Ajouter un paragraphe";
    document.body.appendChild(newBtn);

    newBtn.addEventListener("click", () => {
      const p = document.createElement("p");
      p.textContent = "Paragraphe créé dynamiquement !";
      p.style.color = "#0b3d91";
      document.body.appendChild(p);
    });

    toggleThemeBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      isDarkTheme = !isDarkTheme;
      toggleThemeBtn.textContent = isDarkTheme ? "Thème clair" : "Thème sombre";
      output.textContent = `Thème ${isDarkTheme ? "sombre" : "clair"} activé.`;
    });


    clickCounterBtn.addEventListener("click", () => {
      clickCount++;
      counterValue.textContent = clickCount;
      output.textContent = `Compteur incrémenté: ${clickCount}`;
    });

    
    resetAllBtn.addEventListener("click", () => {
    
      message.textContent = originalMessage;
      message.style.color = originalColor;
      
      document.body.classList.remove("dark");
      toggleThemeBtn.textContent = "Thème sombre";
      isDarkTheme = false;
      
      clickCount = 0;
      counterValue.textContent = clickCount;
      
      
      nameInput.value = "";
      
      output.textContent = "Tout a été réinitialisé.";
      
    
      const paragraphs = document.querySelectorAll("p");
      paragraphs.forEach(p => {
        if (p.textContent === "Paragraphe créé dynamiquement !") {
          p.remove();
        }
      });
    });