import React, { useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import { Fab } from "@mui/material";
import { Zoom } from "@mui/material";

function CreateArea(props) {
  const [expaneded, setexpanded] = useState(false);
  const [note, setnote] = useState({
    title: "",
    content: "",
  });

  function handlechange(event) {
    const { value, name } = event.target;
    setnote((prevNote) => {
      if (name === "title") {
        return {
          title: value,
          content: prevNote.content,
        };
      } else if (name === "content") {
        return {
          title: prevNote.title,
          content: value,
        };
      }
    });
  }
  function expand() {
    setexpanded(true);
  }
  return (
    <div>
      <form className="create-note">
        {expaneded ? (
          <input
            onChange={handlechange}
            name="title"
            placeholder="Title"
            value={note.title}
          />
        ) : null}
        <textarea
          onChange={handlechange}
          onClick={expand}
          name="content"
          placeholder="Take a note..."
          rows={expaneded ? "3" : "1"}
          value={note.content}
        />
        <Zoom in={expaneded ? true : false}>
          <Fab
            onClick={(event) => {
              event.preventDefault();

              if (!note.title && !note.content) {
                return;
              }

              props.onAdd(note);
              setnote({
                title: "",
                content: "",
              });
            }}
          >
            <AddIcon />
          </Fab>
        </Zoom>
      </form>
    </div>
  );
}

export default CreateArea;
