import React, { use, useState } from 'react';
import { Link } from 'react-router';

const Users = ({usersPromise}) => {
    const initialUsers = use(usersPromise);
    console.log(initialUsers);
    const [users, setUsers] = useState(initialUsers);

    const handleAddUser = (e)=>{
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        console.log(name, email);

        const newUser = {name, email};

        //save data to db
        fetch('http://localhost:3000/users',{
            method: "POST",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(newUser)
        })
        .then(res=>res.json())
        .then(data=>{
            console.log("data added",data);
            if(data.insertedId){

                newUser._id = data.insertedId;
                const newUsers =[...users, newUser];
                setUsers(newUsers);

                alert('Users added successfully');
                e.target.reset();
            }
        })
    }

    const handleDeleteUser=(id)=>{
        console.log("delete a user", id);

        fetch(`http://localhost:3000/users/${id}`,{
        method: "DELETE",
        headers: {
          "content-type": "application/json"
        },
        // body: JSON.stringify(newUser) no need of delete
      })
      .then(res =>res.json())
      .then(data => {
          console.log("after delete", data);
          if(data.deletedCount){
            alert('delete successfully');

            //after delete - auto reload
            const remainningUsers = users.filter(user=>user._id !==id);
            setUsers(remainningUsers);

          }
        })
      
    }

    return (
        <div>
            <h1>Users Page</h1>
            <h2>Users : {users.length}</h2>
            <form onSubmit={handleAddUser}>
                <input type="text" name="name" id="" placeholder='Enter Name'/> <br />
                <input type="email" name="email" id="" placeholder='Enter Email'/> <br />
                <input type="submit" value="Add User"/>
            </form>

            <p>Users Collection List</p>
            <div>
                {
                    users.map(user=> 
                    <p key={user._id}>{user.name} - {user.email}
                      
                      <Link to={`/users/${user._id}`}>User Details</Link> 

                      <Link to={`/update/${user._id}`}>Edit User</Link> <br />
                      <button 
                      onClick={()=>handleDeleteUser(user._id)}>
                       Delete </button>
                    </p>)
                }
            </div>
        </div>
    );
};

export default Users;