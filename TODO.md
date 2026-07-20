# TODO

## Upload automatic navigation after successful upload
- [ ] Inspect current UploadForm implementation
- [ ] Update `client/src/components/UploadForm.jsx` to use `useNavigate()`
- [ ] After successful upload, read `logFileId` from backend response
- [ ] Show "Log uploaded successfully. Redirecting..."
- [ ] Wait ~1 second before navigating to `/logs/:logFileId`
- [ ] If `logFileId` missing, show error and do not navigate
- [ ] If upload fails, remain on upload page and show error
- [ ] Ensure Upload button is disabled during upload and re-enabled after completion
- [ ] Ensure build/compilation succeeds

