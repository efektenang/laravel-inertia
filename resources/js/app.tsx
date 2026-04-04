import "./bootstrap";

import { createInertiaApp } from "@inertiajs/react";
import { createRoot } from "react-dom/client";
import "../css/app.css";
import MainLayout from "./Layouts/MainLayout";

createInertiaApp({
    title: (title) => title ? `${title} - Laravel Inertia` : 'Laravel Inertia',
    resolve: (name) => {
        const pages = import.meta.glob("./Pages/**/*.tsx", { eager: true });
        let page: any = pages[`./Pages/${name}.tsx`];
        page.default.layout ||= (page: any) => <MainLayout children={page} />;
        return page;
    },
    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />);
    },
    progress: {
        delay: 250,
        color: '#195fff',
        includeCSS: true,
        showSpinner: false,
    },
});
