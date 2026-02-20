$(document).ready(function () {
    // If user chose "Correct the CSV data and upload again", send them to check page (no errors)
    var redirectTarget = sessionStorage.getItem('pomRedirectAfterUpload')
    sessionStorage.removeItem('pomRedirectAfterUpload')
    var path = (redirectTarget === 'check-packaging-data')
        ? '/3r/pom/check-packaging-data'
        : '/3r/pom/check-packaging-data-error'
    window.setTimeout(function () {
        location.href = path
    }, 2000)
})