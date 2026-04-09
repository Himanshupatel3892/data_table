import React, { useState } from 'react'

const UserManagement = () => {
    const [user,setUsers] = useState([
        {id:1,name:"Jayanti Thakor",city:"Gandhinagar",age:25},
        {id:2,name:"Himanshu Patel",city:"Gandhinagar",age:23},
        {id:3,name:"Shubham Akhani",city:"Ahemdabad",age:20},
        {id:4,name:"Honey Parekh",city:"Rajkot",age:20},
        {id:5,name:"Janvi Patel",city:"Surat",age:19},
        {id:6,name:"Krish Tapodhan",city:"Surat",age:22},
        {id:7,name:"Vaishali Kaprupura",city:"Gandhinagar",age:20},
        {id:8,name:"Manvendrasing Solanki",city:"Modasa",age:23},
    ]);

    const [search,setSearch] = useState("");
    const [myCity,setMyCity] = useState("");

    const [sortField, setSortField] = useState("");
    const [sortOrder, setSortOrder] = useState("asc");

    // 🔽 Sorting
    const handleSort = (field) => {
        const order = sortField === field && sortOrder === "asc" ? "desc" : "asc";
        setSortField(field);
        setSortOrder(order);
    };

    // 🔥 DELETE FUNCTION
    const handleDelete = (id) => {
        const updatedUsers = user.filter((u) => u.id !== id);
        setUsers(updatedUsers);
    };

    // 🔍 Filter
    const filterUsers = user.filter((u)=>{
        const matchSearch =  u.name.toLowerCase().includes(search.toLowerCase())
        const filterCity = myCity === "" ? true : u.city === myCity;
        return matchSearch && filterCity;
    });

    // 🔼 Sort
    const sortedUsers = [...filterUsers].sort((a, b) => {
        if (!sortField) return 0;

        if (a[sortField] < b[sortField]) return sortOrder === "asc" ? -1 : 1;
        if (a[sortField] > b[sortField]) return sortOrder === "asc" ? 1 : -1;
        return 0;
    });

    // 🔥 UNIQUE CITY LIST
    const uniqueCities = [...new Set(user.map(u => u.city))];

  return (
    <div>
        <input 
            type="text" 
            placeholder='Search users.....' 
            value={search} 
            onChange={(e)=>setSearch(e.target.value)} 
        />
       
        <select value={myCity} onChange={(e)=>setMyCity(e.target.value)}>
            <option value="">All City</option>
            {
                uniqueCities.map((city, i)=>(
                    <option key={i} value={city}>{city}</option>
                ))
            }
        </select>

        <table border="1">
            <tr>
                <th onClick={()=>handleSort("id")}>Id 🔽</th>
                <th onClick={()=>handleSort("name")}>Name 🔽</th>
                <th onClick={()=>handleSort("city")}>City 🔽</th>
                <th onClick={()=>handleSort("age")}>Age 🔽</th>
                <th>Action</th>
            </tr>

            {
                sortedUsers.map((u)=>(
                    <tr key={u.id}>
                        <td>{u.id}</td>
                        <td>{u.name}</td>
                        <td>{u.city}</td>
                        <td>{u.age}</td>
                        <td>
                            <button onClick={()=>handleDelete(u.id)}>
                                Delete
                            </button>
                        </td>
                    </tr>
                ))
            }
        </table>
    </div>
  )
}

export default UserManagement