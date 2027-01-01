# SkillForge
A practice game for freelance website designers. Customers are scripted (not real AI). Scores and earnings are simulated. Progress stays in your browser.

Students interview a fictional customer, negotiate a price, then independently develop and present a website using their own tools. The in-app website builder is optional beginner practice, not the main project submission. The current prototype can collect links and local file selections, but has no file-upload service and cannot automatically inspect a website, screenshot or ZIP; customer feedback is simulated from the project information entered.

## Publish on GitHub Pages (nothing to install)
1. Unzip the file and open the `skillforge` folder.
2. On github.com choose **New repository**, name it `skillforge`, make it Public, and create it.
3. Click **uploading an existing file**. Drag in everything inside the folder, including `.github`, then **Commit changes**.
4. Check the repository shows a `.github` folder. If not, choose **Add file > Create new file**, type `.github/workflows/deploy.yml` as the name, paste that file's contents, and commit.
5. Open **Settings > Pages** and set **Source** to **GitHub Actions**.
6. Open **Actions > Deploy to GitHub Pages > Run workflow**. A green tick means it worked, and the run shows your website link.

## Replace customer portraits
Put replacement portraits in `public/images/` and keep these filenames: `lakshmi.jpg`, `nadia.jpg`, `seojun.jpg`, and `kabir.jpg`. The app requests these exact paths; uploading images to the repository root does not make them available to the published site. Commit the changes to `main` and wait for the **Deploy to GitHub Pages** workflow to finish before checking the site again.
