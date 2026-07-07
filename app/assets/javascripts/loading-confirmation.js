$(document).ready(function () {
  var pathname = window.location.pathname || ''
  var basePath = '/3r/pom'
  if (pathname.indexOf('/3r/pom/file-upload/v2') === 0) {
    basePath = '/3r/pom/file-upload/v2'
  } else if (pathname.indexOf('/3r/pom/file-upload') === 0) {
    basePath = '/3r/pom/file-upload'
  }
  window.setTimeout(function () {
    if (pathname.indexOf('/3r/pom/file-upload/v2') === 0) {
      location.href = '/3r/pom/file-upload/v2/summary-of-uploads'
      return
    }
    location.href = basePath + '/confirmation'
  }, 2000)
})
