import React from "react";
import { ChopinLoginButton } from "../ChopinLoginButton";
import "../globals.css";

const QUOTES = [
  "The best way to get started is to quit talking and begin doing.",
  "Don’t let yesterday take up too much of today.",
  "It’s not whether you get knocked down, it’s whether you get up.",
  "If you are working on something exciting, it will keep you motivated.",
  "Success is not in what you have, but who you are.",
  "The harder you work for something, the greater you’ll feel when you achieve it.",
  "Dream bigger. Do bigger.",
  "Don’t watch the clock; do what it does. Keep going.",
  "Great things never come from comfort zones.",
  "Push yourself, because no one else is going to do it for you."
];

export default function RandomQuoteWall() {
  const [quote, setQuote] = React.useState(QUOTES[0]);
  function randomize() {
    let idx = Math.floor(Math.random() * QUOTES.length);
    setQuote(QUOTES[idx]);
  }
  return (
    <div className="quote-wall-root">
      <div className="quote-wall-login"><ChopinLoginButton /></div>
      <div className="quote-wall-content">
        <h1 className="quote-wall-title">Random Quote Wall</h1>
        <div className="quote-wall-quote">“{quote}”</div>
        <button className="quote-wall-btn" onClick={randomize}>Lấy câu khác</button>
      </div>
      <style jsx>{`
        .quote-wall-root {
          min-height: 80vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg,#f8fafc 0%,#e1bee7 100%);
          border-radius: 24px;
          box-shadow: 0 8px 40px rgba(103,58,183,0.13);
          padding: 36px 12px 32px 12px;
        }
        .quote-wall-login {
          align-self: flex-end;
          margin-bottom: 18px;
        }
        .quote-wall-content {
          max-width: 520px;
          background: #fff;
          border-radius: 18px;
          box-shadow: 0 2px 12px #7e57c222;
          padding: 32px 24px 24px 24px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .quote-wall-title {
          font-size: 2rem;
          color: #7e57c2;
          margin-bottom: 18px;
        }
        .quote-wall-quote {
          font-size: 1.3rem;
          color: #333;
          font-style: italic;
          margin-bottom: 22px;
          text-align: center;
        }
        .quote-wall-btn {
          background: linear-gradient(90deg,#7e57c2,#ab47bc);
          color: #fff;
          border: none;
          border-radius: 8px;
          padding: 10px 22px;
          font-size: 1.1rem;
          font-weight: bold;
          cursor: pointer;
          box-shadow: 0 2px 8px #ab47bc44;
        }
      `}</style>
    </div>
  );
}
