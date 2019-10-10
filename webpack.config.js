const MiniCssExtractPlugin = require("mini-css-extract-plugin");

const config = {
    mode: "production",
    entry: ["./index.tsx"],
    output: {
        filename: "bundle.js"
    },

    devtool: "source-map",
    resolve: {
        extensions: [".ts", ".tsx", ".js"]
    },
    module: {
        rules: [{
                test: /\.tsx?$/,
                loader: "ts-loader",
                exclude: [/node_modules/]
            },
            {
                test: /\.scss$/,
                use: [
                    MiniCssExtractPlugin.loader,
                    {
                        loader: "css-loader"
                    },
                    {
                        loader: "sass-loader"
                    }
                ],
                exclude: [/node_modules/]
            }
        ]
    },
    plugins: [
        new MiniCssExtractPlugin({
            filename: "bundle.css"
        })
    ],
    devServer: {
        port: 8000
    }
};

module.exports = config;