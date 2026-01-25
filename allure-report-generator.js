const fs = require('fs');
const path = require('path');

// Read project name from package.json
const packageJson = JSON.parse(fs.readFileSync(path.join(__dirname, 'package.json'), 'utf-8'));
const projectName = packageJson.name || 'Test Project';

// Read all result files from allure-results folder
const resultsFolder = path.join(__dirname, 'allure-results');
const reportFolder = path.join(__dirname, 'allure-report');

if (!fs.existsSync(resultsFolder)) {
  console.log('No allure-results folder found. Skipping report generation.');
  process.exit(0);
}

// Create report folder if it doesn't exist
if (!fs.existsSync(reportFolder)) {
  fs.mkdirSync(reportFolder, { recursive: true });
}

// Read all JSON result files
const files = fs.readdirSync(resultsFolder).filter(f => f.endsWith('-result.json'));
const results = files.map(file => {
  const content = fs.readFileSync(path.join(resultsFolder, file), 'utf-8');
  return JSON.parse(content);
});

// Calculate statistics
let passed = 0, failed = 0, skipped = 0, total = 0;
results.forEach(result => {
  total++;
  if (result.status === 'passed') passed++;
  else if (result.status === 'failed') failed++;
  else if (result.status === 'skipped') skipped++;
});

const startTime = Math.min(...results.map(r => r.start || Date.now()));
const endTime = Math.max(...results.map(r => r.stop || Date.now()));
const duration = endTime - startTime;

// Generate HTML report
const htmlReport = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Allure Test Report</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            padding: 20px;
        }
        .container {
            max-width: 1200px;
            margin: 0 auto;
            background: white;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            overflow: hidden;
        }
        .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 30px;
            text-align: center;
        }
        .header h1 {
            font-size: 2.5em;
            margin-bottom: 10px;
        }
        .stats {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
            gap: 20px;
            padding: 30px;
            background: #f5f5f5;
        }
        .stat-box {
            background: white;
            padding: 20px;
            border-radius: 8px;
            text-align: center;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        .stat-number {
            font-size: 2em;
            font-weight: bold;
            margin-bottom: 5px;
        }
        .stat-label {
            color: #666;
            font-size: 0.9em;
        }
        .passed { color: #52c41a; }
        .failed { color: #f5222d; }
        .skipped { color: #faad14; }
        .total { color: #1890ff; }
        .tests {
            padding: 30px;
        }
        .test-item {
            border: 1px solid #e8e8e8;
            border-radius: 5px;
            margin-bottom: 15px;
            overflow: hidden;
        }
        .test-header {
            padding: 15px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            cursor: pointer;
            background: #f9f9f9;
        }
        .test-header:hover {
            background: #f0f0f0;
        }
        .test-title {
            flex: 1;
            display: flex;
            align-items: center;
            gap: 10px;
        }
        .status-badge {
            width: 12px;
            height: 12px;
            border-radius: 50%;
            display: inline-block;
        }
        .status-badge.passed { background: #52c41a; }
        .status-badge.failed { background: #f5222d; }
        .status-badge.skipped { background: #faad14; }
        .test-duration {
            color: #999;
            font-size: 0.9em;
        }
        .test-body {
            padding: 15px;
            background: white;
            display: none;
            border-top: 1px solid #e8e8e8;
        }
        .test-body.show {
            display: block;
        }
        .test-details {
            margin-bottom: 10px;
        }
        .test-details strong {
            display: block;
            margin-bottom: 5px;
            color: #333;
        }
        .test-details p {
            color: #666;
            margin-left: 10px;
            white-space: pre-wrap;
            word-break: break-word;
            font-family: 'Courier New', monospace;
            font-size: 0.9em;
        }
        .footer {
            background: #f5f5f5;
            padding: 20px;
            text-align: center;
            color: #999;
            font-size: 0.9em;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>📊 Allure Test Report</h1>
            <p>${projectName}</p>
            <p style="font-size: 0.9em; margin-top: 10px; opacity: 0.9;">Playwright Test Results</p>
        </div>
        
        <div class="stats">
            <div class="stat-box">
                <div class="stat-number total">${total}</div>
                <div class="stat-label">Total Tests</div>
            </div>
            <div class="stat-box">
                <div class="stat-number passed">${passed}</div>
                <div class="stat-label">Passed</div>
            </div>
            <div class="stat-box">
                <div class="stat-number failed">${failed}</div>
                <div class="stat-label">Failed</div>
            </div>
            <div class="stat-box">
                <div class="stat-number skipped">${skipped}</div>
                <div class="stat-label">Skipped</div>
            </div>
            <div class="stat-box">
                <div class="stat-number">${(passed / total * 100).toFixed(1)}%</div>
                <div class="stat-label">Success Rate</div>
            </div>
        </div>

        <div class="tests">
            <h2 style="margin-bottom: 20px;">Test Results</h2>
            ${results.map((result, index) => `
                <div class="test-item">
                    <div class="test-header" onclick="toggleDetails(${index})">
                        <div class="test-title">
                            <span class="status-badge ${result.status}"></span>
                            <span>${result.name}</span>
                        </div>
                        <div class="test-duration">${((result.stop - result.start) / 1000).toFixed(2)}s</div>
                    </div>
                    <div class="test-body" id="details-${index}">
                        <div class="test-details">
                            <strong>Status:</strong>
                            <p>${result.status.toUpperCase()}</p>
                        </div>
                        <div class="test-details">
                            <strong>Test Name:</strong>
                            <p>${result.name}</p>
                        </div>
                        <div class="test-details">
                            <strong>Duration:</strong>
                            <p>${((result.stop - result.start) / 1000).toFixed(2)} seconds</p>
                        </div>
                        ${result.statusDetails && result.statusDetails.message ? `
                            <div class="test-details">
                                <strong>Message:</strong>
                                <p>${result.statusDetails.message}</p>
                            </div>
                        ` : ''}
                    </div>
                </div>
            `).join('')}
        </div>

        <div class="footer">
            <p>Generated on ${new Date().toLocaleString()}</p>
            <p>Report Duration: ${(duration / 1000).toFixed(2)} seconds</p>
        </div>
    </div>

    <script>
        function toggleDetails(index) {
            const details = document.getElementById(\`details-\${index}\`);
            details.classList.toggle('show');
        }
    </script>
</body>
</html>
`;

// Write HTML report
fs.writeFileSync(path.join(reportFolder, 'index.html'), htmlReport);
console.log('✅ Allure report generated successfully in allure-report folder');
console.log(`📊 Summary: ${passed} passed, ${failed} failed, ${skipped} skipped out of ${total} tests`);
