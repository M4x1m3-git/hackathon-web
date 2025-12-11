module.exports = {
    content: [
        "./templates/**/*.twig",
        "./assets/**/*.js"
    ],
    theme: {
        extend: {
            transitionTimingFunction: {
                'out-expo': 'cubic-bezier(0.19, 1, 0.22, 1)',
            },
        },
    },
    safelist: [
        'transition', 'duration-300', 'ease-out',
        '-translate-y-1', 'shadow-xl',
    ],
    plugins: [],
}
