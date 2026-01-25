@echo off
echo Generating Allure Report...
allure generate allure-results -o allure-report --clean
if %errorlevel% equ 0 (
    echo Allure report generated successfully!
    echo Opening report in browser...
    start allure-report/index.html
) else (
    echo Error: Failed to generate Allure report
    echo Make sure Allure CLI is installed globally: npm install -g allure-commandline
    pause
)
