const getMoviebtn = document.querySelector(".getMoviebtn")
const mq = window.matchMedia("(max-width: 600px)");
const themeSelect = document.querySelector("#theme_selector")
const lightMode = document.querySelector(".toggle-theme");
const appLogo = document.querySelector(".Header_img")
const headerBurger = document.querySelector(".Header_burger")
const offScreenMenue = document.querySelector(".off-screen-menue")
const cancelBtn = document.querySelector(".cancel")
const mainContainer = document.querySelector(".body_container")
const imdbBtn = document.querySelector(".imdbbtn")

const movieTitle = document.querySelector(".movie_title")
const movieInfo = document.querySelector(".movie_info")
const movieYear = document.querySelector(".movie_year")
const movieimg = document.querySelector(".movieimg")
const rating = document.querySelector(".rating_num")
const genre = document.querySelector(".genre")
const apiKey = "4bce42a9"
const imdbLink = "https://www.imdb.com/title/"


function getTheme() {
  return document.documentElement.dataset.theme || "dark";
}
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;           // <html data-theme="light|dark">
  localStorage.setItem("theme", theme);
  setLogoSrc("open");                                       // refresh logo for new theme
}

function logoPath(state /* 'open' | 'closed' */) {
  const isLight = getTheme() === "light";
  if (isLight) {
    return state === "closed" ? "/Logo_closed_black.png" : "/Logo_black.png";
  } else {
    return state === "closed" ? "/Logo_closed.png" : "/Logo.png";
  }
}
function setLogoSrc(state) {
  if (!appLogo) return;
  appLogo.src = logoPath(state);
}

let hoverTimer = null;
appLogo.addEventListener("mouseenter", () => {
  clearTimeout(hoverTimer);
  setLogoSrc("closed");
  hoverTimer = setTimeout(() => setLogoSrc("open"), 1000);
});
appLogo.addEventListener("mouseleave", () => {
  clearTimeout(hoverTimer);
  setLogoSrc("open");
});
lightMode.addEventListener("click", () => {
  const next = getTheme() === "light" ? "dark" : "light";
  setTheme(next);
  updateThemeToggleText()
});
setTheme(localStorage.getItem("theme") || "dark");
function handleScreenChange(e) {
  if (e.matches){
    getMoviebtn.innerHTML = "Get Movie"
  }else{
    getMoviebtn.innerHTML = `<img src="video_white.png" alt="" /> Get Movie`
  }
}

function updateThemeToggleText() {
  if (!lightMode) return;
  const isLight = getTheme() === "light";
  lightMode.textContent = isLight ? "Dark Mode" : "Light Mode";
}
function burgerPath() {
  const isLight = getTheme() === "light";
  return isLight ? "/burger-black.png" : "/burger-white.png";
}

function setBurgerIcon() {
  const burgerImg = headerBurger.querySelector("img");
  if (!burgerImg) return;
  burgerImg.src = burgerPath();
  
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;           
  localStorage.setItem("theme", theme);
  setLogoSrc("open"); 
  setBurgerIcon(); // 👈 add this
}

setTheme(localStorage.getItem("theme") || "dark");
setBurgerIcon(); // 👈 ensures it’s correct on first load

handleScreenChange(mq);
mq.addEventListener("change", handleScreenChange);


headerBurger.addEventListener("click", ()=>{
headerBurger.classList.toggle("hidden")
offScreenMenue.classList.toggle("active")

})

cancelBtn.addEventListener("click", ()=>{
offScreenMenue.classList.toggle("active")
headerBurger.classList.toggle("hidden")
})

const topFilms2000s = [
  "Slumdog Millionaire",
  "Two Distant Strangers",
  "Avatar",
  "Inception",
  "The Social Network",
  "The Avengers",
  "Interstellar",
  "1917",
  "Joker",
  "Everything Everywhere All at Once",
  "Oppenheimer",
  "The Wonderful Story of Henry Sugar",
  "Buffaloed",
  "Terror in Resonance",
  "Bodyguard series",
  "21",
  "Taken 2",
  "Taken 3",
  "Rose island",
  "Bad genius",
  "The accountant",
  "The accountant 2",
  "The order",
  "Companion",
  // new suggestions (films):
  "Source Code",
  "Looper",
  "Oblivion",
  "Upgrade",
  "Elysium",
  "Steve Jobs",
  "Moneyball",
  "The Founder",
  "Snowpiercer",
  "Coherence",
  "Annihilation",
  // anime movies:
  "Spirited Away",
  "Your Name",
  "Paprika",
  "Ghost in the Shell",
  "The Girl Who Leapt Through Time",
  "Perfect Blue",
  "Summer Wars",
  // comedy additions
  "Palm Springs",
  "Free Guy",
  "Scott Pilgrim vs. The World",
  "The Big Short",
  "Don't Look Up",
  "The Secret Life of Walter Mitty",
  "Little Miss Sunshine",
  "Crazy, Stupid, Love",
  "The Intern",
  "Thank You for Smoking"
];


function randomNum(){
   return Math.floor(Math.random()*topFilms2000s.length)
}

async function getData() {
  let index = Math.floor(Math.random()*topFilms2000s.length)
  let film = topFilms2000s[index]
  const url = `https://www.omdbapi.com/?t=${film}&apikey=${apiKey}`;
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    
    const result = await response.json();
    console.log(imdbLink + result.imdbID)
imdbBtn.addEventListener("click", (e)=>{
  e.target.href = imdbLink + result.imdbID
})
    movieTitle.textContent = result.Title
    movieInfo.textContent = result.Plot
    movieYear.textContent = result.Year
    rating.textContent = result.Ratings[0].Value
    genre.textContent = result.Genre
    movieimg.src = result.Poster
    mainContainer.classList.add("show")
    imdbBtn.classList.add("active")


    console.log(result);
  } catch (error) {
    console.error(error.message);
  }
}




getMoviebtn.addEventListener("click", ()=>{
    getData()
}
)

function resetApp(){
  // hide main content
  mainContainer.classList.remove("show");

  // clear displayed data
  movieTitle.textContent = "";
  movieInfo.textContent = "";
  movieYear.textContent = "";
  rating.textContent = "";
  genre.textContent = "";
  movieimg.removeAttribute("src");

  // deactivate IMDb button
  imdbBtn.classList.remove("active");
  imdbBtn.removeAttribute("href");
  imdbBtn.removeAttribute("target");
  imdbBtn.removeAttribute("rel");

  // close menu and show burger again
  offScreenMenue.classList.remove("active");
  headerBurger.classList.remove("hidden");

  // restore Get Movie button label per media query
  handleScreenChange(mq);
}

// attach to a Reset control in the menu if present
const resetBtn = document.querySelector(".reset");
if (resetBtn){
  resetBtn.addEventListener("click", (e)=>{
    e.preventDefault();
    resetApp();
  });
}
