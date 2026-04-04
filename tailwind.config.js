// tailwind.config.js

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./resources/**/*.blade.php",
        "./resources/js/**/*.jsx",
        "./resources/js/**/*.tsx", // Add this if you use TypeScript
        "./resources/js/**/*.js",
        "./resources/js/**/*.ts", // Add this if you use TypeScript
    ],
    theme: {
        extend: {},
    },
    plugins: [],
};
