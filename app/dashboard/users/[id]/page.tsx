async function UserDetails({params}: { params: Promise<{id:string}>}) {
    const {id} = await params;
    return ( 
    <div>
        <h2>UserDetails for User {id}</h2>
    </div> );
}

export default UserDetails;