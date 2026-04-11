#!/usr/bin/env powershell

# Test Report Generator Script
# This script helps generate and view Playwright and Allure reports

param(
    [ValidateSet("playwright", "allure", "both", "clean")]
    [string]$Report = "playwright",
    
    [switch]$Open
)

# Color codes
$Green = [System.ConsoleColor]::Green
$Yellow = [System.ConsoleColor]::Yellow
$Red = [System.ConsoleColor]::Red
$Cyan = [System.ConsoleColor]::Cyan

function Write-Success {
    param([string]$Message)
    Write-Host "✅ $Message" -ForegroundColor $Green
}

function Write-Info {
    param([string]$Message)
    Write-Host "ℹ️  $Message" -ForegroundColor $Cyan
}

function Write-Warning {
    param([string]$Message)
    Write-Host "⚠️  $Message" -ForegroundColor $Yellow
}

function Write-Error-Custom {
    param([string]$Message)
    Write-Host "❌ $Message" -ForegroundColor $Red
}

# Main Script
$ProjectRoot = Get-Location

Write-Info "Test Report Generator"
Write-Info "=====================`n"

# Clean reports if requested
if ($Report -eq "clean") {
    Write-Info "Cleaning reports..."
    
    if (Test-Path "playwright-report") {
        Remove-Item -Recurse -Force "playwright-report"
        Write-Success "Removed playwright-report/"
    }
    
    if (Test-Path "allure-report") {
        Remove-Item -Recurse -Force "allure-report"
        Write-Success "Removed allure-report/"
    }
    
    if (Test-Path "test-results") {
        Remove-Item -Recurse -Force "test-results"
        Write-Success "Removed test-results/"
    }
    
    if (Test-Path "allure-results") {
        Remove-Item -Recurse -Force "allure-results"
        Write-Success "Removed allure-results/"
    }
    
    if (Test-Path "screenshots") {
        Get-ChildItem "screenshots" -Filter "*.png" | Remove-Item -Force
        Write-Success "Cleared screenshots/"
    }
    
    Write-Success "All reports and results cleaned!`n"
    exit 0
}

# Run tests
Write-Info "Running tests..."
Write-Info "================`n"

$TestCommand = "npx playwright test"

Write-Host "$ $TestCommand`n"
Invoke-Expression $TestCommand

if ($LASTEXITCODE -ne 0) {
    Write-Error-Custom "Tests failed!"
    exit 1
}

Write-Success "Tests completed!`n"

# Generate Playwright Report
if ($Report -eq "playwright" -or $Report -eq "both") {
    Write-Info "Playwright HTML Report"
    Write-Info "======================`n"
    
    if (Test-Path "playwright-report") {
        Write-Success "Report ready at: playwright-report/index.html"
        
        if ($Open) {
            Write-Info "Opening report...`n"
            npx playwright show-report
        } else {
            Write-Info "Run 'npx playwright show-report' to view`n"
        }
    } else {
        Write-Error-Custom "Playwright report not found!"
    }
}

# Generate Allure Report
if ($Report -eq "allure" -or $Report -eq "both") {
    Write-Info "Allure Report"
    Write-Info "=============`n"
    
    if (-not (Test-Path "allure-results")) {
        Write-Warning "No allure-results found. Skipping Allure report generation."
        Write-Info "Ensure allure-playwright is configured in playwright.config.js`n"
    } else {
        # Check if Allure is installed
        $AllureCheck = & where.exe allure 2>&1
        if ($LASTEXITCODE -eq 0) {
            Write-Info "Generating Allure report..."
            & allure generate allure-results --clean -o allure-report
            
            if ($LASTEXITCODE -eq 0) {
                Write-Success "Allure report generated!"
                
                if ($Open) {
                    Write-Info "Opening Allure report...`n"
                    & allure open allure-report
                } else {
                    Write-Info "Run 'allure open allure-report' to view`n"
                }
            } else {
                Write-Error-Custom "Allure report generation failed!"
                Write-Warning "JAVA_HOME might not be set correctly"
            }
        } else {
            Write-Warning "Allure CLI not installed globally"
            Write-Info "Install with: npm install -g allure-commandline"
            Write-Info "Or visit: https://docs.qameta.io/allure/`n"
        }
    }
}

# Show screenshots
if (Test-Path "screenshots") {
    $Screenshots = @(Get-ChildItem "screenshots" -Filter "*.png" | Measure-Object).Count
    if ($Screenshots -gt 0) {
        Write-Success "Screenshots captured: $Screenshots"
        Write-Info "Location: screenshots/`n"
    }
}

Write-Success "Report generation complete!"
