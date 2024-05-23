// Import the base gulp node module
var gulp = require("gulp");

// Define the "images" task using dynamic imports
gulp.task('images', async () => {
  const webp = await import('gulp-webp');
  const avif = await import('gulp-avif');

  // Image conversion logic
  return gulp.src('src/assets/images/**/*.{jpg,png}')
    .pipe(webp.default())
    .pipe(gulp.dest('dist/assets/images'))
    .pipe(avif.default())
    .pipe(gulp.dest('dist/assets/images'));
});

// Define the default task to depend on the "images" task
gulp.task('default', gulp.series('images'));





