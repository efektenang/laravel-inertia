import { defineConfig } from "vite";
import laravel from "laravel-vite-plugin";
import react from "@vitejs/plugin-react";
import {
    nativephpMobile,
    nativephpHotFile,
} from "./vendor/nativephp/mobile/resources/js/vite-plugin.js";

export default defineConfig({
    plugins: [
        laravel({
            input: ["resources/js/app.tsx", "resources/css/app.css"],
            refresh: true,
            hotFile: nativephpHotFile(),
        }),
        react(),
        nativephpMobile(),
    ],
});
