import './App.css'

function App() {
  
  const name = getName();
  const age = 24;

  return (
    <div>
      <h1> Hello World! My name is {name},</h1>
      
      <h1> I am {age} years old now </h1>
    </div>
  );
}

function getName()
{
  return "Busayo";
}

// A component is a JavaScript function that returns a JSX

export default App
