import { useParams } from "react-router"

export default function Profile() {
    
    const params = useParams();

    console.log(params);

    return (
        <div>
            <h1>Profile Page</h1>
            <h2>#{params.id}</h2>
        </div>
    )
}