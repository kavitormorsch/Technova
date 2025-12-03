import React, { useState, useEffect, useInsertionEffect } from "react";
import axios from "axios";

function App() {
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState({
    title: "",
    body: "",
    tags: "",
  });
  const [editingPost, setEditingPost] = useState(null);
  const [filter, setFilter] = useState({ title: "", tags: "" });

  useEffect(() => {
    axios
      .get("http://localhost:5000/posts")
      .then((response) => setPosts(response.data))
      .catch((error) => console.error("Erro ao buscar postagens:", error));
  }, []);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setNewPost((prevState) => ({ ...prevState, [name]: value }));
  };

  const handleInputFilterChange = (e) => {
    const { name, value } = e.target;
    setFilter((prevState) => ({ ...prevState, [name]: value }));
  };

  const handleAddPost = () => {
    const section = document.getElementById("addPost");

    axios
      .post("http://localhost:5000/posts", newPost)
      .then((response) => {
        setPosts([
          ...posts,
          {
            ...newPost,
            _id: response.data._id,
          },
        ]);
        setNewPost({ title: "", body: "", tags: "" });
        section.style.visibility = "hidden";
        scrollToSection("postList");
      })
      .catch((error) => console.error("Erro ao criar postagem:", error));
  };

  const handleFilterPost = () => {
    let queryString = `http://localhost:5000/posts?`;
    if (filter.title) {
      queryString += `title=${filter.title}`;
    }

    if (filter.tags) {
      queryString += `&tags=${filter.tags}`;
    }

    axios
      .get(queryString)
      .then((response) => setPosts(response.data))
      .catch((error) => console.error("Erro ao buscar postagens:", error));
  };

  const handleDeletePost = (id) => {
    axios
      .delete(`http://localhost:5000/posts/${id}`)
      .then((response) => {
        setPosts(posts.filter((post) => post._id !== id));
      })
      .catch((error) => console.error("Erro ao deletar post:", error));
  };

  const handleEditPost = (post) => {
    setEditingPost(post._id);
    setNewPost({
      title: post.title,
      body: post.body,
      tags: post.tags,
    });
    scrollToSection(`updatePost_${post._id}`);
  };

  const handleUpdatePost = () => {
    axios
      .patch(`http://localhost:5000/posts/${editingPost}`, newPost)
      .then((response) => {
        setPosts(
          posts.map((post) =>
            post._id === editingPost ? { ...post, ...newPost } : post,
          ),
        );
        setEditingPost(null);
        setNewPost({ title: "", body: "", tags: ""});
        scrollToSection("postList");
      })
      .catch((error) => console.error("Erro ao atualizar postagem:", error));
  };

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);

    if(sectionId == "addPost")
      section.style.visibility = "visible";

    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }

  };

  return (
    <div>
      <header>
        <h1 style={{ paddingLeft: "0.5em" }}>Blog</h1>
      </header>
      <div style={{ backgroundColor: "black", width: "100%", padding: "1em" }}>
        <span style={{ display: "flex", flexDirection: "row", alignItems: "start" }}>
          <input
            value={filter.title}
            onChange={handleInputFilterChange}
            type="text"
            name="title"
            placeholder="Pesquisar por titulo..."
            style={{
              backgroundColor: "white",
              color: "black",
              border: "none",
              padding: "0.5em",
              borderRadius: "5px",
              marginLeft: "5px",
              marginRight: "10px",
            }}
          />
          <input
            value={filter.tags}
            onChange={handleInputFilterChange}
            type="text"
            name="tags"
            placeholder="Pesquisar por tags..."
            style={{
              backgroundColor: "white",
              color: "black",
              border: "none",
              padding: "0.5em",
              borderRadius: "5px",
              marginLeft: "5px",
              marginRight: "10px",
            }}
          />
        </span>
        <button style={{ marginTop: "10px", marginLeft: "5px" }} onClick={handleFilterPost}>
          Pesquisar
        </button>
      </div>
      <nav style={{
          backgroundColor: "#f5f5f5",
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          padding: "10px",
        }}>
          <button onClick={() => scrollToSection("postList")} style={{ display: "flex" }}>Postagens</button>
        <button onClick={() => scrollToSection("addPost")} style={{ display: "flex" }}> Criar Postagem </button>
      </nav>

      <section id="postList">
        <h2 style={{paddingLeft: "0.8em"}}>Postagens do Blog</h2>
        {posts.length === 0 ? (
          <p style={{paddingLeft: "1.2em"}}>Sem postagens.</p>
        ) : (
          <ul
            style={{
              display: "flex",
              flexFlow: "Column",
                paddingLeft: "0px"
            }}
          >
            {posts.map((post, index) => (
              <li
                key={index}
                style={{
                  backgroundColor: "#f5f5f5",
                  display: "inline-block",
                  padding: "1em",
                  width: "100%",
                }}
              >
                <h3 style={{ padding: "0px" }}>{post.title}</h3>
                <p style={{ wordWrap: "break-word", textAlign: "justify" }}>{post.body}</p>
                <p style={{ marginRight: "10px", color: "dimgray",fontSize: "10px"}}>{post.tags}</p>
                <span
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "center",
                  }}
                >
                  <button onClick={() => handleDeletePost(post._id)}>
                    Deletar
                  </button>
                  <button onClick={() => handleEditPost(post)}>Editar</button>
                </span>
                {editingPost === post._id && (
                  <section
                    id={`updatePost_${post._id}`}
                    style={{ marginTop: "20px" }}
                  >
                    <h3>Atualizar Postagem</h3>
                    <input
                      type="text"
                      name="title"
                      value={newPost.title}
                      onChange={handleInputChange}
                      placeholder="Título da postagem"
                    />
                    <br />
                    <input
                      type="text"
                      name="body"
                      value={newPost.body}
                      onChange={handleInputChange}
                      placeholder="Corpo da postagem"
                    />
                    <br />
                    <input
                      type="text"
                      name="tags"
                      value= {newPost.tags}
                      onChange={handleInputChange}
                      placeholder="Tags da postagem"
                    />
                    <br />
                    <button onClick={handleUpdatePost}>
                      Salvar Alterações
                    </button>
                  </section>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
      <div style={{display:"flex", justifyContent:"center"}}>
        <section id="addPost" style={{backgroundColor: "#f5f5f5", display:"flex", flexDirection: "column", padding: "30px", visibility: "hidden", borderRadius: "10px"}}>
        <h2>Adicionar Nova Postagem</h2>
        <input
          type="text"
          name="title"
          value={newPost.title}
          onChange={handleInputChange}
          placeholder="Título da postagem"
          style={{justifySelf: "center"}}
        />
        <br />
        <textarea
          name="body"
          value={newPost.body}
          onChange={handleInputChange}
          placeholder="Corpo da postagem"
          style={{justifySelf: "center"}}
        />
        <br />
        <input
          type="text"
          name="tags"
          value={newPost.tags}
          onChange={handleInputChange}
          placeholder="Tags da postagem"
          style={{justifySelf: "center"}}
        />
        <br />
        <button onClick={handleAddPost} style={{justifySelf: "center"}}>Adicionar Postagem </button>
      </section></div>

    </div>
  );
}

export default App;
