export default function TaskList(){
    const tasks = [
        {id:1, title:"Learn React", completed:"completed"},
        {id:2, title:"Practice Typescript", completed:"pending"},
        {id:3, title:"Build a React Project", completed:"pending"}
    ];

    return(
        <div>
            <h2>My Tasks:</h2>
            {tasks.length === 0 ?(
                <p>No tasks available</p>
            ):tasks.map((task)=>(
                <div key={task.id}>
                    <h3><b>{task.title}</b></h3>
                    <h5>{task.completed}</h5>
                    <hr></hr>
                </div>
            ))}
        </div>
    );
}