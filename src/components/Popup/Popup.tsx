import { ReactNode } from "react";
import exit from "../../assets/images/icons/exit.svg";
import "./Popup.css";

type PopupProps = {
    title: string,
    id: string,
    children: ReactNode,
};

export function Popup({ title, id, children}: PopupProps) {

    function closePopup() {
        const dialogs = document.querySelectorAll("dialog");
        const dialog = Array.from(dialogs).find(dialog => dialog.id === id)

        if (dialog) dialog.close();
    }

    return (
        <dialog
            id={id}
            className="popup"
            onClick={(event) => {
                if (event.target === event.currentTarget) {
                    closePopup();
                }
            }}>
            <Header onCloseClick={closePopup} title={title} />
            <div className="popup__content">
                {children}
            </div>

        </dialog>
    )
}

type HeaderProps = {
    onCloseClick: () => void;
    title: string;
};

function Header({ onCloseClick, title }: HeaderProps) {
    return (
        <div className="popup__heading">
            <h1>{title}</h1>
            <button
                className="heading__close-btn"
                onClick={onCloseClick}
            >
                <img src={exit} alt="close popup" />
            </button>
        </div>
    );
}