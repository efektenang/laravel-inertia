import MainLayout from "@/Layouts/MainLayout";
import { EmailMarkdown } from "md-to-react-email";
import React from "react";

interface HomeProps {
    name: string;
}

export default function Home(props: HomeProps): React.JSX.Element {
    return <div>
        <h1 className="text-black">Testing {props.name}</h1>
        <EmailMarkdown markdown={`# Hello, World!`} />
    </div>;
}
