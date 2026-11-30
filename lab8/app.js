const express = require("express");
const app = express();
app.use(express.json());

const posts = []

app.post("/posts", (req, res)=>{

    const post = {
        id : posts.length + 1,
        title : req.body["title"],
        content : req.body["content"],
        comments : []
    }
    console.log('adding this new post')
    posts.push(post)
    console.log(posts)

    res.status(201)
    res.end()
})

app.get("/posts", (req, res)=>{

    res.status(200).json(posts)

})

app.get("/posts/:id", (req, res)=>{
    const id = Number(req.params["id"])
    const post = posts.find(p => p.id == id)
    if(!post){
        return res.status(404).json({message : "post not found"})
    }
    res.json(post)
})

app.put("/posts/:id", (req, res)=>{

    const id = Number(req.params.id)
    const post = posts.find(p => p.id == id)
    if(!post){
        return res.status(404).json({message : "post not found"})
    }
    post.title = req.body["title"]
    post.content = req.body["content"]
    res.json(post)
})

app.delete("/posts/:id", (req, res)=>{

    const id = Number(req.params.id)

    const postIndex = posts.findIndex(p => p.id == id)

    if(postIndex === -1){
        return res.status(404).json({message : "post not found"})
    }

    posts.splice(postIndex, 1)

    res.status(200).json({message : "post deleted"})

})

app.get("/posts/:id/comments", (req, res)=>{

    const id = Number(req.params.id)
    const post = posts.find(p => p.id == id)

    if(!post){
        return res.status(404).json({message : "post not found"})
    }
    res.json(post.comments)
})

app.post("/posts/:id/comments", (req, res)=>{

    const id = Number(req.params.id)
    const post = posts.find(p => p.id == id)
    if(!post){
        return res.status(404).json({message : "post not found"})
    }

    const comment = {
        id : post.comments.length + 1,
        content : req.body["content"]
    }
    post.comments.push(comment)
    res.status(201).json(comment)

})

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});