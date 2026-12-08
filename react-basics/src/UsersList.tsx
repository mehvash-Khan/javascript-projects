import { useDeferredValue, useEffect, useState } from "react";

type User = {
  id: number;
  name: string;
  email: string;
};

export default function UserList() {
  let [users, setUsers] = useState([]);
  let [loading, setLoading] = useState<Boolean>(false);
  let [status, setStatus] = useState("");
  let [error, setError] = useState("");

  useEffect(() => {
    async function loadUsers() {
      try {
        let response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
        );
        
        if (!response.ok) {
          let errorMessage = response.status + " " + response.statusText;
          setError(errorMessage);
          setStatus("Error");
          throw new Error(errorMessage);
        }
        setLoading(true);
    
        const userData = await response.json()
         setUsers(userData);
        console.log(users)
        setStatus("Success");
      } catch {
        console.log("Error- ", error);
      }
    }
    loadUsers();
  }, []);

     
       

  return (
    <>
      <h1>{loading ? status : "LOADING"}</h1>
      <ul>
      {
        users.map((user)=>
        <li>{user.id} - {user.name}</li>
        )
      }
      </ul>
    </>
  )

}
