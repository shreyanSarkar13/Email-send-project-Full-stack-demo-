import { useState } from "react";
export default function ContactForm() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] =useState("");

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>){
        e.preventDefault();
        const formData = {
            name: name,
            email: email,
            message: message
        }
        try{
            const response = await fetch(
                "http://localhost:6980/api/contact",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(formData)
                }
            );
            const data = await response.json();
            console.log(data);
        }
        catch(error){
            console.error(error);
        }
    }

    return (
        <div className="contact-card">
            <h3>Let's get in touch...</h3>
            <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-field">
                    <label>Name:</label>
                    <input type="text" value ={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div className="form-field">
                    <label>Email Address:</label>
                    <input type="text" value ={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="form-field">
                    <label>Message:</label>
                    <textarea placeholder="Type in your message" value ={message} onChange={(e) => setMessage(e.target.value)} />
                </div>
                 <button type="submit">
                    Send message
                </button>
            </form>
        </div>
    );
}