import { useState, useCallback, useEffect,useRef } from "react";
import "./App.css";

function App() {
  const [length, setLength] = useState(6);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [characterAllowed, setCharacterAllowed] = useState(false);
  const [password, setPassword] = useState("");
   /*
  hook 
  useRef:- is a React hook that gives you a box (an object)
   where you can store a value that does not re-render the
    component when it changes.
   */
  // useRef hook
  const passwordRef = useRef(null);

  /*
  hook
   useCallback :- is a React hook that remembers a function so that it doesn’t get 
   recreated on every render. It helps improve performance by preventing unnecessary 
   re-renders of child components.
   */
  
  const password_generator = useCallback(() => {
    let password = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numberAllowed) str += "0123456789";
    if (characterAllowed) str += "!@#$%^~";
    
    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length) + 1;
      password += str.charAt(char);
    }
    setPassword(password);
  }, [length, numberAllowed, characterAllowed, setPassword]);

  // copy password 
  const copyPasswordToClipbord = useCallback(()=>{
    passwordRef.current?.select()
    passwordRef.current?.setSelectionRange(0,4)
    window.navigator.clipboard.writeText(password)
    alert("Password copied successfuly!")
  },[password])
  
  /*
  hook 
  useEffect is a React hook that lets you perform side effects in your
   functional components, like fetching data, updating the DOM,
    or subscribing to events."
   */
  useEffect(()=>{
    password_generator()
  },[length, numberAllowed, characterAllowed, password_generator]);

  return (
    <div>
      <div
        className="w-full max-w-md mx-auto shadow-md
       rounded-lg px-4 py-3 my-8 text-orange-500 bg-gray-700"
      >
        <h1 className=" text-4xl text-center text-white my-3">
          Password Generator
        </h1>

        <div className="flex shadow rounded-lg overflow-hidden mb-4">
          <input
            type="text"
            value={password}
            className=" bg-white outline-none w-full py-2 px-3 text-2xl"
            placeholder="Password"
            readOnly
            ref={passwordRef}
          />
          <button onClick={copyPasswordToClipbord} className="bg-blue-500 text-white px-3 py-2 cursor-pointer">
            Copy
          </button>
        </div>

        <div className="flex text-sm gap-x-2">
          <div className="flex items-center gap-x-1 ">
            <input
              type="range"
              min={6}
              max={16}
              value={length}
              className="cursor-pointer"
              onChange={(e) => {
                setLength(e.target.value);
              }}
            />
            <label>Length: {length}</label>
          </div>
          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              defaultChecked={numberAllowed}
              id="numberInput"
              onChange={() => {
                setNumberAllowed((prev) => !prev);
              }}
            />
            <label>Numbers</label>
          </div>
          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              defaultChecked={characterAllowed}
              id="characterInput"
              onChange={() => {
                setCharacterAllowed((prev) => !prev);
              }}
            />
            <label>Characters</label>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
