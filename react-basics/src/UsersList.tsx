import { useEffect, useState } from "react";

type User = {
  id: number;
  name: string;
  email: string;
};

export default function UserList() {
  const [users, setUsers] = useState<User[]>([]);
  
  const [status, setStatus] = useState("Loading");
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadUsers() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
        );
        
        if (!response.ok) {
          const errorMessage = response.status + " " + response.statusText;
          setError(errorMessage);
          setStatus("Error");
          throw new Error(errorMessage);
        }
        
    
        const userData = await response.json()
         setUsers(userData);
        
        setStatus("Success");
      } catch(error) {
        setStatus("Error");
        const errorMessage: string = error.message
        setError(errorMessage)
      }
    }
    loadUsers();
  }, []);

     
       

  return (
    <>
      <h1>{status == "Error" ? `${status}: ${error}`  : status}</h1>
      <ul>
      {
        users.map((user)=>
        <li key= {user.id}>{user.id} - {user.name}</li>
        )
      }
      </ul>
    </>
  )

}
