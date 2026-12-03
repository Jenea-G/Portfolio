import logo from "../../assets/images/logo.svg";
import "./nav.css";

const Navigation = [
    { id: 2, title: "GitHub", url: "https://github.com/Jenea-G" },
    { id: 3, title: "LinkedIn", url: "https://www.linkedin.com/in/evgeniya-gurulea/" },
    { id: 4, title: "Behance", url: "https://www.behance.net/eugeniagurulea" },

];

// type Navigation = Array<Link>;

// type Link = {
//     id: number;
//     title: string;
//     url: string | undefined;
// }

type NavProps = {
    onOpen: () => void;
}

export function Nav({onOpen}:NavProps) {
    return (
        <nav>
            <div className="container">
                <div className="nav-flex">
                    <img src={logo} className="logo" alt="Evgeniya Gurulea Graphics Logo" />
                    <ul>
                        <button className="link" onClick={onOpen}>Briefly about..</button>
                        {Navigation.map(link => <li key={link.id}><a href={link.url} target="_blank">{link.title}</a></li>)}
                        <button>Fr</button>
                    </ul>
                </div>
            </div>
        </nav>
    )
}