@echo off
echo ==========================================
echo  WeatherStack SaaS - Git Push Script
echo ==========================================
echo.

REM Check if git is installed
git --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Git is not installed on this system.
    echo Please download and install Git from:
    echo https://git-scm.com/download/win
    echo.
    pause
    exit /b 1
)

echo Git is installed. Proceeding with push...
echo.

REM Initialize git repository
echo [1/5] Initializing git repository...
git init
if errorlevel 1 (
    echo ERROR: Failed to initialize git repository
    pause
    exit /b 1
)
echo Done.
echo.

REM Add all files
echo [2/5] Adding all files to staging...
git add .
if errorlevel 1 (
    echo ERROR: Failed to add files
    pause
    exit /b 1
)
echo Done.
echo.

REM Commit changes
echo [3/5] Committing changes...
git commit -m "Initial commit: WeatherStack SaaS with glassmorphic design

- Current weather with real-time data from WeatherStack API
- 14-day forecast with interactive Recharts visualizations  
- Historical weather analysis with date range selection
- Marine weather conditions with GPS support
- Location lookup with autocomplete search
- Professional glassmorphic UI design
- Advanced filter and search functionality
- Responsive layout with sidebar navigation"
if errorlevel 1 (
    echo ERROR: Failed to commit changes
    pause
    exit /b 1
)
echo Done.
echo.

REM Add remote origin
echo [4/5] Adding remote repository...
git remote add origin https://github.com/srishti1234-jpg/weather-reporting-app.git 2>nul
git remote set-url origin https://github.com/srishti1234-jpg/weather-reporting-app.git
echo Done.
echo.

REM Push to origin
echo [5/5] Pushing to GitHub...
git branch -M main
git push -u origin main
if errorlevel 1 (
    echo.
    echo ERROR: Push failed. You may need to:
    echo 1. Check your internet connection
    echo 2. Authenticate with GitHub (browser will open)
    echo 3. Ensure you have write access to the repository
    pause
    exit /b 1
)

echo.
echo ==========================================
echo  SUCCESS! Project pushed to GitHub
echo ==========================================
echo Repository: https://github.com/srishti1234-jpg/weather-reporting-app.git
echo.
pause
