import { useEffect, useState, useRef } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import * as cheerio from "cheerio";

function App() {

const res = fetch("http://feeds.bbci.co.uk/news/rss.xml");
const html = res.text();

const $ = cheerio.load(html);
console.log(html);

  return (
    <>
      <h1>{data.html()}</h1>
    </>
  );
}

export default App;
