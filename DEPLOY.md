# AeroRoll - GitHub Deployment Guide

Follow these step-by-step instructions to initialize a Git repository for your project, push it to GitHub, and deploy it live on the web for free using **GitHub Pages**.

---

## 📋 Prerequisites
1. **Verify Git is Installed:** Open your command prompt/terminal and check the version:
   ```bash
   git --version
   ```
   If it returns `git version x.x.x`, you are ready. If not, download and install it from [git-scm.com](https://git-scm.com/).
2. **GitHub Account:** Register at [github.com](https://github.com/).

---

## ⚙️ Step 0: Git Configuration (One-time Setup)
If this is your first time using Git on this computer, you **must** configure your identity. Git attaches this information to your commits so everyone knows who wrote the code.

Run these two commands in your terminal (replace with your details):
```bash
# Sets your commit display name
git config --global user.name "Your Name"

# Sets your commit contact email (should match your GitHub email)
git config --global user.email "your.email@example.com"
```

---

## 🛠️ Step 1: Initialize Git and Commit Locally

Navigate to your project folder (`d:\Anti_Gravity_appbuild`) in your command prompt/terminal, and run these step-by-step:

1. **Initialize Git Repository:**
   ```bash
   git init
   ```
   *What this does:* Creates a hidden `.git` folder in your project. This marks the folder as a Git workspace to track code changes.

2. **Stage All Project Files:**
   ```bash
   git add .
   ```
   *What this does:* Stages (prepares) all files in the directory to be committed. It automatically ignores files listed in your `.gitignore` file.

3. **Check the Staging Status (Optional but helpful):**
   ```bash
   git status
   ```
   *What this does:* Shows you a list of green-colored files that are staged and ready to be committed.

4. **Commit the Changes:**
   ```bash
   git commit -m "Initial commit: AeroRoll Release"
   ```
   *What this does:* Saves a snapshot of your staged files locally. The `-m` stands for "message", which describes what changes are in this snapshot.

---

## 🌐 Step 2: Create a Repository on GitHub

1. Go to [github.com/new](https://github.com/new) (log in if prompted).
2. Enter a **Repository name** (e.g., `aeroroll-dice-roller`).
3. Set the repository visibility to **Public** *(required for free-tier GitHub Pages deployments)*.
4. **CRITICAL:** Do **not** check the boxes to add a README, `.gitignore`, or License (as we have already created these locally).
5. Click the green **Create repository** button.

---

## 🚀 Step 3: Link Local Project and Push to GitHub

Under the section **"…or push an existing repository from the command line"** on the GitHub page, run these commands in your terminal:

1. **Set Local Branch to Main:**
   ```bash
   git branch -M main
   ```
   *What this does:* Sets your primary branch name to `main` (older Git versions default to `master`, but `main` is the modern standard used by GitHub).

2. **Connect Local Repo to GitHub (Remote):**
   Replace `<your-username>` with your actual GitHub username and run:
   ```bash
   git remote add origin https://github.com/<your-username>/aeroroll-dice-roller.git
   ```
   *What this does:* Creates a link between your local folder and the remote repository you just created on GitHub. The name of this link is set to `origin`.

3. **Push the Files to GitHub:**
   ```bash
   git push -u origin main
   ```
   *What this does:* Uploads all your local snapshots (commits) from the `main` branch to the `origin` server (GitHub). The `-u` flag sets this as the default upstream branch for future quick push/pull operations (so next time you can just type `git push`).

   *First-time Authentication Tip:* 
   When you run this command, a browser popup will appear asking you to log in to GitHub. Click **Sign in with your browser**, complete the login steps in Chrome/Firefox, and the upload will proceed automatically. You will see lines like `Writing objects: 100%...` when done.

---

## ⚡ Step 4: Deploy Live on GitHub Pages

1. Navigate to your new repository page on GitHub.
2. Click on the ⚙️ **Settings** tab at the top of the repository options.
3. On the left sidebar menu, scroll down and click on **Pages** (under the "Code and automation" section).
4. Under the **Build and deployment** section:
   * **Source:** Select `Deploy from a branch` from the dropdown list.
   * **Branch:** Click the dropdown that currently says `None`, select `main`, and keep folder as `/ (root)`.
5. Click the **Save** button.
6. Wait 1 to 2 minutes for the deployment script to run in the background.
7. Refresh the page. You will see a green banner at the top of the **GitHub Pages** settings pane:
   > **Your site is live at:** `https://<your-username>.github.io/aeroroll-dice-roller/`

Click the URL in the banner to visit and share your live 3D Dice Roller web app!
