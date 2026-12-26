import { useState } from "react";
import ShowModal from "./ShowModal";

export default function ContactForm() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");
    const [successModal, setSuccessModal] = useState(false);
    const [errorModal, setErrorModal] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setLoading(true); // SET LOADING TO TRUE WHEN BUTTON IS CLICKED
        setName("");
        setEmail("");   // RESETTING ALL THE FIELDS AFTER SUBMITTING THE FORM
        setMessage("");
        setSuccess(""); // SET THE SUCCESS STATUS TO DEFAULT AFTER EVERY SUBMIT
        setError(""); // SET THE ERROR STATUS TO DEFAULT AFTER EVERY SUBMIT
        const formData = {
            name: name,
            email: email,
            message: message
        }
        try {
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

            if (!response.ok) {
                throw new Error(data.message);
            }
            console.log(data)
            setSuccess(data.message); //SET THE SUCCESS MESSAGE
            setSuccessModal(true);  // SET SUCCESS MODAL TO TRUE
        }
        catch (error) {
            if (error instanceof Error) {
                setError(error.message);
            } else {
                setError("Something went wrong");
            }
        }
        finally {
            setLoading(false); // SET LOADING TO FALSE WHEN EXECUTION IS FINISHED
        }
    }

    return (
        <div className="contact-card">
            <h3>Let's get in touch...</h3>
            <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-field">
                    <label>Name:</label>
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div className="form-field">
                    <label>Email Address:</label>
                    <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="form-field">
                    <label>Message:</label>
                    <textarea placeholder="Type in your message" value={message} onChange={(e) => setMessage(e.target.value)} />
                </div>
                <button type="submit" disabled={loading}>
                    {loading ? "Sending..." : "Send Message"}
                </button>
                {/*{success && (<p className="success-message">{success}</p>)}*/}             
                {error && (<p className="error-message">{error}</p>)}
                {successModal && <ShowModal onClose={() => setSuccessModal(false)}/>}
            </form>
        </div>
    );
}