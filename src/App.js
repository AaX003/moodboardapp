  import React, { useState } from "react";
  import "./App.css";

  import grunge from "./images/aesthetics/grunge.png";
  import academia from "./images/aesthetics/darkacademia.png";
  import cottage from "./images/aesthetics/cottagecore.png";
  import soft from "./images/aesthetics/softgirl.png";
  import coquette from "./images/aesthetics/coquette.png";
  import retro from "./images/aesthetics/retro.png";
  import minimalist from "./images/aesthetics/minimalist.png";
  import y2k from "./images/aesthetics/y2k.png";
  import fairycore from "./images/aesthetics/fairycore.png";
  import kawaii from "./images/aesthetics/kawaii.png";

  function Moodboard() {
    const [selectedChoices, setSelectedChoices] = useState({});
    const [current, setCurrent] = useState(0);
    const [showResult, setShowResult] = useState(false);
    const [advancing, setAdvancing] = useState(false);

    const aestheticStyles = [
      {
        name: "Grunge",
        img: grunge,
        keywords: [
          "Black",
          "Fishnets",
          "Distressed Clothes",
          "Band Tee",
          "Nirvana",
          "Dive bar",
          "String lights & posters",
          "Leather",
          "Smokey eyeliner",
          "Cult horror classic",
        ],
      },
      {
        name: "Dark Academia",
        img: academia,
        keywords: [
          "Black",
          "Brown",
          "Cardigan",
          "Vintage",
          "Overalls",
          "Literature",
          "History",
          "Parisian café",
          "Victorian library",
          "Red Wine",
          "Autumn leaves",
        ],
      },
      {
        name: "Cottagecore",
        img: cottage,
        keywords: [
          "Pink",
          "White",
          "Cardigan",
          "Herbal Tea",
          "Picnic in a meadow",
          "Countryside cottage",
          "Floral Headband",
          "Spring blossoms",
          "Enchanted forest",
          "Crystal collection",
          "Linen",
        ],
      },
      {
        name: "Soft Girl",
        img: soft,
        keywords: [
          "Pink",
          "White",
          "Cardigan",
          "Strawberry Milkshake",
          "Dream Pop",
          "Romantic comedies",
          "Dramatic blush",
          "Pearl earrings",
          "Natural and dewy",
          "Platform sneakers",
        ],
      },
      {
        name: "Coquette",
        img: coquette,
        keywords: [
          "Pink",
          "White",
          "Cardigan",
          "Pearl Necklace",
          "Lace",
          "Lady Gaga",
          "Romantic comedies",
          "Paris in the fall",
          "Glitter & gloss",
          "Silk",
        ],
      },
      {
        name: "Y2K",
        img: y2k,
        keywords: [
          "Flip phone with rhinestones",
          "2000s rom-com",
          "Sequins",
          "Glitter & gloss",
          "Lady Gaga",
          "McBling",
          "Summer heat",
        ],
      },
      {
        name: "Minimalist",
        img: minimalist,
        keywords: [
          "Monochrome",
          "Minimalist monochrome",
          "Scandinavian design",
          "Cotton",
          "Black Coffee",
          "Science",
          "Winter coziness",
        ],
      },
      {
        name: "Fairycore",
        img: fairycore,
        keywords: [
          "Enchanted forest",
          "Studio Ghibli marathon",
          "Spring blossoms",
          "Lace",
          "Crystal collection",
          "Floral Headband",
          "Herbal Tea",
        ],
      },
      {
        name: "Vintage / Retro",
        img: retro,
        keywords: [
          "Vintage camera",
          "Thrift store",
          "Vinyl records",
          "Retro",
          "Brown",
          "Silk",
          "The Strokes",
          "Indie arthouse film",
        ],
      },
      {
        name: "Kawaii",
        img: kawaii,
        keywords: [
          "Pastel",
          "Plushies",
          "Maximalist accessories",
          "Strawberry Milkshake",
          "Dream Pop",
          "Glitter & gloss",
          "Tokyo’s fashion districts",
          "Sequins",
          "Spring blossoms",
        ],
      },
    ];

    const questions = [
      { id: 1, text: "What is your favorite color?", options: ["Pink", "Black", "Brown", "White"] },
      { id: 2, text: "Which clothing sounds more appealing?", options: ["Cardigan", "Overalls", "Fishnets", "Band Tee"] },
      { id: 3, text: "What’s your ideal weekend activity?", options: ["Reading in a café", "Thrifting", "Picnic in a meadow", "Concert with friends"] },
      { id: 4, text: "Which type of music do you vibe with most?", options: ["Indie Rock", "Classical", "Dream Pop", "Y2K Pop"] },
      { id: 5, text: "Pick a drink:", options: ["Black Coffee", "Herbal Tea", "Strawberry Milkshake", "Red Wine"] },
      { id: 6, text: "What’s your go-to accessory?", options: ["Chunky Boots", "Pearl Necklace", "Floral Headband", "Oversized Scarf"] },
      { id: 7, text: "Choose a dream vacation:", options: ["Paris in the fall", "Tokyo’s fashion districts", "A countryside cottage", "Underground music festival"] },
      { id: 8, text: "What’s your favorite subject in school?", options: ["Literature", "Art", "History", "Science"] },
      { id: 9, text: "What kind of movies do you love most?", options: ["Romantic comedies", "Artsy dramas", "Fantasy adventures", "Dark thrillers"] },
      { id: 10, text: "Which texture appeals to you?", options: ["Velvet", "Lace", "Denim", "Cotton"] },
      { id: 11, text: "What’s your go-to platform for inspiration?", options: ["Tumblr", "Pinterest", "TikTok", "Instagram"] },
      { id: 12, text: "Pick a band/artist to soundtrack your life:", options: ["Nirvana", "Taylor Swift", "The Strokes", "Lady Gaga"] },
      { id: 13, text: "What type of movie night are you planning?", options: ["Indie arthouse film", "2000s rom-com", "Studio Ghibli marathon", "Cult horror classic"] },
      { id: 14, text: "What accessory can’t you live without?", options: ["Choker necklace", "Pearl earrings", "Tote bag", "Platform sneakers"] },
      { id: 15, text: "What’s your dream makeup look?", options: ["Smokey eyeliner", "Glitter & gloss", "Natural and dewy", "Dramatic blush"] },
      { id: 16, text: "Choose your favorite fabric:", options: ["Leather", "Silk", "Linen", "Sequins"] },
      { id: 17, text: "Where are you most at peace?", options: ["Grungy dive bar", "Parisian café", "Enchanted forest", "Thrift store"] },
      { id: 18, text: "What object are you most drawn to?", options: ["Flip phone with rhinestones", "Vintage camera", "Crystal collection", "Sketchbook"] },
      { id: 19, text: "Pick your ultimate room décor vibe:", options: ["String lights & posters", "Minimalist monochrome", "Victorian library", "Cluttered treasures"] },
      { id: 20, text: "Favorite season?", options: ["Summer heat", "Autumn leaves", "Winter coziness", "Spring blossoms"] },
    ];

    const currentQuest = questions[current];
    const isCurrentAnswered = !!selectedChoices[currentQuest.id];
    const answered = questions.every((quest) => selectedChoices[quest.id]);

    const HandleNextQuestion = () => {
      if (!isCurrentAnswered) {
        setAdvancing(true);
        return;
      }
      setAdvancing(false);
      if (current < questions.length - 1) {
        setCurrent((c) => c + 1);
      } else {
        setShowResult(true);
      }
    };

    const HandlePreviousQuestion = () => {
      setAdvancing(false);
      if (current > 0) setCurrent((c) => c - 1);
    };

    const score = {};
    Object.values(selectedChoices).forEach((choice) => {
      aestheticStyles.forEach(({ name, keywords }) => {
        if (keywords.includes(choice)) {
          score[name] = (score[name] || 0) + 1;
        }
      });
    });

    const styleNames = Object.keys(score);
    const resultStyle = styleNames.length ? styleNames.reduce((a, b) => (score[a] > score[b] ? a : b)) : null;
    const result = aestheticStyles.find((rs) => rs.name === resultStyle);
    const resultImg = result ? result.img : null;

  return (
    <div className="container">
     
      <div className="img-container">
        {showResult && answered && resultImg && (
           <img src={resultImg} alt={resultStyle} width="550" height="400"/>
        )}
      </div>

      <div className="question-container">
        {!currentQuest ? (
          <p>No questions.</p>
        ) : (
          <>
            {!showResult ? (
              // QUIZ SCREEN
              <div className="quiz-screen">
                <h2 className="title">
                  Moodboard Aesthetic Style Quiz
                </h2>
                  <p className="subtitle">
                    Discover your personal aesthetic style
                  </p>
                <div className="question">
                  <p>{currentQuest.text}</p>
                </div>

                {currentQuest.options.map((choice) => (
                  <label key={choice} className="choices">
                    <input
                      type="radio"
                      name={`question-${currentQuest.id}`}
                      value={choice}
                      checked={selectedChoices[currentQuest.id] === choice}
                      onChange={() =>
                        setSelectedChoices((prev) => ({
                          ...prev,
                          [currentQuest.id]: choice
                        }))
                      }
                    />
                    {choice}
                  </label>
                ))}

                <div className="nav-btns">
                  <button
                    className="back-btn"
                    onClick={HandlePreviousQuestion}
                    disabled={current === 0}
                  >
                    Back
                  </button>

                  <button
                    className="nxt-btn"
                    onClick={HandleNextQuestion}
                    disabled={!isCurrentAnswered}
                  >
                    {current === questions.length - 1 ? "Show My Style" : "Next"}
                  </button>
                </div>

                {advancing && !isCurrentAnswered && (
                  <small className="err-msg">Choose an option</small>
                )}

              <div className="progress">
                  <p>{current + 1} / {questions.length}</p>
                </div>
              </div>
            ) : (

              <div className="result-screen">
                <h2 className="result-msg">
                  Your aesthetic style is {resultStyle}
                </h2>
              
                <button className="restart-btn" onClick={() => {
                  setSelectedChoices({});
                  setCurrent(0);
                  setShowResult(false);
                }}>
                  Restart Quiz
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
export default Moodboard