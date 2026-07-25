const { src, dest, series, watch } = require('gulp')
const sass = require('gulp-sass')(require('sass'))
const concat = require('gulp-concat')
const htmlMin = require('gulp-htmlmin')
const autoprefixes = require('gulp-autoprefixer')
const cleanCSS = require('gulp-clean-css')
const svgSprite = require('gulp-svg-sprite')
const image = require('gulp-image')
const fonter = require('gulp-fonter')
const ttf2woff2 = require('gulp-ttf2woff2')
const babel = require('gulp-babel')
const uglify = require('gulp-uglify-es').default
const notify = require('gulp-notify')
const sourcemaps = require('gulp-sourcemaps')
const groupMedia = require('gulp-group-css-media-queries')
const del = require('del')
const browserSync = require('browser-sync').create()

const clean = () => {
    return del(['dist'])
}

const styles = () => {
    return src('src/sass/**/*.scss')
    .pipe(sourcemaps.init())
    .pipe(sass().on('error', sass.logError))
    .pipe(groupMedia())
    .pipe(concat('style.css'))
    .pipe(autoprefixes({
        cascade: false
    }))
    .pipe(cleanCSS({
        level: 2
    }))
    .pipe(sourcemaps.write())
    .pipe(dest('dist/css'))
    .pipe(browserSync.stream())
}

const htmlMinify = () => {
    return src('src/**/*.html')
    .pipe(htmlMin({
        collapseWhitespace: true
    }))
    .pipe(dest('dist'))
    .pipe(browserSync.stream())
}

const scripts = () => {
    return src([
        'src/js/header/**/*.js',
        'src/js/contacts.js'
    ])
    .pipe(sourcemaps.init())
    .pipe(babel({
        presets: ['@babel/env']
    }))
    .pipe(concat('scripts.js'))
    .pipe(uglify().on('error', notify.onError()))
    .pipe(sourcemaps.write())
    .pipe(dest('dist/js'))
    .pipe(browserSync.stream())
}

const svgSprites = () => {
    return src('src/images/svg/**/*.svg')
    .pipe(svgSprite({
        mode: {
            stack: {
                sprite: '../sprite.svg'
            }
        }
    }))
    .pipe(dest('dist/img'))
}
    

const watchFiles = () => {
    browserSync.init({
        server: {
            baseDir: 'dist'
        }
    })
    watch('src/**/*.html, htmlMinify')
    watch('src/sass/**/*.scss, styles')
    watch('src/images/svg/**/*.svg', svgSprites)
    watch('src/js/**/*.js', scripts)
}

const images = () => {
    return src([
        'src/images/**/*.jpg',
        'src/images/**/*.png',
        'src/images/*.svg'
    ])
    .pipe(image())
    .pipe(dest('dist/img'))
}

const fonts = () => {
    return src('src/fonts/*.*')
    .pipe(fonter({
        formats: ['woff', 'ttf']
    }))
    .pipe(ttf2woff2())
    .pipe(dest('dist/fonts'))
}

exports.styles = styles;
exports.fonts = fonts;
exports.scripts = scripts;
exports.htmlMinify = htmlMinify;
