# SkillForge
A practice game for freelance website designers. Customers are scripted (not real AI). Scores and earnings are simulated. Progress stays in your browser.

## Publish on GitHub Pages (nothing to install)
1. Unzip the file and open the `skillforge` folder.
2. On github.com choose **New repository**, name it `skillforge`, make it Public, and create it.
3. Click **uploading an existing file**. Drag in everything inside the folder, including `.github`, then **Commit changes**.
4. Check the repository shows a `.github` folder. If not, choose **Add file > Create new file**, type `.github/workflows/deploy.yml` as the name, paste that file's contents, and commit.
5. Open **Settings > Pages** and set **Source** to **GitHub Actions**.
6. Open **Actions > Deploy to GitHub Pages > Run workflow**. A green tick means it worked, and the run shows your website link.
