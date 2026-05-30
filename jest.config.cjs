module.exports = {
    testEnvironment: 'node',
    testMatch: ['**/src/**/*.test.js'],
    collectCoverageFrom: [
        'src/**/*.js',
        '!src/index.js'
    ],
    coveragePathIgnorePatterns: [
        '/node_modules/'
    ]
};
