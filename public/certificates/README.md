# Certificate images

Drop your certificate images in this folder. Each file name must match the
`image` path defined for that certificate in `src/components/Education.jsx`.

Expected files:

| Certificate                 | Issuer          | File name                       |
| --------------------------- | --------------- | ------------------------------- |
| Data Science for Beginners  | NASSCOM         | `data-science-nasscom.jpg`      |
| Data Analysis with Python   | Coursera        | `data-analysis-coursera.jpg`    |
| Data Analytics Workshop     | Jobaaj Learnings| `data-analytics-jobaaj.jpg`     |
| IoT                         | TOP Engineers   | `iot-top-engineers.jpg`         |

Notes:
- `.jpg`, `.png`, and `.pdf` images all work; if you use a different extension,
  update the matching `image` path in `src/components/Education.jsx`.
- Until an image is added, clicking the certificate shows a friendly
  "image not available yet" message instead of a broken image.
