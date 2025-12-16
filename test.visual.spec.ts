import { expect, test } from 'vitest';

test('visual regression test 2', async () => {
  // Create a simple div with some content
  const div = document.createElement('div');
  div.style.width = '200px';
  div.style.height = '100px';
  div.style.backgroundColor = 'red';
  div.style.color = 'white';
  div.style.padding = '20px';
  div.textContent = 'This is a failing test';
  document.body.appendChild(div);

  // This will fail, because the baseline was created with a different text content
  await expect(div).toMatchScreenshot();

  // Cleanup
  document.body.removeChild(div);
});

