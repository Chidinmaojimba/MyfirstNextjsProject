const newUser = () => {
 
    const userPage = async () => {
   const res = await fetch('https://jsonplaceholder.typicode.com/users')
   const users = await res.json();
   }
    return ( 
        <main>
            <h1>hello</h1>
            <ul>
                {users.map(user => <li key={user.id}>{user.name}</li>)}
            </ul>
        </main>
     );
}
 
export default newUser;
