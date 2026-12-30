const webpack = require('webpack')
const fs = require('fs')
const path = require('path')
const CopyPlugin = require('copy-webpack-plugin')

const { hasWebp } = require('./scripts/cover-loader.cjs')

const buildPath = path.resolve(__dirname, 'dev')

// The dev page: index.template.ejs with the bundle's script tag. Used instead
// of html-webpack-plugin, whose HTML minifier has open advisories and no fix.
const devPage = compiler => {
  const template = path.resolve(__dirname, 'index.template.ejs')
  compiler.hooks.thisCompilation.tap('devPage', compilation => {
    compilation.fileDependencies.add(template)
    compilation.hooks.processAssets.tap('devPage', () => {
      const { publicPath, filename } = compiler.options.output
      const script = `<script defer src="${publicPath}${filename}"></script>`
      const html = fs
        .readFileSync(template, 'utf8')
        .replace('</body>', `${script}</body>`)
      compilation.emitAsset('index.html', new webpack.sources.RawSource(html))
    })
  })
}

module.exports = () => ({
  entry: './src/app.js',
  resolve: {
    modules: [path.resolve(__dirname, 'src'), 'node_modules']
  },
  devServer: {
    hot: true,
    port: 3000,
    host: 'localhost',
    historyApiFallback: {
      disableDotRule: true
    }
  },
  devtool: 'eval',
  output: {
    filename: 'app.js',
    path: buildPath,
    publicPath: process.env.PUBLIC_PATH ?? '/'
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        loader: 'babel-loader',
        type: 'javascript/auto',
        resolve: {
          fullySpecified: false
        }
      },
      {
        test: hasWebp,
        loader: path.resolve(__dirname, 'scripts/cover-loader.cjs')
      },
      {
        test: /\.(jpg|png)$/,
        exclude: hasWebp,
        type: 'asset/resource',
        generator: {
          filename: '[name].[contenthash:32][ext]'
        }
      },
      { test: /\.(md|txt)$/, type: 'asset/source' },
      {
        test: /\.css$/,
        use: [
          { loader: 'style-loader' },
          {
            loader: 'css-loader',
            options: { modules: false, importLoaders: 1 }
          }
        ]
      }
    ]
  },
  plugins: [
    new webpack.HotModuleReplacementPlugin(),
    new CopyPlugin({
      patterns: [{ from: './src/www/', to: './' }]
    }),
    devPage
  ]
})
