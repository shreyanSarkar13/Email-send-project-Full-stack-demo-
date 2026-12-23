import { useEffect, useState } from "react";
import Button from "../components/button";

export default function LoginPage(){
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    async function showData(){
        try{
            const response = await fetch("http://localhost:6980/api/tasks");
            const data = await response.json();
            setData(data);
            console.log(data[0].name);
        }
        catch(error){
            console.log("Error occurred");
        }
    }
    return(
        <div className="welcome-banner">
            <h3>Please Log in to continue</h3>
            <Button onClick={showData} text= {"Log in"}/>
        </div>
    );
}