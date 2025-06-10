import React from "react";

const Whatsapp = () => {
    return (
        <a
            href="https://wa.me/6281310227944"
            target="_blank"
            rel="noopener noreferrer"
            className="fixed z-[100] bottom-12 right-12 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition duration-300"
            title="Contact Us"
        >
            <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                className="w-6 h-6"
                viewBox="0 0 16 16"
            >
                <path d="M13.601 2.326A7.9 7.9 0 0 0 8 0C3.589 0 0 3.589 0 8a7.946 7.946 0 0 0 1.137 4.16L0 16l3.946-1.035A7.926 7.926 0 0 0 8 16c4.411 0 8-3.589 8-8 0-2.12-.827-4.113-2.399-5.674zM8 14.563c-1.292 0-2.548-.351-3.65-1.008l-.262-.154-2.344.614.625-2.285-.17-.278A6.5 6.5 0 1 1 14.563 8c0 3.621-2.942 6.563-6.563 6.563z" />
                <path d="M12.091 9.328l-1.816-.503a.466.466 0 0 0-.447.119l-.647.663a5.257 5.257 0 0 1-2.49-2.49l.663-.647a.466.466 0 0 0 .119-.447l-.503-1.816a.462.462 0 0 0-.438-.32h-.464c-.253 0-.46.207-.46.46 0 4.304 3.492 7.796 7.796 7.796.253 0 .46-.207.46-.46v-.464a.462.462 0 0 0-.32-.438z" />
            </svg>
        </a>
    );
};

export default Whatsapp;
