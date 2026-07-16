$(document).ready(function () {
    // If user chose "Correct the CSV data and upload again", send them to check page (no errors)
    var redirectTarget = sessionStorage.getItem('pomRedirectAfterUpload')
    sessionStorage.removeItem('pomRedirectAfterUpload')
    var pathname = window.location.pathname || ''
    var basePath = '/3r/pom'
    if (pathname.indexOf('/3r/pom/file-upload/v2') === 0) {
        basePath = '/3r/pom/file-upload/v2'
    } else if (pathname.indexOf('/3r/pom/file-upload') === 0) {
        basePath = '/3r/pom/file-upload'
    }
    var path
    if (redirectTarget === 'check-packaging-data') {
        path = basePath + '/check-packaging-data'
    } else if (redirectTarget === 'summary-of-uploads') {
        path = basePath + '/summary-of-uploads'
    } else if (redirectTarget === 'packaging-report-template-error') {
        path = basePath + '/packaging-report-template-error'
    } else {
        path = basePath + '/check-packaging-data-error'
    }
    window.setTimeout(function () {
        location.href = path
    }, 2000)
})