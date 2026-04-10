import React, { useState, useEffect } from "react";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import Note from "./Note.jsx";
import CreateArea from "./CreateArea.jsx";

function App() {
  const [notes, setnotes] = useState([]);
  useEffect(() => {
    fetch("http://localhost:5000/notes")
      .then((res) => res.json())
      .then((data) => {
        setnotes(data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);
  async function addNote(note) {
    try {
      const response = await fetch("http://localhost:5000/notes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(note),
      });

      const savedNote = await response.json();

      setnotes((prevNotes) => {
        return [savedNote, ...prevNotes];
      });
    } catch (err) {
      console.log(err);
    }
  }
  async function deleteNote(id) {
    try {
      await fetch(`http://localhost:5000/notes/${id}`, {
        method: "DELETE",
      });

      setnotes((prevNotes) => {
        return prevNotes.filter((noteItem) => {
          return noteItem.id !== id;
        });
      });
    } catch (err) {
      console.log(err);
    }
  }
  return (
    <div>
      <Header />
      <CreateArea onAdd={addNote} />
      {notes.map((noteItem) => {
        return (
          <Note
            key={noteItem.id}
            id={noteItem.id}
            title={noteItem.title}
            content={noteItem.content}
            delete={deleteNote}
          />
        );
      })}
      <Footer />
    </div>
  );
}

export default App;
