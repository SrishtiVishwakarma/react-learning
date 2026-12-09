
import useFetch from "./hooks/useFetch";

function App() {

    const { data, loading, error } =
        useFetch("https://jsonplaceholder.typicode.com/users");

    if (loading) {
        return <h2>Loading...</h2>;
    }

    // data.map((user)=>{ console.log(user.name)});

    if (error) {
        return <h2>{error}</h2>;
    }

    return (
        <div>
            <h1>User Directory</h1>

            {data.map((user) => (
                <div key={user.id}>
                    <h3>{user.name}</h3>
                    <p>{user.email}</p>
                </div>
            ))}

        </div>
    );
}

export default App;
