// v1-0-0 "Report packaging data" upload loading screen — 3-stage demo flow:
//   1st upload            -> packaging-report-template-error (column/template problem)
//   upload from there     -> check-packaging-data-error     (data errors)
//   continue + re-upload  -> summary-of-uploads
// Each page sets pomRedirectAfterUpload for the NEXT stage; default is stage 1.
document.addEventListener('DOMContentLoaded', function () {
  var redirectTarget = null
  try {
    redirectTarget = sessionStorage.getItem('pomRedirectAfterUpload')
    sessionStorage.removeItem('pomRedirectAfterUpload')
  } catch (e) {}

  var base = '/v1-0-0/producer/report-packaging'
  var path = base + '/packaging-report-template-error'
  if (redirectTarget === 'check-packaging-data-error') {
    path = base + '/check-packaging-data-error'
  } else if (redirectTarget === 'summary-of-uploads') {
    // In a resubmit (rejected/accepted replacement) the final screen shows both
    // the previous and new submissions instead of the normal single-file summary.
    var resubmit = false
    try { resubmit = sessionStorage.getItem('pomResubmit') === '1' } catch (e) {}
    path = base + (resubmit ? '/check-and-submit' : '/summary-of-uploads')
  } else if (redirectTarget === 'summary-of-uploads-clean') {
    // User chose to upload a new file from the summary — the replacement is clean,
    // so return to the summary with no errors or warnings.
    path = base + '/summary-of-uploads?clean=1'
  }

  window.setTimeout(function () { location.href = path }, 1200)
})
