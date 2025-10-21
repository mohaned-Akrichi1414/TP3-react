/*
import React, { useState } from "react";


function Bienvenue({ nom }) {
  return <h1>Bienvenue, {nom} !</h1>;
}


function Compteur() {
  const [compteur, setCompteur] = useState(0);

  return (
    <div>
      <h2>Compteur : {compteur}</h2>
      <button onClick={() => setCompteur(compteur + 1)}>Incrémenter</button>
      <button onClick={() => setCompteur(compteur - 1)}>Décrémenter</button>
    </div>
  );
}

function Formulaire() {
  const [nom, setNom] = useState("");

  const handleClick = () => {
    alert(`Bonjour, ${nom} !`);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Entrez votre nom"
        value={nom}
        onChange={(e) => setNom(e.target.value)}
      />
      <button onClick={handleClick}>Saluer</button>
    </div>
  );
}

// Composant ListeCourses
function ListeCourses() {
  const [article, setArticle] = useState("");
  const [liste, setListe] = useState([]);

  const ajouterArticle = () => {
    if (article.trim() !== "") {
      setListe([...liste, article]);
      setArticle("");
    }
  };

  return (
    <div>
      <h2>Liste de courses</h2>
      <input
        type="text"
        placeholder="Ajouter un article"
        value={article}
        onChange={(e) => setArticle(e.target.value)}
      />
      <button onClick={ajouterArticle}>Ajouter</button>

      <ul>
        {liste.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}


function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <Bienvenue nom="Mohaned" />
      <hr />
      <Compteur />
      <hr />
      <Formulaire />
      <hr />
      <ListeCourses />
    </div>
  );
}

export default App;
*/
import React, { useState } from 'react';
import './App.css';
function TodoApp() {
// Déclare un tableau d'état `todos` pour stocker les tâches
const [todos, setTodos] = useState([]);
const [task, setTask] = useState("");
// Variable pour saisir la tâche
// Fonction pour ajouter une tâche
const addTask = () => { if (task.trim() !== "") {
setTodos([...todos, { id: Date.now(), text: task, completed: false }]); setTask("");
// Réinitialiser le champ de saisie
}
};
// Fonction pour marquer une tâche comme complétée
const toggleCompletion = (id) => {
setTodos(todos.map(todo => todo.id === id ?
{ ...todo, completed: !todo.completed } : todo )); };
// Fonction pour supprimer une tâche
const deleteTask = (id) => {
setTodos(todos.filter(todo => todo.id !== id));
};
return (
<div className="todo-app">
<h1>Todo List</h1>
<input type="text" value={task} onChange={(e) => setTask(e.target.value)}
placeholder="Ajouter une tâche" />
<button onClick={addTask}>Ajouter</button>
<ul>
{todos.map(todo => (
<li key={todo.id} className={todo.completed ? 'completed' : ''}>

<span onClick={() => toggleCompletion(todo.id)}>{todo.text}</span>
<button onClick={() => deleteTask(todo.id)}>Supprimer</button>
</li> ))}
</ul>
</div>
);
}
function App() {
return ( <div className="App"> <TodoApp /> </div> );
}
export default App;