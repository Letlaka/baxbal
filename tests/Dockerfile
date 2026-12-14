# Keep the browser image and Node driver on the same release.
FROM mcr.microsoft.com/playwright:v1.55.1-noble@sha256:2f29369043d81d6d69a815ceb80760f55e85f5020371ad06a4d996f18503ad1c
WORKDIR /guide
RUN npm install --no-save --no-audit --no-fund --ignore-scripts playwright@1.55.1
COPY index.html guide.css guide.js rounds.js roster.js identity.js eligibility.js *.png ./
COPY tests/localization.cjs tests/roster.cjs tests/closeout.cjs tests/
USER pwuser
