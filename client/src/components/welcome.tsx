import { useEffect, useState } from "react";
import Button from "./button";

export default function Welcome() {
    const [status, setStatus] = useState("Are you Ready?");
    console.log("hello");
    useEffect(()=>{
        console.log("Inside Effect...");
    },[]);
    function handleStatus(){
        setStatus("Here we go");
        console.log(status);
    }
    return (
        <div className="welcome-banner">
            <h3>Welcome to Scranz</h3>
            <p>Be a part of the community</p>
            <p>{status}</p>
            <Button onClick = {handleStatus} text = {"Lets get started"}/>
        </div>
    );
}