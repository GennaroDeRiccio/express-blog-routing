const express = require("express");

const app = express();
const port = 3000;

const postsRouter = require("./routers/posts");

app.use(express.static("public"));

app.get("/", (req, res) => {
  res.json({ status: "Server del mio blog" });
});

const post = [
  {
    titolo: "HTML",
    contenuto: "Post sui vari contenuto del modulo Boolean: HTML",
    immagine: "public/img/posts/html.png",
    tags: ["#header", "#body", "#footer"],
  },

  {
    titolo: "CSS",
    contenuto: "Post sui vari contenuto del modulo Boolean: CSS",
    immagine: "public/img/posts/css.jpeg",
    tags: ["#style", "#bg-color"],
  },

  {
    titolo: "JavaScript",
    contenuto: "Post sui vari contenuto del modulo Boolean: JAVASCRIPT",
    immagine: "public/img/posts/js.png",
    tags: ["#dom", "#if", "#for"],
  },

  {
    titolo: "React",
    contenuto: "Post sui vari contenuto del modulo Boolean: REACT",
    immagine: "public/img/posts/react.png",
    tags: ["#useState", "#useEffect"],
  },

  {
    titolo: "Express.js",
    contenuto: "Post sui vari contenuto del modulo Boolean: EXPRESS.JS",
    immagine: "public/img/posts/express.png",
    tags: ["#app", "#server"],
  },
];

app.get("/bacheca", (req, res) => {
  res.json(post);
});

app.use("/posts", postsRouter);

app.listen(port, () => {
  console.log("Applicazione partita.");
});
