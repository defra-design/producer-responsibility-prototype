$(document).ready(function () {
  var basePath = (window.location.pathname || '').indexOf('/3r/pom/file-upload') === 0
    ? '/3r/pom/file-upload'
    : '/3r/pom'
  window.setTimeout(function () {
    location.href = basePath + '/confirmation'
  }, 2000)
})
