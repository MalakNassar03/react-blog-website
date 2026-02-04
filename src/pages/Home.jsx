import {Link} from "react-router-dom";

const Home = () => {
    return(
        <div>
            <div>
                <div className={"container"}>
                    <div className={"header_card"}>
                        <h1>Welcome to my blog</h1>
                        <p>This is a simple blog website created using React</p>
                       <div>
                        <Link className={"btn btn-light btn-lg"} to={"/posts"}>View All Posts</Link>
                       </div>
                    </div>
                </div>

                <div className={"container"}>
                    <div>Latest Posts</div>
                    <div className={"cards"}>
                        <div className={"card"}></div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home