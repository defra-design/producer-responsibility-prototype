$(document).ready(function () {
    // If user chose "Correct the CSV data and upload again", send them to check page (no errors)
    var redirectTarget = sessionStorage.getItem('pomRedirectAfterUpload')
    sessionStorage.removeItem('pomRedirectAfterUpload')
    var basePath = (window.location.pathname || '').indexOf('/3r/pom/file-upload') === 0
        ? '/3r/pom/file-upload'
        : '/3r/pom'
    var path
    if (redirectTarget === 'check-packaging-data') {
        path = basePath + '/check-packaging-data'
    } else if (redirectTarget === 'summary-of-uploads') {
        path = basePath + '/summary-of-uploads'
    } else {
        path = basePath + '/check-packaging-data-error'
    }
    window.setTimeout(function () {
        location.href = path
    }, 2000)
})