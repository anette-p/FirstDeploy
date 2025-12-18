import React, { useState } from "react";
import "./Hobbies.css";

export default function Hobbies() {
  const [activeHobby, setActiveHobby] = useState(null);

  const hobbies = [
    {
      id: "painting",
      name: "Painting",
      icon: "🎨",
      description:
        "While studying architecture, I discovered a passion for watercolor painting, exploring both impressionism and realism. It became a way for me to translate emotions and experiences into something tangible, teaching me patience, attention to detail, and the power of creativity—skills that continue to influence how I approach challenges in technology and problem-solving."
    },
    {
      id: "drawing",
      name: "Drawing",
      icon: "✏️",
      description:
        "I discovered my love for drawing as a child, and one of my earliest memories is sketching a gumamela flower for our science class notebook in 3rd grade. Though I have long since lost that notebook, the memory remains vivid. I remember the excitement of seeing simple lines transform into something alive, and the joy I felt when I realized I could create beyond scribbles. That moment showed me for the first time that art could be a true reflection of imagination and feeling."
    },
    {
      id: "writing",
      name: "Writing",
      icon: "🖋️",
      description:
        "Writing has always been my outlet for expressing emotions and stories that I cannot put into words for anyone else. I discovered this passion as a teenager and have continued writing ever since. I started with dear diaries, which gradually evolved into fictional stories and poetry. Writing has also become a personal time capsule—every time I revisit my work, I can see how much I have grown over the years, both as a writer and as a person."
    },
    {
      id: "reading",
      name: "Reading",
      icon: "📚",
      description:
        "Reading has always been a source of stimulation and inspiration for me. I enjoy it because it challenges my mind, sparks curiosity, and opens doors to new ideas and perspectives. Every book I read helps me think differently, learn continuously, and explore worlds beyond my own."
    },
    {
      id: "tech",
      name: "Tech & Hardware",
      icon: "💻",
      description:
        "My interest in technology and hardware began when our parents bought us a PC. I became fascinated with its specifications, components, and how everything worked together—from the processor and RAM to storage drives and graphics cards. What makes tinkering so exciting for me is the problem-solving aspect: diagnosing issues, figuring out how to optimize performance, and experimenting with different setups. Each challenge gives me the opportunity to learn, test ideas, and understand systems at a deeper level, turning curiosity into hands-on experience."
    },
    {
      id: "gaming",
      name: "Video Games",
      icon: "🎮",
      description:
        "I play video games to relax and dive into worlds full of adventure, strategy, and story. My journey began in childhood on the PlayStation 1 with my siblings and cousins, where each game became a shared memory filled with fun and laughter. When the COVID-19 pandemic hit, gaming took on a new role, connecting me with friends and new communities even in isolation. Whether through nostalgia, epic storylines, or intense strategy and competition, video games continue to be a space where I unwind, challenge myself, and explore new experiences. Here are some of my favorite titles:",
      favorites: [
        "Metal Slug X",
        "Minecraft",
        "Silent Hill (1999)",
        "SSX",
        "Valorant",
        "The Last of Us Franchise",
        "Far Cry 3",
        "Blade & Soul",
        "God of War",
        "Mega Man Legends"
      ]
    },
    {
      id: "music",
      name: "Music Listening",
      icon: "🎧",
      description:
        "Sometimes, words aren’t enough to describe what I feel when listening to music. It’s as if each song understands me, lifting my spirits, distracting me from stress, and inspiring new ideas. Music has a way of connecting with my emotions in a way nothing else can. Here are some of my favorite songs that I often have on repeat:",
      favorites: [
        "Battle Belongs - Phil Wickham",
        "True Love - Coldplay",
        "The Call - Regina Spektor",
        "Rocket Man - Elton John",
        "Yet Not I but Through Christ in Me - CityAlight",
        "Oscar Winning Tears - RAYE"
      ]
    },
    {
      id: "movies",
      name: "Movies & Series",
      icon: "🎬",
      description:
        "Movies and series are one of the ways I unwind and reflect. I enjoy stories that make me laugh, feel deeply, and see the world from different perspectives. Whether it’s heartfelt storytelling, meaningful friendships, or imaginative adventures, watching films and series helps me appreciate emotions, culture, and the art of storytelling. Some of my favorite movies and series include:",
      favorites: [
        "Forrest Gump (1994)",
        "Derry Girls (Irish Sitcom)",
        "Green Snake (2021)",
        "La La Land (2016)",
        "Hunger Games Franchise",
        "Zathura: A Space Adventure (2005)"
      ]
    },
    {
      id: "guitar",
      name: "Guitar",
      icon: "🎸",
      description:
        "I developed an interest in playing the guitar after growing up surrounded by uncles who played the instrument, some of whom were part of a band. Their passion inspired me to pick up the guitar, and over time it became a meaningful way for me to relieve stress and express myself. What started as something I did purely for fun eventually grew into a skill I now use with purpose, allowing me to worship the Lord through music."
    },
    {
      id: "piano",
      name: "Piano",
      icon: "🎹",
      description:
        "I recently started learning the piano, and it has been easier than I expected—probably because of my experience with the guitar. One of the things I love about the piano is the freedom it gives to create music, as so many pieces begin on this versatile instrument. Learning piano has also been a personal motivation, as I want to play the songs I love and share music with my father, whose taste and influence have inspired much of my musical journey."
    }
  ];

  return (
    <div className="hobbies-container">
      <h2>My Hobbies & Interests</h2>
      <p className="hobbies-intro">
        Outside of academics and technology, I spend my time exploring creative
        outlets and personal interests that shape how I think and learn. These
        hobbies help me stay curious, balanced, and inspired—whether through art,
        music, reading, or hands-on experimentation.
      </p>

      <div className="hobbies-divider"></div>

      <div className="hobbies-cards">
        {/* Hobby Icons */}
        <div className="hobbies-icons-card">
          {hobbies.map((hobby) => (
            <div
              key={hobby.id}
              className={`hobby-icon-node ${
                activeHobby === hobby.id ? "active" : ""
              }`}
              onClick={() => setActiveHobby(hobby.id)}
            >
              <span className="icon">{hobby.icon}</span>
              <span className="name">{hobby.name}</span>
            </div>
          ))}
        </div>

        {/* Hobby Description */}
        <div className="hobbies-description-card">
          {activeHobby ? (
            <>
              <p style={{ whiteSpace: "pre-line" }}>
                {hobbies.find((h) => h.id === activeHobby).description}
              </p>
              {hobbies.find((h) => h.id === activeHobby).favorites && (
                <ul className="favorites-list">
                  {hobbies
                    .find((h) => h.id === activeHobby)
                    .favorites.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                </ul>
              )}
            </>
          ) : (
            <p>Click a hobby icon to learn more about it!</p>
          )}
        </div>
      </div>
    </div>
  );
}
