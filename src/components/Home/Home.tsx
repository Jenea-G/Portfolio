import { Nav } from "../Nav/Nav";
import { Portfolio } from "../Portfolio/Portfolio";
import { About } from "../About/About";

export function Home() {
    function handleOpen() {
        console.log("button clicked in nav")
        const dialogs = document.querySelectorAll("dialog");
        const dialog = [...dialogs].find(dialog => dialog.id === "About")
        if (dialog) dialog.showModal();
    }


    return (
        <>
            <Nav onOpen={handleOpen}></Nav>
            <About />
            <Portfolio />
        </>

    )
}