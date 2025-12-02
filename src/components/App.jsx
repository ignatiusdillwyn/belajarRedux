import { useState } from 'react';
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, addName } from "../redux/actions";


export default function App() {
  const count = useSelector((state) => state.count);
  const names = useSelector((state) => state.names);
  const dispatch = useDispatch();
  let listNames = ''
  names.forEach(element => {
    listNames += element + ', ';
  });

  console.log('names ', names)
  return (
    <div className="app2">
      <h1>BELAJAR REDUX</h1>
      <p>Count: {count}</p>
      <button onClick={() => dispatch(increment())}>Increment</button>
      <button onClick={() => dispatch(decrement())}>Decrement</button>

      <p>Names: {listNames}</p>
      <button onClick={() => dispatch(addName("Siti"))}>Add Name</button>
    </div>
  );
}
//Link Belajarnya
//https://www.geeksforgeeks.org/web-tech/introduction-to-react-redux/
