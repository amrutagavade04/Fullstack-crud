import axios from "axios";
import { useState } from "react"

 function List_update(){

    const [name, setname] = useState('');
    const [age, setage] = useState('');
    const [id, setid] = useState('')

    function updatedata(){
        e.preventDefault()
        axios.put(`http://localhost:4000/${id}`, {name, age})
    }


    return(
        <>
        <form onSubmit={updatedata}>
            <input type="number" placeholder="enter id for update" onChange={(e)=>{setid(e.target.value)}}/>
        <input type="text" placeholder="enter your name" onChange={(e)=>{setname(e.target.value) }}/>
        <input type="number" placehoder="enter your age" onChange={(e)=>{setage(e.target.value)}}/>
        <button type="submit" value={"save"}/>
        </form>
        </>
    )
}
export default List_update