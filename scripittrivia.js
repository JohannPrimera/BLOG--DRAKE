//Preguntas de la trivia sobre Drake
const questions = [
    {
      question: "¿En qué álbum aparece la canción 'God's Plan'?",
      answers: [
        {
          description: "Views (2016)",
          value: 0,
        },
        {
          description: "Scorpion (2018)",
          value: 1,
        },
        {
          description: "Nothing Was The Same (2013)",
          value: 0,
        },
      ],
    },
    {
      question: "¿Cuál fue el primer mixtape de Drake?",
      answers: [
        {
          description: "So Far Gone",
          value: 0,
        },
        {
          description: "Room for Improvement",
          value: 1,
        },
        {
          description: "Thank Me Later",
          value: 0,
        },
      ],
    },
    {
      question: "¿En qué año Drake lanzó su álbum debut 'Thank Me Later'?",
      answers: [
        {
          description: "2009",
          value: 0,
        },
        {
          description: "2010",
          value: 1,
        },
        {
          description: "2011",
          value: 0,
        },
      ],
    },
    {
      question: "¿Cuál de estas canciones pertenece al álbum 'Views'?",
      answers: [
        {
          description: "In My Feelings",
          value: 0,
        },
        {
          description: "One Dance",
          value: 1,
        },
        {
          description: "Nice For What",
          value: 0,
        },
      ],
    },
    {
      question: "¿Con qué artista colaboró Drake en el álbum 'Her Loss'?",
      answers: [
        {
          description: "Travis Scott",
          value: 0,
        },
        {
          description: "21 Savage",
          value: 1,
        },
        {
          description: "Future",
          value: 0,
        },
      ],
    },
  ];
  
  //Codigo de la trivia
  
  //contador de respuestas correctas e indice de pregunta
  let correctAnswers = 0;
  let indexQuestion = 0;
  
  //Evento para iniciar la trivia
  const start = document.getElementById("start-button");
  start.onclick = () => {
    showTrivia();
    trivia();
  };
  
  //Funcion para mostrar la trivia y ocultar el contenido principal (Blog)
  const showTrivia = () => {
    const main = document.getElementById("main-content");
    main.classList.add("hidden");
    const triviaContent = document.getElementById("trivia-content");
    triviaContent.classList.remove("hidden");
  };
  
  //Funcion para ocultar trivia y mostrar corrección
  const showCorrection = () => {
    let correctionContainer = document.getElementById("correction-container");
    let trivia = document.getElementById("trivia");
    let buttons = document.getElementById("trivia-buttons");
  
    trivia.classList.add("hidden");
    buttons.classList.add("hidden");
    correctionContainer.classList.remove("hidden");
  };
  //Funcion para ocultar corrección y mostrar trivia
  const hiddenCorrection = () => {
    let correctionContainer = document.getElementById("correction-container");
    let trivia = document.getElementById("trivia");
    let buttons = document.getElementById("trivia-buttons");
  
    correctionContainer.classList.add("hidden");
    trivia.classList.remove("hidden");
    buttons.classList.remove("hidden");
  };
  
  let eventListenersAdded = false;
  
  //Funcion para mostrar las preguntas y respuestas
  const trivia = () => {
    let questionTitle = document.getElementById("question-title");
    let answers = document.querySelectorAll(".answer");
    let questionNumber = document.getElementById("question-number");
    let correction = document.getElementById("correction");
    let emoji = document.getElementById("emoji");
  
    questionNumber.innerText = `Pregunta ${indexQuestion + 1} de ${
      questions.length
    }`;
  
    let question = questions[indexQuestion];
    questionTitle.innerText = question.question;
  
    answers.forEach((answer, index) => {
      answer.innerText = question.answers[index].description;
      if (!eventListenersAdded) {
        answer.addEventListener("click", () => {
          let question = questions[indexQuestion];
          if (question.answers[index].value === 1) {
            correctAnswers += 1;
            correction.innerText = "¡Correcto!";
            emoji.innerText = "🎉";
          } else {
            correction.innerText = "¡Incorrecto!";
            emoji.innerText = "😢";
          }
          showCorrection();
          setTimeout(hiddenCorrection, 1500);
          indexQuestion++;
          if (indexQuestion < questions.length) {
            trivia();
          } else {
            setTimeout(showResults, 1500);
          }
        });
      }
    });
    eventListenersAdded = true;
  };
  
  //Funcion para mostrar los resultados
  const showResults = () => {
    const trivia = document.getElementById("trivia");
    trivia.classList.add("hidden");
    const results = document.getElementById("results");
    results.classList.remove("hidden");
  
    let score = document.getElementById("score");
    score.innerText = `${correctAnswers}/${questions.length}`;
  };
  
  //Evento para reiniciar la trivia
  const restartTrivia = document.getElementById("restart-trivia");
  const restartResults = document.getElementById("restart-results");
  
  const restartFunction = () => {
    if (indexQuestion === questions.length) {
      const results = document.getElementById("results");
      results.classList.add("hidden");
      const trivia = document.getElementById("trivia");
      trivia.classList.remove("hidden");
    }
    correctAnswers = 0;
    indexQuestion = 0;
    trivia();
  };
  
  if (restartTrivia) restartTrivia.addEventListener("click", restartFunction);
  if (restartResults) restartResults.addEventListener("click", restartFunction);
  
  //Evento para volver al inicio
  const homeTrivia = document.getElementById("home-trivia");
  const homeResults = document.getElementById("home-results");
  
  const homeFunction = () => {
    if (indexQuestion === questions.length) {
      const results = document.getElementById("results");
      results.classList.add("hidden");
      const trivia = document.getElementById("trivia");
      trivia.classList.remove("hidden");
    }
    const triviaContent = document.getElementById("trivia-content");
    triviaContent.classList.add("hidden");
    const main = document.getElementById("main-content");
    main.classList.remove("hidden");
    correctAnswers = 0;
    indexQuestion = 0;
  };
  
  if (homeTrivia) homeTrivia.addEventListener("click", homeFunction);
  if (homeResults) homeResults.addEventListener("click", homeFunction);