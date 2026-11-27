import logo from "../../assets/images/logo.svg";
import "./nav.css";
const Navigation = [
    { id: 1, title: "Briefly about..", url: "" },
    { id: 2, title: "LinkedIn", url: "https://www.linkedin.com/in/evgeniya-gurulea/" },
    { id: 3, title: "Behance", url: "https://www.behance.net/eugeniagurulea" },

];

// type Navigation = Array<Link>;

// type Link = {
//     id: number;
//     title: string;
//     url: string | undefined;
// }

export function Nav() {
    return (
        <nav>
            <div className="container">
                <div className="nav-flex">
                    <img src={logo} className="logo" alt="Evgeniya Gurulea Graphics Logo" />
                    <ul>
                        {Navigation.map(link => <li key="link.id"><a href={link.url} target="_blank">{link.title}</a></li>)}
                        <button>Fr</button>
                    </ul>
                </div>
            </div>
        </nav>
    )
}