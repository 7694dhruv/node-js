const exprees = require('express');
const mongoose = require('mongoose');
const book = require("./model/book")
const port = 8001;

const app = exprees();
app.set('view engine', 'ejs');
app.use(exprees.urlencoded({ extended: true }));
app.use(exprees.static('Public'));

mongoose.connect('mongodb://localhost:27017/Bookstore')
    .then(() => console.log("mongodb conntected"))
    .catch((err) => console.log("skill problem", err))

app.get('/', (req, res) => {
    res.redirect("/add");
})
app.get('/add', (req, res) => {
    res.render("add");
})

app.post('/add', async (req, res) => {
    try {
        const { title, author, isbn, price, language, desc } = req.body

        const newBook = new book({
            title, author, isbn, price, language, desc
        })
        await newBook.save();

        res.redirect("/view");
    } catch (err) {
        console.log(err)
    }
})


app.get('/view', async (req, res) => {
    try {
        const books = await book.find();
        res.render("view", { books })

    } catch (err) {
        console.log(err)
    }
})

app.get('/edit/:id', async (req, res) => {
   const {id} = req.params
    try {
        const Book = await book.findById(id);
         if (!Book){
            return alert("book not found!");
        }
         res.render("edit", {Book});
    } catch (err) {
        console.log(err)
        
    }
})

app.post('/update/:id', async (req, res) => {
     
    try {
        const {id} = req.params
        const { title, author, isbn, price, language, desc } = req.body

        const updateBook = await book.findByIdAndUpdate(id, {
            title, author, isbn, price, language, desc
        })
   if (!updateBook){
            return alert("book not saved!");
        }
        res.redirect("/view");
    } catch (err) {
        console.log(err)
    }
})

app.post('/delete/:id', async (req, res) => {
    const {id} = req.params
    try {
        const deleteBook = await book.findByIdAndDelete(id);
        if (!deleteBook){
            return alert("book not found!");
        }
        res.redirect("/view");

    } catch (err) {
        console.log(err)
    }
})
app.listen(port, (err) => {
    if (err) {
        console.log("server error")
    }
    console.log(`server is running on http://localhost:${port}`)
});
