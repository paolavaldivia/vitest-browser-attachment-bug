# Vitest Browser Mode Attachment Bug Reproduction

This is a minimal reproduction for a bug in Vitest where the `__vitest_attachment__` endpoint returns 404 errors when using browser mode with projects configuration.

## Steps to Reproduce

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the visual test:
   ```bash
   npm test

3. Open the browser UI and observe the test failure

4. **Expected:** Diff images should be displayed in the UI
   **Actual:** 404 errors in browser console for `/__vitest_attachment__` requests

   
<img width="416" height="279" alt="Screenshot 2025-12-16 at 19 10 27" src="https://github.com/user-attachments/assets/08c802cf-6639-4018-b06d-a1944dae6b17" />
