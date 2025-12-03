import axios from "axios"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

function List_add() {

    const [name, setname] = useState("")
    const [age, setage] = useState("")

    const navigate = useNavigate()

    function adddata() {
        axios.post('http://localhost:4000/', { name, age })
        alert("added successfully")

        setage("");
        setname("");
        navigate('/')
    }



    return (
        <div style={{display: 'flex', justifyContent: 'center', padding: '20px', alignItems:'center'}}>
            <form onSubmit={adddata} style={{border:'1px solid black', width:'320px', height:'170px', padding:'20px', display:'flex', justifyContent:'space-between', flexDirection:'column',borderRadius:'8px'}}>
                <input style={{height:'35px',padding:'5px',marginTop:'1px',borderRadius:'4px', border:'1px solid #bbb'}} type="text" value={name} placeholder="enter your name" onChange={(e) => { setname(e.target.value) }} />
                <input style={{height:'35px',padding:'5px',marginTop:'8px',borderRadius:'4px', border:'1px solid #bbb' }}type="number" value={age} placeholder="enter your age" onChange={(e) => { setage(e.target.value) }} /><br></br>
                <button style={{height:'35px', width:'90px', backgroundColor:'skyblue', border:'none', borderRadius:'4px', cursor:'pointer'}} value={"button"} >Button</button>
            </form>
        </div>
    )
}
export default List_add