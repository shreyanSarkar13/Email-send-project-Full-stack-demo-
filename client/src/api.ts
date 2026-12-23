const api_url = "http://localhost:6980";

export async function getBackendData(){
    const response = await fetch(`${api_url}/api/auth/register`);
    if(!response.ok)
        throw new Error("Backend Request Failed");
    const data = await response.text();
    return data;
}